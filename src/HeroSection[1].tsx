import {ArrowRight, ShieldCheck} from 'lucide-react';
import {useState} from 'react';
import {DepthCard} from './DepthCard';

interface HeroSectionProps {
  onJoinWaitlist: () => void;
}

const HERO_IMAGE_PATH =
  '/src/assets/images/hero_verified_workspace_1798295739989.jpg';

export function HeroSection({onJoinWaitlist}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="overview"
      className="mx-auto max-w-6xl px-6 pb-20 pt-14 md:pb-24 md:pt-20"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="mb-6 flex items-center">
            <span className="inline-flex items-center gap-2 rounded-md border border-[#22C58B]/30 bg-[#22C58B]/10 px-3 py-1 text-xs font-medium tracking-wide text-[#7DE5BE]">
              Coming Soon
            </span>
          </div>

          <h1 className="font-display text-balance text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#F2F4F8]">
            Hirely — WORK Safe Job Portal
          </h1>

          <p className="mt-5 max-w-xl text-xl font-medium leading-snug text-[#D6DCE5] md:text-[1.375rem]">
            Verified jobs, zero fake listings.
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#98A2B3]">
            Every hiring company clears GSTIN and domain verification before a
            role goes live. Apply directly through moderated listings, safe
            in-app chat, and grounded text guidance from Nimo AI.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <button
              type="button"
              onClick={onJoinWaitlist}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#22C58B] px-6 py-3 text-sm font-semibold text-[#06150F] transition-colors hover:bg-[#2BD498]"
            >
              Join Beta Waitlist
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#nimo-ai"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap shrink-0 px-2 text-sm font-medium text-[#CBD5E1] underline-offset-8 transition-colors hover:text-white hover:underline sm:justify-start"
            >
              Explore Nimo AI
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.08] pt-6 text-xs tracking-wide text-[#8C96A8]">
            <span>GSTIN screening</span>
            <span aria-hidden="true">·</span>
            <span>Moderated roles</span>
            <span aria-hidden="true">·</span>
            <span>Safe recruiter chat</span>
            <span aria-hidden="true">·</span>
            <span>Beta rolling out by city</span>
          </div>
        </div>

        <div className="depth-stage lg:col-span-5">
          <DepthCard
            maxTilt={3.5}
            className="h-full overflow-hidden p-2.5"
          >
            <div className="relative flex h-full min-h-[300px] w-full flex-col justify-end overflow-hidden rounded-[calc(1rem-0.625rem)] bg-[#141821] aspect-[4/3] lg:aspect-auto">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Modern dark smoked-glass workspace illuminated at dusk, representing Hirely verified employers"
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#161B26] via-[#0F131B] to-[#0B1914] p-6 text-center">
                  <ShieldCheck
                    className="mb-3 h-10 w-10 text-[#22C58B]/80"
                    aria-hidden="true"
                  />
                  <p className="font-display text-sm font-medium text-[#D6DCE5]">
                    Verified Employer Environment
                  </p>
                </div>
              )}

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0F]/92 via-[#090B0F]/38 to-transparent"
                aria-hidden="true"
              />

              <div className="relative z-10 p-6">
                <p className="font-display text-base font-semibold text-[#F2F4F8]">
                  Built to filter out ghost jobs before you apply
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B6C0CE]">
                  Employer identity checks, human moderation, and protected
                  threads in one focused workspace.
                </p>
              </div>
            </div>
          </DepthCard>
        </div>
      </div>
    </section>
  );
}
