import {HirelyLogo} from './HirelyLogo';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <a
            href="#overview"
            className="font-display inline-flex items-center gap-2 text-base font-semibold tracking-tight text-[#F2F4F8]"
          >
            <HirelyLogo size={24} />
            <span>Hirely</span>
          </a>
          <p className="mt-1 text-xs text-[#7C8698]">
            © 2026 Hirely — WORK Safe Job Portal. Verified jobs, zero fake
            listings.
          </p>
          <p className="mt-1 text-xs leading-snug text-[#7C8698]">
            Founded and owned by Saurav Dey.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#8C96A8]"
        >
          <a
            href="#trust-safety"
            className="whitespace-nowrap transition-colors hover:text-[#F2F4F8]"
          >
            Trust & Safety
          </a>
          <a
            href="#nimo-ai"
            className="whitespace-nowrap transition-colors hover:text-[#F2F4F8]"
          >
            Nimo AI
          </a>
          <a
            href="#waitlist"
            className="whitespace-nowrap transition-colors hover:text-[#F2F4F8]"
          >
            Beta Waitlist
          </a>
        </nav>
      </div>
    </footer>
  );
}
