import {Check, CornerDownLeft, FileText} from 'lucide-react';
import {useState} from 'react';
import {DepthCard} from './DepthCard';

interface GuidanceSample {
  id: string;
  label: string;
  city: string;
  prompt: string;
  matchedSkills: string;
  focusGap: string;
  guidance: string;
  sampleRole: string;
  sampleCompany: string;
  sampleRange: string;
}

const GUIDANCE_SAMPLES: readonly GuidanceSample[] = [
  {
    id: 'backend',
    label: 'Backend Engineer',
    city: 'Bengaluru',
    prompt:
      'I have 2 years of Node.js and PostgreSQL experience. Which verified openings match my background?',
    matchedSkills: 'Node.js · PostgreSQL · REST APIs',
    focusGap: 'Add brief notes on query indexing or caching metrics to your summary.',
    guidance:
      'Three moderated roles in Bengaluru align with your backend stack without requiring senior architecture ownership.',
    sampleRole: 'Software Engineer — APIs',
    sampleCompany: 'Verified SaaS Employer · Bengaluru',
    sampleRange: 'Hybrid · Full-time',
  },
  {
    id: 'design',
    label: 'Product Designer',
    city: 'Mumbai',
    prompt:
      'Where do my Figma design system skills fit among current junior-to-mid roles?',
    matchedSkills: 'Figma · Design Systems · Prototyping',
    focusGap: 'Highlight one shipped flow showing measurable task-completion gains.',
    guidance:
      'Prioritize product teams hiring for web workflows where component ownership is explicitly listed in the role scope.',
    sampleRole: 'UI/UX Product Designer',
    sampleCompany: 'Verified Fintech Employer · Mumbai',
    sampleRange: 'On-site · Full-time',
  },
  {
    id: 'operations',
    label: 'Data Analyst',
    city: 'Pune',
    prompt:
      'Which roles accept SQL and spreadsheet reporting while I finish learning Python?',
    matchedSkills: 'SQL · Excel Modeling · Reporting',
    focusGap: 'Include two concise dashboard examples tied to revenue or ops tracking.',
    guidance:
      'Target business operations analyst roles where SQL querying drives weekly reporting decisions ahead of scripting.',
    sampleRole: 'Operations Data Analyst',
    sampleCompany: 'Verified Logistics Employer · Pune',
    sampleRange: 'Hybrid · Full-time',
  },
];

export function NimoAISection() {
  const [activeId, setActiveId] = useState<string>(GUIDANCE_SAMPLES[0].id);
  const activeSample =
    GUIDANCE_SAMPLES.find((item) => item.id === activeId) ?? GUIDANCE_SAMPLES[0];

  return (
    <section
      id="nimo-ai"
      className="border-t border-white/[0.06] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="depth-stage">
          <DepthCard maxTilt={2.2} className="p-7 md:p-10 lg:p-12">
            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-xs font-medium tracking-wide text-[#7DE5BE]">
                  Nimo AI
                </p>
                <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F2F4F8] md:text-[2.125rem] md:leading-[1.14]">
                  Clear, text-based career guidance tied to real openings
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#98A2B3]">
                  Nimo AI reads your skills and experience to return practical
                  written feedback—matched directly against verified live jobs
                  on Hirely rather than generic career templates.
                </p>

                <ul className="mt-8 divide-y divide-white/[0.08] border-t border-white/[0.08]">
                  <li className="flex items-start gap-3 py-4">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22C58B]"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-[#CBD5E1]">
                      Skill-to-role matching written in plain language
                    </span>
                  </li>
                  <li className="flex items-start gap-3 py-4">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22C58B]"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-[#CBD5E1]">
                      Actionable notes on what to sharpen before you apply
                    </span>
                  </li>
                  <li className="flex items-start gap-3 pt-4">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22C58B]"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-[#CBD5E1]">
                      Grounded exclusively in moderated, currently open listings
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      role="tablist"
                      aria-label="Sample Nimo AI role previews"
                      className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#0D1016] p-1"
                    >
                      {GUIDANCE_SAMPLES.map((sample) => {
                        const isActive = sample.id === activeSample.id;
                        return (
                          <button
                            key={sample.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveId(sample.id)}
                            className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                              isActive
                                ? 'bg-[#1D2330] text-[#F2F4F8]'
                                : 'text-[#8C96A8] hover:text-[#D6DCE5]'
                            }`}
                          >
                            {sample.label}
                          </button>
                        );
                      })}
                    </div>

                    <span className="text-xs text-[#7C8698]">
                      Sample text preview
                    </span>
                  </div>

                  <div className="mt-6 space-y-5 border-t border-white/[0.08] pt-6">
                    <div>
                      <p className="text-xs font-medium text-[#7C8698]">
                        Candidate question
                      </p>
                      <p className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-[#F2F4F8]">
                        <CornerDownLeft
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#7C8698]"
                          aria-hidden="true"
                        />
                        <span>{activeSample.prompt}</span>
                      </p>
                    </div>

                    <div className="border-t border-white/[0.08] pt-5">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#7DE5BE]">
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Nimo AI response</span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                        {activeSample.guidance}
                      </p>

                      <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-4 sm:grid-cols-2">
                        <div>
                          <dt className="text-xs text-[#7C8698]">
                            Matched skills
                          </dt>
                          <dd className="mt-1 text-sm font-medium text-[#E5E9F0]">
                            {activeSample.matchedSkills}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#7C8698]">
                            Suggested improvement
                          </dt>
                          <dd className="mt-1 text-sm text-[#B6C0CE]">
                            {activeSample.focusGap}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="border-t border-white/[0.08] pt-4">
                      <p className="text-xs text-[#7C8698]">
                        Illustrative live opening match
                      </p>
                      <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                        <p className="font-display text-sm font-semibold text-[#F2F4F8]">
                          {activeSample.sampleRole}
                        </p>
                        <p className="text-xs text-[#98A2B3]">
                          {activeSample.sampleCompany} · {activeSample.sampleRange}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DepthCard>
        </div>
      </div>
    </section>
  );
}
