import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Loader2,
  Lock,
  User,
} from 'lucide-react';
import {useEffect, useRef, useState, type FormEvent, type RefObject} from 'react';
import {
  getFriendlyFirestoreError,
  logFirestoreError,
  OperationType,
  submitWaitlistEntry,
} from '../lib/firebase';
import {DepthCard} from './DepthCard';

export type WaitlistRole = 'Job Seeker' | 'Employer';

interface WaitlistEntry {
  email: string;
  role: WaitlistRole;
  city: string;
  submittedAt: string;
}

interface WaitlistSectionProps {
  emailInputRef: RefObject<HTMLInputElement | null>;
}

const STORAGE_KEY = 'hirely_beta_waitlist_entry';

const CITY_SUGGESTIONS = [
  'Bengaluru',
  'Mumbai',
  'Delhi NCR',
  'Hyderabad',
  'Pune',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
  'Kochi',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function readSavedEntry(): WaitlistEntry | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WaitlistEntry>;
    if (
      typeof parsed.email === 'string' &&
      (parsed.role === 'Job Seeker' || parsed.role === 'Employer') &&
      typeof parsed.city === 'string' &&
      typeof parsed.submittedAt === 'string'
    ) {
      return parsed as WaitlistEntry;
    }
    return null;
  } catch {
    return null;
  }
}

