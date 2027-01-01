import {
  Briefcase,
  CheckCircle2,
  FileText,
  MessageSquareLock,
  ShieldCheck,
  User,
} from 'lucide-react';
import {useState} from 'react';
import {DepthCard} from './DepthCard';
import {HorizontalRail} from './HorizontalRail';

type DemoTab = 'seeker' | 'employer';

interface SampleJob {
  id: string;
  title: string;
  company: string;
  location: string;
  compensation: string;
  gstinStatus: string;
  matchedSkills: string;
  nimoFeedback: string;
  resumeTip: string;
  chatIntro: string;
  quickReplies: readonly {
    id: string;
    label: string;
    response: string;
  }[];
}

const SAMPLE_JOBS: readonly SampleJob[] = [
  {
    id: 'fe-bengaluru',
    title: 'Frontend Engineer — React',
    company: 'Veritas Pay Systems',
    location: 'Bengaluru · Hybrid',
    compensation: '₹14L – ₹20L / yr',
    gstinStatus: 'GSTIN verified · Domain matched',
    matchedSkills: 'React · TypeScript · Tailwind CSS · REST APIs',
    nimoFeedback:
      'Strong overlap with your component architecture experience. This team actively ships accessible web dashboards.',
    resumeTip:
      'Mention one shipped flow where you improved load speed or form validation accuracy.',
    chatIntro:
      'Thanks for showing interest. We review profiles inside Hirely chat first—no phone number needed at this step.',
    quickReplies: [
      {
        id: 'steps',
        label: 'Ask about interview steps',
        response:
          'Two steps: a 30-minute text/code walkthrough with the lead engineer followed by a product pairing discussion.',
      },
      {
        id: 'safety',
        label: 'Test link protection',
        response:
          'Safe Chat notice: Unverified payment requests and external shortened links are automatically flagged before delivery.',
      },
    ],
  },
  {
    id: 'ops-mumbai',
    title: 'Product Operations Associate',
    company: 'Northstar Freight Pvt. Ltd.',
    location: 'Mumbai · On-site',
    compensation: '₹8L – ₹11L / yr',
    gstinStatus: 'GSTIN verified · Moderated role',
    matchedSkills: 'SQL · Excel · Process Mapping · Reporting',
    nimoFeedback:
      'Clear match for structured analytics roles. Salary band and on-site days passed manual moderation.',
    resumeTip:
      'Quantify how many weekly reports or vendor workflows you standardized in your last project.',
    chatIntro:
      'Hello! Your application summary matches our operations checklist. Happy to answer role scope questions here.',
    quickReplies: [
      {
        id: 'hours',
        label: 'Ask about team schedule',
        response:
          'Standard Monday–Friday schedule from our Lower Parel office with flexible arrival between 9:00 and 10:30 AM.',
      },
      {
        id: 'safety',
        label: 'Test link protection',
        response:
          'Safe Chat notice: Personal phone numbers remain masked until you explicitly opt to share contact details.',
      },
    ],
  },
  {
    id: 'ux-pune',
    title: 'Product Designer',
    company: 'Kaveri Cloud Labs',
    location: 'Pune · Hybrid',
    compensation: '₹12L – ₹16L / yr',
    gstinStatus: 'GSTIN verified · Domain matched',
    matchedSkills: 'Figma · Design Systems · Wireframing · Usability',
    nimoFeedback:
      'Well aligned with your web product portfolio. Role lists explicit design-system ownership rather than vague duties.',
    resumeTip:
      'Lead your case study with the user problem and before/after conversion or error-rate change.',
    chatIntro:
      'Welcome! Feel free to share your web portfolio link inside this verified thread whenever you are ready.',
    quickReplies: [
      {
        id: 'portfolio',
        label: 'Ask what to include',
        response:
          'Two concise product case studies covering web forms, edge states, and handoff notes work best.',
      },
      {
        id: 'safety',
        label: 'Test link protection',
        response:
          'Safe Chat notice: Recruiter identity is locked to the verified company domain to block impersonation.',
      },
    ],
  },
];

