import {ChevronDown} from 'lucide-react';
import {useState} from 'react';

const FAQ_ITEMS = [
  {
    id: 'free',
    question: 'Is Hirely free for job seekers?',
    answer:
      'Yes. Applying to verified jobs, using Safe Chat with recruiters, and reading text-based career guidance from Nimo AI are free for job seekers. Hirely will never charge candidates a registration or placement fee.',
  },
  {
    id: 'verify',
    question: 'How does Hirely verify employers and prevent fake jobs?',
    answer:
      'Before any organization can publish a role, we verify active GSTIN registration and corporate domain ownership. Listings also go through human moderation checks to filter out ghost jobs, vague descriptions, duplicate posts, and fee-based scams.',
  },
  {
    id: 'nimo',
    question: 'What is Nimo AI and how does it help me?',
    answer:
      'Nimo AI provides concise, text-based career guidance grounded in your written skills and moderated live openings on Hirely. It highlights matching roles, points out missing skills to sharpen, and suggests practical improvements for your resume and applications.',
  },
  {
    id: 'launch',
    question: 'When will Hirely launch in my city?',
    answer:
      'We are rolling out Hirely city by city so employer verification keeps pace with candidate signups. Join the beta waitlist with your city to get notified as soon as verified listings open in your area.',
  },
  {
    id: 'privacy',
    question: 'How is my waitlist email and data used?',
    answer:
      'We only use your email, role, and city to notify you about Hirely beta access and local launch updates. We do not sell your details, share them with unverified recruiters, or send third-party marketing.',
  },
  {
    id: 'employers',
    question: 'How can employers get priority verification?',
    answer:
      'Select Employer in the beta waitlist form and include your work email and city. We onboard hiring teams in city-based batches and reach out with GSTIN and domain verification steps ahead of public launch.',
  },
] as const;

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-white/[0.06] py-20 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#7DE5BE]">
            FAQ
          </p>
          <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F2F4F8] md:text-4xl">
            Common questions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#98A2B3]">
            Quick, plain answers on verification, privacy, Nimo AI, and our beta
            rollout.
          </p>
        </div>

        <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;
            return (
              <div key={item.id}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-white"
                >
                  <span className="font-display text-base font-semibold text-[#F2F4F8]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#8C96A8] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#22C58B]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-5 pr-8 text-sm leading-relaxed text-[#98A2B3]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
