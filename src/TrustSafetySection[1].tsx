import {
  Building2,
  FileCheck2,
  Layers,
  MessageSquareLock,
} from 'lucide-react';
import {useState} from 'react';
import {DepthCard} from './DepthCard';

const GLASS_LAYERS_IMAGE =
  '/src/assets/images/hirely_glass_layers_1798295738427.jpg';

const TRUST_CARDS = [
  {
    index: '01',
    title: 'GSTIN & Company Verification',
    summary:
      'Employers clear active GSTIN checks, corporate domain verification, and legal entity matching before posting any opening.',
    detail: 'Stops fake recruiters and unverified agencies at the gate.',
    icon: Building2,
  },
  {
    index: '02',
    title: 'Moderated Roles',
    summary:
      'Every listing is reviewed for accurate scope, clear pay bands, and duplicate signals so dead or misleading roles stay off the board.',
    detail: 'Zero registration fees, pyramid schemes, or bait-and-switch ads.',
    icon: FileCheck2,
  },
  {
    index: '03',
    title: 'Safe Chat',
    summary:
      'Message verified hiring teams inside protected threads designed to catch suspicious links, unsolicited spam, and off-platform requests.',
    detail: 'Keep your phone number private until you choose to share it.',
    icon: MessageSquareLock,
  },
] as const;

export function TrustSafetySection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="trust-safety"
      className="border-t border-white/[0.06] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#7DE5BE]">
            Trust & Safety
          </p>
          <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F2F4F8] md:text-4xl">
            Three checks between every listing and your inbox
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#98A2B3]">
            Job hunting should not require guessing whether a company is real.
            Hirely verifies who is hiring, reviews every role, and keeps
            conversations safe by default.
          </p>
        </div>

        <div className="depth-stage mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRUST_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <DepthCard
                key={card.index}
                maxTilt={3}
                className="flex h-full flex-col p-7"
              >
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#1B212C] text-[#22C58B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#7C8698]">
                    {card.index}
                  </span>
                </div>

                <h3 className="font-display relative z-10 mt-6 text-lg font-semibold leading-snug text-[#F2F4F8]">
                  {card.title}
                </h3>

                <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#98A2B3]">
                  {card.summary}
                </p>

                <p className="relative z-10 mt-auto border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-[#CBD5E1]">
                  {card.detail}
                </p>
              </DepthCard>
            );
          })}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101319]">
          <div className="relative h-44 w-full sm:h-52 md:h-56">
            {!imageError ? (
              <img
                src={GLASS_LAYERS_IMAGE}
                alt="Precision-stacked dark obsidian glass planes representing layered hiring verification"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center opacity-85"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-r from-[#0F131B] via-[#131924] to-[#0C1713]">
                <Layers
                  className="h-9 w-9 text-[#22C58B]/70"
                  aria-hidden="true"
                />
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0D11]/92 via-[#0B0D11]/62 to-[#0B0D11]/35"
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex items-center px-7 md:px-10">
              <div className="max-w-lg">
                <p className="font-display text-lg font-semibold text-[#F2F4F8] md:text-xl">
                  Built on accountability from the first listing
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#B6C0CE]">
                  If a role expires, changes scope, or fails moderation review,
                  it is pulled from active search immediately so candidates stop
                  losing time to stale posts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