const EMPLOYER_STEPS = [
  {
    id: 'gstin',
    label: '01. GSTIN lookup',
    status: 'Verified',
    note: 'Active registration matched against legal company name and registered business address.',
  },
  {
    id: 'domain',
    label: '02. Domain ownership',
    status: 'Confirmed',
    note: 'Recruiter work email matches the company corporate domain (free personal inboxes blocked).',
  },
  {
    id: 'moderation',
    label: '03. Role moderation',
    status: 'Approved',
    note: 'Salary band, clear responsibilities, and non-duplicate role check completed before publishing.',
  },
] as const;

const MATCHED_CANDIDATES = [
  {
    id: 'c1',
    profile: 'Candidate A · Bengaluru',
    experience: '3 yrs experience',
    skills: 'React · TypeScript · Accessibility',
    note: 'Text match note: Shipped multi-step onboarding forms with validation.',
  },
  {
    id: 'c2',
    profile: 'Candidate B · Bengaluru',
    experience: '2.5 yrs experience',
    skills: 'React · Tailwind CSS · Testing',
    note: 'Text match note: Strong UI state management and clean GitHub portfolio.',
  },
  {
    id: 'c3',
    profile: 'Candidate C · Hybrid-ready',
    experience: '4 yrs experience',
    skills: 'Next.js · TypeScript · Performance',
    note: 'Text match note: Led bundle-size reduction for a B2B SaaS dashboard.',
  },
] as const;