export function WaitlistSection({emailInputRef}: WaitlistSectionProps) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<WaitlistRole>('Job Seeker');
  const [city, setCity] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    city?: string;
    consent?: string;
  }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedEntry, setSubmittedEntry] = useState<WaitlistEntry | null>(
    null,
  );
  const focusTimerRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    const saved = readSavedEntry();
    if (saved) {
      setSubmittedEntry(saved);
    }

    return () => {
      isMountedRef.current = false;
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  const scheduleEmailFocus = () => {
    if (focusTimerRef.current !== null) {
      window.clearTimeout(focusTimerRef.current);
    }
    focusTimerRef.current = window.setTimeout(() => {
      emailInputRef.current?.focus();
      focusTimerRef.current = null;
    }, 40);
  };

  const validate = () => {
    const nextErrors: {email?: string; city?: string; consent?: string} = {};
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedCity = city.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Enter your email address.';
    } else if (trimmedEmail.length > 254 || !EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email =
        'Enter a valid email address (for example, name@company.com).';
    }

    if (!trimmedCity) {
      nextErrors.city = 'Enter your city so we can prioritize your local rollout.';
    } else if (trimmedCity.length < 2) {
      nextErrors.city = 'City name must be at least 2 characters.';
    } else if (trimmedCity.length > 100) {
      nextErrors.city = 'City name must be 100 characters or fewer.';
    }

    if (!consent) {
      nextErrors.consent =
        'Please confirm your consent to join the beta waitlist.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    if (!validate()) return;

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedCity = city.trim();
    const selectedRole: WaitlistRole =
      role === 'Employer' ? 'Employer' : 'Job Seeker';

    setIsSubmitting(true);

    try {
      await submitWaitlistEntry({
        email: normalizedEmail,
        role: selectedRole,
        city: normalizedCity,
        consent: true,
      });

      const entry: WaitlistEntry = {
        email: normalizedEmail,
        role: selectedRole,
        city: normalizedCity,
        submittedAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
      } catch {
        // Ignore storage quota errors in private browsing modes.
      }

      if (isMountedRef.current) {
        setSubmittedEntry(entry);
      }
    } catch (error) {
      logFirestoreError(error, OperationType.CREATE, 'waitlist');
      if (isMountedRef.current) {
        setSubmitError(getFriendlyFirestoreError(error));
      }
    } finally {
      if (isMountedRef.current) {
        setIsSubmitting(false);
      }
    }
  };

  const handleEdit = () => {
    if (submittedEntry) {
      setEmail(submittedEntry.email);
      setRole(submittedEntry.role);
      setCity(submittedEntry.city);
      setConsent(true);
    }
    setErrors({});
    setSubmitError(null);
    setSubmittedEntry(null);
    scheduleEmailFocus();
  };

  const handleRegisterAnother = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
    setEmail('');
    setRole('Job Seeker');
    setCity('');
    setConsent(false);
    setErrors({});
    setSubmitError(null);
    setSubmittedEntry(null);
    scheduleEmailFocus();
  };

  return (
    <section
      id="waitlist"
      className="border-t border-white/[0.06] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#7DE5BE]">
              Early Access
            </p>
            <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F2F4F8] md:text-4xl">
              Join the Hirely beta waitlist
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#98A2B3]">
              We are opening Hirely city by city so every employer passes
              verification before candidate access unlocks. Leave your details
              to hear when your city goes live.
            </p>

            <dl className="mt-8 space-y-5 border-t border-white/[0.08] pt-6">
              <div>
                <dt className="font-display text-sm font-semibold text-[#E5E9F0]">
                  For Job Seekers
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#98A2B3]">
                  First access to moderated listings, safe recruiter chat, and
                  Nimo AI text-based career guidance.
                </dd>
              </div>
              <div className="border-t border-white/[0.08] pt-5">
                <dt className="font-display text-sm font-semibold text-[#E5E9F0]">
                  For Employers
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#98A2B3]">
                  Priority GSTIN verification onboarding so your open roles
                  reach serious candidates from day one.
                </dd>
              </div>
            </dl>
          </div>

          <div className="depth-stage lg:col-span-7">
            <DepthCard maxTilt={2.2} className="p-7 md:p-9">
              {submittedEntry ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="relative z-10 flex flex-col"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#22C58B]/30 bg-[#22C58B]/12 text-[#22C58B]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-bold tracking-tight text-[#F2F4F8]">
                    You are on the beta waitlist
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#98A2B3]">
                    Thanks for signing up for Hirely. Your details are saved for
                    early-access updates in {submittedEntry.city}.
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-white/[0.08] py-5 sm:grid-cols-3">
                    <div className="min-w-0">
                      <dt className="text-xs text-[#7C8698]">Email</dt>
                      <dd className="mt-1 truncate text-sm font-medium text-[#F2F4F8]">
                        {submittedEntry.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#7C8698]">Role</dt>
                      <dd className="mt-1 text-sm font-medium text-[#F2F4F8]">
                        {submittedEntry.role}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#7C8698]">City</dt>
                      <dd className="mt-1 text-sm font-medium text-[#F2F4F8]">
                        {submittedEntry.city}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-xs text-[#8C96A8]">
                    Confirmed on {submittedEntry.submittedAt}.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleEdit}
                      className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-white/12 px-5 py-2.5 text-sm font-medium text-[#F2F4F8] transition-colors hover:bg-white/[0.06]"
                    >
                      Update details
                    </button>
                    <button
                      type="button"
                      onClick={handleRegisterAnother}
                      className="inline-flex min-h-11 cursor-pointer items-center justify-center px-3 py-2.5 text-sm font-medium text-[#98A2B3] transition-colors hover:text-[#F2F4F8]"
                    >
                      Register another email
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="relative z-10 space-y-6"
                >
                  <div>
                    <label
                      htmlFor="waitlist-email"
                      className="block text-sm font-medium text-[#E5E9F0]"
                    >
                      Email
                    </label>
                    <input
                      ref={emailInputRef}
                      id="waitlist-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      disabled={isSubmitting}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({...prev, email: undefined}));
                        }
                        if (submitError) {
                          setSubmitError(null);
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'waitlist-email-error' : undefined
                      }
                      className={`mt-2 min-h-12 w-full rounded-lg border bg-[#0D1016] px-4 text-sm text-[#F2F4F8] placeholder-[#667085] transition-colors focus:border-[#22C58B] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
                        errors.email
                          ? 'border-[#F07178]/80'
                          : 'border-white/12 hover:border-white/20'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="waitlist-email-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs text-[#FCA5A5]"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <span
                      id="waitlist-role-label"
                      className="block text-sm font-medium text-[#E5E9F0]"
                    >
                      Role
                    </span>
                    <div
                      role="radiogroup"
                      aria-labelledby="waitlist-role-label"
                      className="mt-2 grid grid-cols-2 gap-1.5 rounded-lg border border-white/10 bg-[#0D1016] p-1"
                    >
                      {(['Job Seeker', 'Employer'] as const).map((option) => {
                        const isSelected = role === option;
                        const Icon = option === 'Job Seeker' ? User : Briefcase;
                        return (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            disabled={isSubmitting}
                            onClick={() => {
                              setRole(option);
                              if (submitError) {
                                setSubmitError(null);
                              }
                            }}
                            className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                              isSelected
                                ? 'bg-[#1D2432] text-[#F2F4F8] shadow-sm ring-1 ring-white/12'
                                : 'text-[#8C96A8] hover:text-[#D6DCE5]'
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isSelected ? 'text-[#22C58B]' : 'text-[#667085]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="waitlist-city"
                      className="block text-sm font-medium text-[#E5E9F0]"
                    >
                      City
                    </label>
                    <input
                      id="waitlist-city"
                      name="city"
                      type="text"
                      list="hirely-cities"
                      autoComplete="address-level2"
                      placeholder="e.g., Bengaluru, Mumbai, Pune"
                      value={city}
                      disabled={isSubmitting}
                      onChange={(event) => {
                        setCity(event.target.value);
                        if (errors.city) {
                          setErrors((prev) => ({...prev, city: undefined}));
                        }
                        if (submitError) {
                          setSubmitError(null);
                        }
                      }}
                      aria-invalid={Boolean(errors.city)}
                      aria-describedby={
                        errors.city ? 'waitlist-city-error' : undefined
                      }
                      className={`mt-2 min-h-12 w-full rounded-lg border bg-[#0D1016] px-4 text-sm text-[#F2F4F8] placeholder-[#667085] transition-colors focus:border-[#22C58B] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
                        errors.city
                          ? 'border-[#F07178]/80'
                          : 'border-white/12 hover:border-white/20'
                      }`}
                    />
                    <datalist id="hirely-cities">
                      {CITY_SUGGESTIONS.map((item) => (
                        <option key={item} value={item} />
                      ))}
                    </datalist>
                    {errors.city && (
                      <p
                        id="waitlist-city-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs text-[#FCA5A5]"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.city}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="waitlist-consent"
                      className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#B6C0CE]"
                    >
                      <input
                        id="waitlist-consent"
                        name="consent"
                        type="checkbox"
                        checked={consent}
                        disabled={isSubmitting}
                        onChange={(event) => {
                          setConsent(event.target.checked);
                          if (errors.consent) {
                            setErrors((prev) => ({...prev, consent: undefined}));
                          }
                          if (submitError) {
                            setSubmitError(null);
                          }
                        }}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={
                          errors.consent ? 'waitlist-consent-error' : undefined
                        }
                        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border border-white/20 bg-[#0D1016] accent-[#22C58B] disabled:cursor-not-allowed disabled:opacity-60"
                      />
                      <span>
                        I agree to join the Hirely beta waitlist and receive
                        early-access updates for my city.
                      </span>
                    </label>
                    {errors.consent && (
                      <p
                        id="waitlist-consent-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs text-[#FCA5A5]"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.consent}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="flex items-start gap-2.5 rounded-lg border border-[#F07178]/35 bg-[#F07178]/10 px-4 py-3 text-sm leading-relaxed text-[#FECACA]"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FCA5A5]"
                        aria-hidden="true"
                      />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#22C58B] px-6 py-3 text-sm font-semibold text-[#06150F] transition-colors hover:bg-[#2BD498] disabled:cursor-not-allowed disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Joining waitlist...</span>
                      </>
                    ) : (
                      <>
                        <span>Join Beta Waitlist</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <p className="flex items-start gap-2 text-xs leading-relaxed text-[#8C96A8]">
                    <Lock
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#667085]"
                      aria-hidden="true"
                    />
                    <span>
                      Privacy note: We only use your email, role, and city to
                      notify you about Hirely beta access in your area. We do
                      not sell your details or send third-party marketing.
                    </span>
                  </p>
                </form>
              )}
            </DepthCard>
          </div>
        </div>
      </div>
    </section>
  );
}
