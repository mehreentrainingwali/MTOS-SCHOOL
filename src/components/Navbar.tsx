import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { ASSETS, LINKS } from '../data/content';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Classrooms', href: '#classrooms' },
  { label: 'Connect', href: '#connect' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E6E2DA]'
          : 'bg-[#FAF9F6]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Lockup (Single line, zero subtitle clutter) */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg py-1"
          aria-label="Mehreen Trainingwali — MTOS Home"
        >
          <img
            src={ASSETS.logo}
            alt="MTOS Kids School Logo"
            referrerPolicy="no-referrer"
            className="h-9 w-auto object-contain rounded-md"
          />
          <span className="text-base sm:text-lg font-bold tracking-tight text-[#0B1F4B]">
            Mehreen Trainingwali
          </span>
        </a>

        {/* Zone 2: Concise Single-Line Nav Links (Laptop & Tablet) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#3D4C6E] hover:text-[#0B1F4B] transition-colors whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent hover:border-[#D81B60]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={LINKS.whatsappEnroll}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#0B1F4B] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#132E6B] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            <span>Admissions</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#E6E2DA] bg-white p-2.5 text-[#0B1F4B] hover:bg-[#F3EFE6] transition-colors min-h-[44px] min-w-[44px]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Small Tablet Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#E6E2DA] bg-[#FAF9F6] px-4 py-4 shadow-lg"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-[#0B1F4B] hover:bg-white transition-colors min-h-[44px]"
              >
                <span>{item.label}</span>
              </a>
            ))}
            <a
              href={LINKS.whatsappEnroll}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#0B1F4B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#132E6B] transition-colors min-h-[44px]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              <span>WhatsApp Admissions ({LINKS.whatsappNumber})</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
