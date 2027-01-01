import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {HirelyLogo} from './HirelyLogo';

interface HeaderProps {
  onJoinWaitlist: () => void;
}

const NAV_LINKS = [
  {label: 'Features', href: '#features', id: 'features'},
  {label: 'Try Demo', href: '#demo', id: 'demo'},
  {label: 'Our Story', href: '#story', id: 'story'},
  {label: 'FAQ', href: '#faq', id: 'faq'},
  {label: 'Waitlist', href: '#waitlist', id: 'waitlist'},
] as const;

export function Header({onJoinWaitlist}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    window.history.replaceState(null, '', `#${sectionId}`);
  };

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    const top = document.getElementById('overview');
    if (top) {
      top.scrollIntoView({behavior: 'smooth', block: 'start'});
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
    window.history.replaceState(null, '', '#overview');
  };

  const handlePrimaryClick = () => {
    setMobileOpen(false);
    onJoinWaitlist();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B0D11]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        <a
          href="#overview"
          onClick={handleBrandClick}
          className="font-display inline-flex whitespace-nowrap shrink-0 items-center gap-2.5 text-lg font-semibold tracking-tight text-[#F2F4F8] transition-colors hover:text-white"
        >
          <HirelyLogo size={28} />
          <span>Hirely</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => handleNavClick(event, link.id)}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#98A2B3] underline-offset-8 transition-colors hover:text-[#F2F4F8] hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handlePrimaryClick}
            className="hidden cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[#22C58B] px-4 py-2 text-sm font-semibold text-[#06150F] transition-colors hover:bg-[#2BD498] md:inline-flex"
          >
            Join Beta Waitlist
          </button>

          <button
            type="button"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-[#F2F4F8] transition-colors hover:bg-white/[0.06] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-panel"
          className="border-t border-white/[0.08] bg-[#0D1016] px-6 py-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.id)}
                className="flex min-h-11 items-center text-sm font-medium text-[#CBD5E1] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="mt-3 flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-[#22C58B] px-4 py-2.5 text-sm font-semibold text-[#06150F] transition-colors hover:bg-[#2BD498]"
            >
              Join Beta Waitlist
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
