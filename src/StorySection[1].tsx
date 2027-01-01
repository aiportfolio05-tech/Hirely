import {ShieldCheck} from 'lucide-react';
import {DepthCard} from './DepthCard';

export function StorySection() {
  return (
    <section
      id="story"
      className="border-t border-white/[0.06] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="depth-stage">
          <DepthCard maxTilt={1.8} className="p-7 md:p-10 lg:p-12">
            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#7DE5BE]">
                    Our Story
                  </p>
                  <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F2F4F8] md:text-4xl">
                    Built on one clear rule: trust before listings
                  </h2>
                </div>

                <div className="mt-8 border-t border-white/[0.08] pt-5">
                  <span className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-[#0D1016] px-3 py-1.5 text-xs font-medium text-[#E5E9F0]">
                    <ShieldCheck
                      className="h-3.5 w-3.5 shrink-0 text-[#22C58B]"
                      aria-hidden="true"
                    />
                    <span>Saurav Dey — Founder & Owner, Hirely</span>
                  </span>
                </div>
              </div>

              <div className="space-y-8 lg:col-span-7">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#F2F4F8]">
                    Founder introduction
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#CBD5E1]">
                    Founded by Saurav Dey, Hirely was born out of a simple
                    frustration: job hunting in India has become noisy and
                    unsafe. From fake recruiters and ghost jobs to
                    WhatsApp/Telegram scams, genuine talent wastes time and
                    energy trying to figure out which listings are real.
                  </p>
                </div>

                <div className="border-t border-white/[0.08] pt-7">
                  <h3 className="font-display text-lg font-semibold text-[#F2F4F8]">
                    Motive & Vision
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#98A2B3]">
                    Saurav built Hirely as a WORK Safe Job Portal with one clear
                    rule—trust before listings. By requiring GSTIN and domain
                    verification for employers, moderating every role, offering
                    protected in-app chat, and guiding candidates with Nimo AI,
                    Hirely aims to make hiring transparent, safe, and
                    fair—rolling out city by city so quality always comes first.
                  </p>
                </div>
              </div>
            </div>
          </DepthCard>
        </div>
      </div>
    </section>
  );
}