export function DemoSection() {
  const [activeTab, setActiveTab] = useState<DemoTab>('seeker');
  const [selectedJobId, setSelectedJobId] = useState<string>(SAMPLE_JOBS[0].id);
  const [selectedReplyId, setSelectedReplyId] = useState<string>(
    SAMPLE_JOBS[0].quickReplies[0].id,
  );
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [listingPublished, setListingPublished] = useState<boolean>(false);

  const selectedJob =
    SAMPLE_JOBS.find((job) => job.id === selectedJobId) ?? SAMPLE_JOBS[0];
  const activeReply =
    selectedJob.quickReplies.find((item) => item.id === selectedReplyId) ??
    selectedJob.quickReplies[0];
  const activeStep = EMPLOYER_STEPS[activeStepIndex] ?? EMPLOYER_STEPS[0];

  const handleSelectJob = (job: SampleJob) => {
    setSelectedJobId(job.id);
    setSelectedReplyId(job.quickReplies[0].id);
  };

  return (
    <section
      id="demo"
      className="border-t border-white/[0.06] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#7DE5BE]">
              Try the Demo
            </p>
            <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F2F4F8] md:text-4xl">
              Explore Hirely before launch
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#98A2B3]">
              Switch between both views and swipe sideways to explore verified
              jobs, Nimo AI text guidance, safe chat, and GSTIN screening.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Demo perspective switcher"
            className="inline-flex w-full shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-[#0D1016] p-1 md:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'seeker'}
              onClick={() => setActiveTab('seeker')}
              className={`flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors md:flex-none ${
                activeTab === 'seeker'
                  ? 'bg-[#1D2432] text-[#F2F4F8] shadow-sm ring-1 ring-white/12'
                  : 'text-[#8C96A8] hover:text-[#D6DCE5]'
              }`}
            >
              <User
                className={`h-4 w-4 shrink-0 ${
                  activeTab === 'seeker' ? 'text-[#22C58B]' : 'text-[#667085]'
                }`}
                aria-hidden="true"
              />
              <span>Job Seeker View</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'employer'}
              onClick={() => setActiveTab('employer')}
              className={`flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors md:flex-none ${
                activeTab === 'employer'
                  ? 'bg-[#1D2432] text-[#F2F4F8] shadow-sm ring-1 ring-white/12'
                  : 'text-[#8C96A8] hover:text-[#D6DCE5]'
              }`}
            >
              <Briefcase
                className={`h-4 w-4 shrink-0 ${
                  activeTab === 'employer' ? 'text-[#22C58B]' : 'text-[#667085]'
                }`}
                aria-hidden="true"
              />
              <span>Employer View</span>
            </button>
          </div>
        </div>

        <p className="mt-4 text-xs text-[#8C96A8]">
          Interactive preview — join the waitlist for early access to the live
          app.
        </p>

        {activeTab === 'seeker' ? (
          <div className="mt-8 space-y-8">
            <HorizontalRail
              itemCount={SAMPLE_JOBS.length}
              ariaLabel="Sample verified job cards"
              helperLabel="Select a verified role — swipe sideways to browse"
            >
              {SAMPLE_JOBS.map((job) => {
                const isSelected = job.id === selectedJob.id;
                return (
                  <button
                    key={job.id}
                    type="button"
                    onClick={() => handleSelectJob(job)}
                    aria-pressed={isSelected}
                    className={`w-[82vw] max-w-[360px] shrink-0 snap-start cursor-pointer rounded-2xl border p-5 text-left transition-colors sm:w-[340px] lg:w-[360px] ${
                      isSelected
                        ? 'border-[#22C58B]/50 bg-[#151C26]'
                        : 'border-white/[0.08] bg-[#11151C] hover:border-white/[0.16] hover:bg-[#141923]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-semibold text-[#F2F4F8]">
                        {job.title}
                      </h3>
                      <ShieldCheck
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isSelected ? 'text-[#22C58B]' : 'text-[#667085]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-sm text-[#CBD5E1]">{job.company}</p>
                    <p className="mt-2.5 text-xs text-[#8C96A8]">
                      {job.location} · {job.compensation}
                    </p>
                    <p className="mt-2.5 border-t border-white/[0.06] pt-2.5 text-xs text-[#7DE5BE]">
                      {job.gstinStatus}
                    </p>
                  </button>
                );
              })}
            </HorizontalRail>

            <HorizontalRail
              itemCount={2}
              ariaLabel="Selected job AI match and safe chat preview"
              helperLabel="Swipe between Nimo AI match feedback and Safe Chat"
              className="depth-stage"
            >
              <div className="w-[84vw] max-w-[560px] shrink-0 snap-start md:w-[540px] lg:w-[calc(50%-0.625rem)] lg:max-w-none">
                <DepthCard maxTilt={2} className="flex h-full flex-col p-7">
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#7DE5BE]">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Nimo AI text match preview</span>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-semibold text-[#F2F4F8]">
                      {selectedJob.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                      {selectedJob.nimoFeedback}
                    </p>

                    <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-4 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-[#7C8698]">
                          Matched skills
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#E5E9F0]">
                          {selectedJob.matchedSkills}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#7C8698]">
                          Resume note
                        </dt>
                        <dd className="mt-1 text-sm text-[#B6C0CE]">
                          {selectedJob.resumeTip}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </DepthCard>
              </div>

              <div className="w-[84vw] max-w-[560px] shrink-0 snap-start md:w-[540px] lg:w-[calc(50%-0.625rem)] lg:max-w-none">
                <DepthCard maxTilt={2} className="flex h-full flex-col p-7">
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#7DE5BE]">
                        <MessageSquareLock
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>Safe chat preview</span>
                      </div>

                      <div className="mt-3 space-y-3 text-sm leading-relaxed">
                        <p className="text-[#CBD5E1]">
                          <span className="font-medium text-[#F2F4F8]">
                            {selectedJob.company}:
                          </span>{' '}
                          {selectedJob.chatIntro}
                        </p>
                        <p className="border-t border-white/[0.06] pt-3 text-[#98A2B3]">
                          <span className="font-medium text-[#7DE5BE]">
                            Preview response:
                          </span>{' '}
                          {activeReply.response}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {selectedJob.quickReplies.map((reply) => {
                        const active = reply.id === activeReply.id;
                        return (
                          <button
                            key={reply.id}
                            type="button"
                            onClick={() => setSelectedReplyId(reply.id)}
                            className={`cursor-pointer whitespace-nowrap rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                              active
                                ? 'border-[#22C58B]/45 bg-[#22C58B]/12 text-[#7DE5BE]'
                                : 'border-white/10 bg-[#0D1016] text-[#98A2B3] hover:text-[#F2F4F8]'
                            }`}
                          >
                            {reply.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </DepthCard>
              </div>
            </HorizontalRail>
          </div>
        ) : (
          <HorizontalRail
            itemCount={3}
            ariaLabel="Employer verification and candidate preview panels"
            helperLabel="Swipe or use arrows to browse GSTIN check, moderation, and matches"
            className="depth-stage mt-8"
          >
            <div className="w-[84vw] max-w-[400px] shrink-0 snap-start sm:w-[390px] lg:w-[410px]">
              <DepthCard maxTilt={2} className="flex h-full flex-col p-7">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#7DE5BE]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>GSTIN verification preview</span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-semibold text-[#F2F4F8]">
                    Veritas Pay Systems
                  </h3>
                  <p className="mt-1 font-mono text-xs tabular-nums text-[#8C96A8]">
                    Sample GSTIN · 29AABCU9603R1ZM
                  </p>

                  <div className="mt-6 space-y-2 border-t border-white/[0.08] pt-5">
                    {EMPLOYER_STEPS.map((step, index) => {
                      const isCurrent = index === activeStepIndex;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => setActiveStepIndex(index)}
                          aria-pressed={isCurrent}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                            isCurrent
                              ? 'border-[#22C58B]/40 bg-[#18222F] text-[#F2F4F8]'
                              : 'border-white/[0.08] bg-[#0D1016] text-[#98A2B3] hover:text-[#F2F4F8]'
                          }`}
                        >
                          <span className="font-medium">{step.label}</span>
                          <span className="text-xs text-[#7DE5BE]">
                            {step.status}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-5 border-t border-white/[0.08] pt-4 text-sm leading-relaxed text-[#CBD5E1]">
                    {activeStep.note}
                  </p>
                </div>
              </DepthCard>
            </div>

            <div className="w-[84vw] max-w-[400px] shrink-0 snap-start sm:w-[390px] lg:w-[410px]">
              <DepthCard maxTilt={2} className="flex h-full flex-col p-7">
                <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                  <div>
                    <p className="text-xs font-medium text-[#7DE5BE]">
                      Moderated posting flow
                    </p>
                    <h3 className="font-display mt-2 text-xl font-semibold text-[#F2F4F8]">
                      Frontend Engineer — React
                    </h3>
                    <p className="mt-1 text-xs text-[#8C96A8]">
                      Bengaluru · Hybrid · ₹14L – ₹20L / yr
                    </p>

                    <p className="mt-5 border-t border-white/[0.08] pt-4 text-sm leading-relaxed text-[#98A2B3]">
                      {listingPublished
                        ? 'Listing passed pay-band clarity, duplicate check, and company verification. It is now visible to matched candidates in Bengaluru.'
                        : 'Pending moderation review: moderators check salary transparency, clear role responsibilities, and employer GSTIN status before going live.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setListingPublished((prev) => !prev)}
                    className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/12 bg-[#0D1016] px-4 py-2.5 text-xs font-medium text-[#F2F4F8] transition-colors hover:bg-white/[0.06]"
                  >
                    <CheckCircle2
                      className={`h-4 w-4 ${
                        listingPublished ? 'text-[#22C58B]' : 'text-[#8C96A8]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {listingPublished
                        ? 'Approved to publish (preview)'
                        : 'Simulate moderation approval'}
                    </span>
                  </button>
                </div>
              </DepthCard>
            </div>

            <div className="w-[84vw] max-w-[400px] shrink-0 snap-start sm:w-[390px] lg:w-[410px]">
              <DepthCard maxTilt={2} className="flex h-full flex-col p-7">
                <div className="relative z-10">
                  <p className="text-xs font-medium text-[#7DE5BE]">
                    Candidate match summary
                  </p>
                  <p className="mt-1 text-xs text-[#7C8698]">
                    Illustrative pre-screened matches
                  </p>
                  <ul className="mt-5 divide-y divide-white/[0.08] border-t border-white/[0.08]">
                    {MATCHED_CANDIDATES.map((candidate) => (
                      <li key={candidate.id} className="py-3.5 last:pb-0">
                        <div className="flex flex-col gap-0.5">
                          <p className="font-display text-sm font-semibold text-[#F2F4F8]">
                            {candidate.profile}
                          </p>
                          <p className="text-xs text-[#8C96A8]">
                            {candidate.experience} · {candidate.skills}
                          </p>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#B6C0CE]">
                          {candidate.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </DepthCard>
            </div>
          </HorizontalRail>
        )}
      </div>
    </section>
  );
}
