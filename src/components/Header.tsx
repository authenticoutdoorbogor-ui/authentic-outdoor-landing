import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { OFFICIAL_SOCIAL_CHANNELS, SocialIcon } from './SocialIcons';

const OFFICIAL_LOGO_URL =
  'https://res.cloudinary.com/pvsfyvti/image/upload/v1796299804/LOGO_PUTIH_TRANSPARAN__1__253e9991.png';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Legacy', href: '#legacy' },
  { label: 'Advantages', href: '#advantages' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#09090B]/85 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-transparent'
        }`}
      >
        <div
          className={`max-w-[1200px] mx-auto px-6 sm:px-8 md:px-10 lg:px-12 h-[72px] md:h-[82px] flex items-center justify-between gap-6 lg:gap-10 ${
            scrolled ? '' : 'border-b border-white/[0.12]'
          }`}
        >
          {/* Left Zone: Official Logo left-aligned */}
          <div className="flex items-center justify-start shrink-0">
            <a
              href="#top"
              aria-label="Authentic Outdoor — Back to top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-start shrink-0 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 rounded"
            >
              <img
                src={OFFICIAL_LOGO_URL}
                alt="Authentic Outdoor"
                referrerPolicy="no-referrer"
                className="h-9 sm:h-10 md:h-11 lg:h-12 w-auto max-w-[190px] sm:max-w-[225px] md:max-w-[260px] object-contain object-left select-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
              />
            </a>
          </div>

          {/* Center Zone: Primary Navigation Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center justify-center gap-6 lg:gap-8"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="text-[11px] lg:text-[12px] font-normal tracking-[0.04em] text-white/90 hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 relative py-1 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-white hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Zone: Official Social Icons (Desktop) & Menu Trigger (Mobile) */}
          <div className="flex items-center justify-end gap-2 shrink-0">
            <nav
              aria-label="Social media resmi"
              className="hidden md:flex items-center gap-3.5 lg:gap-4"
            >
              {OFFICIAL_SOCIAL_CHANNELS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  title={item.title}
                  aria-label={item.title}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full text-white/85 hover:text-white hover:bg-white/[0.08] transition-all duration-200 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/50"
                >
                  <SocialIcon platform={item.id} className="w-[16px] h-[16px]" />
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 text-white hover:text-white/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 rounded-full"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#0A0A0C]/98 backdrop-blur-xl pt-24 px-8 pb-10 flex flex-col justify-between md:hidden">
          <nav aria-label="Mobile primary navigation" className="flex flex-col gap-6">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="font-display text-3xl font-medium tracking-[-0.02em] text-white/90 hover:text-white transition-colors border-b border-white/[0.08] pb-4"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-8 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-4">
            {OFFICIAL_SOCIAL_CHANNELS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                title={item.title}
                aria-label={item.title}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs tracking-[0.04em] text-white/80 hover:text-white transition-colors py-2"
              >
                <SocialIcon platform={item.id} className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
