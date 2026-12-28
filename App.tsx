import {lazy, Suspense, useRef} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';

const TrustSafetySection = lazy(() =>
  import('./components/TrustSafetySection').then((module) => ({
    default: module.TrustSafetySection,
  })),
);

const FeaturesSection = lazy(() =>
  import('./components/FeaturesSection').then((module) => ({
    default: module.FeaturesSection,
  })),
);

const DemoSection = lazy(() =>
  import('./components/DemoSection').then((module) => ({
    default: module.DemoSection,
  })),
);

const NimoAISection = lazy(() =>
  import('./components/NimoAISection').then((module) => ({
    default: module.NimoAISection,
  })),
);

const StorySection = lazy(() =>
  import('./components/StorySection').then((module) => ({
    default: module.StorySection,
  })),
);

const FaqSection = lazy(() =>
  import('./components/FaqSection').then((module) => ({
    default: module.FaqSection,
  })),
);

const WaitlistSection = lazy(() =>
  import('./components/WaitlistSection').then((module) => ({
    default: module.WaitlistSection,
  })),
);

function SectionFallback({
  id,
  minHeightClass,
}: {
  id: string;
  minHeightClass: string;
}) {
  return (
    <section
      id={id}
      aria-hidden="true"
      className={`border-t border-white/[0.06] ${minHeightClass}`}
    />
  );
}

export default function App() {
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  const handleJoinWaitlist = () => {
    const waitlistSection = document.getElementById('waitlist');
    if (waitlistSection) {
      waitlistSection.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    window.history.replaceState(null, '', '#waitlist');

    let attempts = 0;
    const focusWhenReady = () => {
      if (emailInputRef.current) {
        emailInputRef.current.focus({preventScroll: true});
        return;
      }
      if (attempts < 10) {
        attempts += 1;
        window.setTimeout(focusWhenReady, 120);
      }
    };

    window.setTimeout(focusWhenReady, 420);
  };

  return (
    <div className="ambient-backdrop min-h-screen text-[#F2F4F8]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#22C58B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#06150F]"
      >
        Skip to content
      </a>

      <Header onJoinWaitlist={handleJoinWaitlist} />

      <main id="main-content">
        <HeroSection onJoinWaitlist={handleJoinWaitlist} />

        <Suspense
          fallback={
            <SectionFallback id="trust-safety" minHeightClass="min-h-[520px]" />
          }
        >
          <TrustSafetySection />
        </Suspense>

        <Suspense
          fallback={
            <SectionFallback id="features" minHeightClass="min-h-[620px]" />
          }
        >
          <FeaturesSection />
        </Suspense>

        <Suspense
          fallback={
            <SectionFallback id="demo" minHeightClass="min-h-[560px]" />
          }
        >
          <DemoSection />
        </Suspense>

        <Suspense
          fallback={
            <SectionFallback id="nimo-ai" minHeightClass="min-h-[460px]" />
          }
        >
          <NimoAISection />
        </Suspense>

        <Suspense
          fallback={
            <SectionFallback id="story" minHeightClass="min-h-[380px]" />
          }
        >
          <StorySection />
        </Suspense>

        <Suspense
          fallback={<SectionFallback id="faq" minHeightClass="min-h-[460px]" />}
        >
          <FaqSection />
        </Suspense>

        <Suspense
          fallback={
            <SectionFallback id="waitlist" minHeightClass="min-h-[540px]" />
          }
        >
          <WaitlistSection emailInputRef={emailInputRef} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
