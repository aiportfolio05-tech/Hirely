import {
  Briefcase,
  FileSearch,
  FileText,
  MapPin,
  MessageSquareLock,
  ShieldCheck,
  User,
} from 'lucide-react';
import {DepthCard} from './DepthCard';
import {HorizontalRail} from './HorizontalRail';

const CORE_FEATURES = [
  {
    index: '01',
    title: 'Verified Job Listings',
    description:
      'Every employer clears GSTIN and domain verification before posting a single role, removing fake recruiters and unverified shell accounts.',
    audience: 'Job Seekers · Employers',
    icon: ShieldCheck,
  },
  {
    index: '02',
    title: 'Safe In-App Chat',
    description:
      'Protected recruiter threads keep hiring conversations inside Hirely so you never have to share personal phone numbers or wade through spam.',
    audience: 'Job Seekers · Employers',
    icon: MessageSquareLock,
  },
  {
    index: '03',
    title: 'Nimo AI Career Guidance',
    description:
      'Text-based skill matching, concise resume improvement notes, and practical role suggestions grounded in moderated open listings.',
    audience: 'Job Seekers',
    icon: FileText,
  },
  {
    index: '04',
    title: 'Moderated Roles & Zero Ghost Jobs',
    description:
      'Human moderation checks review pay clarity, role scope, and freshness to filter out fake, duplicate, or expired postings.',
    audience: 'Job Seekers · Employers',
    icon: FileSearch,
  },
  {
    index: '05',
    title: 'City-by-City Rollout',
    description:
      'Fair, verified hiring ecosystems launch one city at a time so employer screening keeps pace with candidate demand.',
    audience: 'Job Seekers · Employers',
    icon: MapPin,
  },
] as const;

const JOB_SEEKER_POINTS = [
  'Apply only to roles from GSTIN- and domain-verified companies.',
  'Message hiring teams inside moderated chat without exposing your number.',
  'Use Nimo AI text guidance to spot skill gaps and refine your application.',
] as const;

const EMPLOYER_POINTS = [
  'Earn verified employer trust from day one through quick GSTIN onboarding.',
  'Stand out from unverified job boards with moderated, high-signal listings.',
  'Reach serious local candidates inside structured, spam-free hiring threads.',
] as const;

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-t border-white/[0.06] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#7DE5BE]">
            Features
          </p>
          <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F2F4F8] md:text-4xl">
            Designed around verified hiring for both sides
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#98A2B3]">
            Whether you are looking for your next role or building a trusted
            team, every feature in Hirely prioritizes clarity, safety, and real
            opportunities.
          </p>
        </div>

        <div className="depth-stage mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <DepthCard maxTilt={2.4} className="p-7 md:p-8">
            <div className="relative z-10 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1B212C] text-[#22C58B]">
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#F2F4F8]">
                For Job Seekers
              </h3>
            </div>
            <ul className="relative z-10 mt-6 divide-y divide-white/[0.08] border-t border-white/[0.08]">
              {JOB_SEEKER_POINTS.map((point) => (
                <li
                  key={point}
                  className="py-3.5 text-sm leading-relaxed text-[#CBD5E1] last:pb-0"
                >
                  {point}
                </li>
              ))}
            </ul>
          </DepthCard>

          <DepthCard maxTilt={2.4} className="p-7 md:p-8">
            <div className="relative z-10 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1B212C] text-[#22C58B]">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#F2F4F8]">
                For Employers
              </h3>
            </div>
            <ul className="relative z-10 mt-6 divide-y divide-white/[0.08] border-t border-white/[0.08]">
              {EMPLOYER_POINTS.map((point) => (
                <li
                  key={point}
                  className="py-3.5 text-sm leading-relaxed text-[#CBD5E1] last:pb-0"
                >
                  {point}
                </li>
              ))}
            </ul>
          </DepthCard>
        </div>

        <HorizontalRail
          itemCount={CORE_FEATURES.length}
          ariaLabel="Core Hirely features"
          helperLabel="Swipe or use arrows to browse all 5 features"
          className="depth-stage mt-10"
        >
          {CORE_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.index}
                className="w-[82vw] max-w-[360px] shrink-0 snap-start sm:w-[340px] lg:w-[360px]"
              >
                <DepthCard
                  maxTilt={2.6}
                  className="flex h-full min-h-[250px] flex-col p-7"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1B212C] text-[#22C58B]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#7C8698]">
                      {feature.index}
                    </span>
                  </div>

                  <h3 className="font-display relative z-10 mt-5 text-lg font-semibold leading-snug text-[#F2F4F8]">
                    {feature.title}
                  </h3>

                  <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-[#98A2B3]">
                    {feature.description}
                  </p>

                  <p className="relative z-10 mt-auto border-t border-white/[0.08] pt-4 text-xs text-[#7C8698]">
                    {feature.audience}
                  </p>
                </DepthCard>
              </div>
            );
          })}
        </HorizontalRail>
      </div>
    </section>
  );
}
