import type {Firestore} from 'firebase/firestore';

const FALLBACK_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAVu0T-_BtfzjQ-iYkAtxvLXOwWDd24Px8',
  authDomain: 'gen-lang-client-0332363537.firebaseapp.com',
  projectId: 'gen-lang-client-0332363537',
  storageBucket: 'gen-lang-client-0332363537.firebasestorage.app',
  messagingSenderId: '873130391360',
  appId: '1:873130391360:web:08d6cdc5b67f6910daaca5',
};

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY || FALLBACK_FIREBASE_CONFIG.apiKey,
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    FALLBACK_FIREBASE_CONFIG.authDomain,
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID ||
    FALLBACK_FIREBASE_CONFIG.projectId,
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    FALLBACK_FIREBASE_CONFIG.storageBucket,
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ||
    FALLBACK_FIREBASE_CONFIG.messagingSenderId,
  appId: import.meta.env.VITE_FIREBASE_APP_ID || FALLBACK_FIREBASE_CONFIG.appId,
};

const DATABASE_ID =
  (import.meta.env.VITE_FIREBASE_DATABASE_ID as string | undefined)?.trim() ||
  '(default)';

const SUBMIT_TIMEOUT_MS = 10_000;
const DIAGNOSTIC_TIMEOUT_MS = 3_500;

export type WaitlistPayload = {
  email: string;
  role: 'Job Seeker' | 'Employer';
  city: string;
  consent: true;
};

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  code?: string;
  operationType: OperationType;
  path: string | null;
  projectId?: string;
  databaseId?: string;
}

let cachedFirestorePromise: Promise<Firestore> | null = null;

async function getLazyFirestore(): Promise<{
  db: Firestore;
  addDoc: typeof import('firebase/firestore').addDoc;
  collection: typeof import('firebase/firestore').collection;
  serverTimestamp: typeof import('firebase/firestore').serverTimestamp;
}> {
  const [appModule, firestoreModule] = await Promise.all([
    import('firebase/app'),
    import('firebase/firestore'),
  ]);

  if (!cachedFirestorePromise) {
    cachedFirestorePromise = Promise.resolve().then(() => {
      const app =
        appModule.getApps().length > 0
          ? appModule.getApp()
          : appModule.initializeApp(firebaseConfig);

      const hasCustomDb = DATABASE_ID !== '(default)';
      try {
        return hasCustomDb
          ? firestoreModule.initializeFirestore(
              app,
              {experimentalAutoDetectLongPolling: true},
              DATABASE_ID,
            )
          : firestoreModule.initializeFirestore(app, {
              experimentalAutoDetectLongPolling: true,
            });
      } catch {
        return hasCustomDb
          ? firestoreModule.getFirestore(app, DATABASE_ID)
          : firestoreModule.getFirestore(app);
      }
    });
  }

  const db = await cachedFirestorePromise;
  return {
    db,
    addDoc: firestoreModule.addDoc,
    collection: firestoreModule.collection,
    serverTimestamp: firestoreModule.serverTimestamp,
  };
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      const err = new Error(
        `Request timed out after ${Math.round(timeoutMs / 1000)} seconds.`,
      );
      err.name = 'TimeoutError';
      reject(err);
    }, timeoutMs);

    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        window.clearTimeout(timer);
        reject(error);
      },
    );
  });
}

function getErrorCode(error: unknown): string {
  if (
    error &&
    typeof error === 'object' &&
    'code' in error &&
    typeof (error as {code: unknown}).code === 'string'
  ) {
    return (error as {code: string}).code;
  }
  return '';
}

async function detectMissingDatabaseError(): Promise<Error | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(
    () => controller.abort(),
    DIAGNOSTIC_TIMEOUT_MS,
  );

  try {
    const url =
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}` +
      `/databases/${encodeURIComponent(DATABASE_ID)}/documents/waitlist` +
      `?pageSize=1&key=${encodeURIComponent(firebaseConfig.apiKey)}`;

    const response = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
    });

    if (response.status === 404) {
      const missingErr = new Error(
        `Firestore database "${DATABASE_ID}" does not exist for project "${firebaseConfig.projectId}". Create the database in the Firebase console or set VITE_FIREBASE_DATABASE_ID.`,
      ) as Error & {code?: string};
      missingErr.name = 'DatabaseNotFoundError';
      missingErr.code = 'not-found';
      return missingErr;
    }

    return null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function submitWaitlistEntry(
  payload: WaitlistPayload,
): Promise<void> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    const offlineErr = new Error('You appear to be offline.');
    offlineErr.name = 'OfflineError';
    throw offlineErr;
  }

  // Load the Firestore SDK before starting the write timeout so bundle
  // download time does not trigger a false request timeout.
  const {db, addDoc, collection, serverTimestamp} = await getLazyFirestore();

  try {
    await withTimeout(
      addDoc(collection(db, 'waitlist'), {
        email: payload.email.trim().toLowerCase(),
        role: payload.role,
        city: payload.city.trim(),
        consent: true,
        createdAt: serverTimestamp(),
      }),
      SUBMIT_TIMEOUT_MS,
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'TimeoutError') {
      const missingDbError = await detectMissingDatabaseError();
      if (missingDbError) {
        throw missingDbError;
      }
    }
    throw error;
  }
}

export function logFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): void {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    code: getErrorCode(error) || undefined,
    operationType,
    path,
    projectId: firebaseConfig.projectId,
    databaseId: DATABASE_ID,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
}

export function getFriendlyFirestoreError(error: unknown): string {
  const code = getErrorCode(error);
  const name = error instanceof Error ? error.name : '';
  const message =
    error instanceof Error
      ? error.message.toLowerCase()
      : String(error).toLowerCase();

  if (
    name === 'DatabaseNotFoundError' ||
    code === 'not-found' ||
    message.includes('does not exist')
  ) {
    return 'The waitlist database is not configured yet. Please check back shortly once setup is complete.';
  }

  if (name === 'TimeoutError' || message.includes('timed out')) {
    return 'The request took too long to reach our waitlist service. Please check your connection and try again.';
  }

  if (
    name === 'OfflineError' ||
    code === 'unavailable' ||
    code === 'deadline-exceeded' ||
    message.includes('offline') ||
    message.includes('network')
  ) {
    return 'You appear to be offline or the service is temporarily unreachable. Please check your connection and try again.';
  }

  if (code === 'permission-denied' || message.includes('permission')) {
    return 'We could not save your signup because waitlist permissions denied the request. Please verify your details and try again shortly.';
  }

  if (
    code === 'invalid-argument' ||
    code === 'failed-precondition' ||
    message.includes('invalid')
  ) {
    return 'Please double-check your email, role, city, and consent confirmation, then try again.';
  }

  if (code === 'resource-exhausted' || message.includes('quota')) {
    return 'Waitlist submissions are temporarily busy. Please try again in a few moments.';
  }

  return 'Something went wrong while saving your request. Please try again in a moment.';
}
