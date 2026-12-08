import { useState } from 'react';
import { ArrowRight, Menu, X, Zap } from 'lucide-react';
import { APP_URL, NAV_LINKS } from '../config/app';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-16 md:h-20 bg-[#ffe17c] border-b-2 border-black">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <span className="w-10 h-10 bg-black border-2 border-black rounded-lg flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-[#ffe17c]" aria-hidden="true" />
          </span>
          <span className="font-display font-extrabold text-xl md:text-2xl tracking-tight text-black">
            Kontenly
          </span>
        </a>

        {/* Zone 2: Horizontal Anchor Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm lg:text-base font-bold text-black hover:underline underline-offset-4 decoration-2 whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={APP_URL}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#171e19] text-white font-bold text-sm border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <span>Coba aplikasi</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="md:hidden w-11 h-11 bg-white text-black border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden bg-[#ffe17c] border-b-2 border-black px-4 py-4 shadow-[0px_6px_0px_0px_#000000]">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] px-4 py-2.5 bg-white border-2 border-black rounded-xl font-bold text-black flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ))}
            <a
              href={APP_URL}
              onClick={() => setMobileOpen(false)}
              className="mt-1 min-h-[48px] px-4 py-3 bg-[#171e19] text-white border-2 border-black rounded-xl font-bold flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#000000]"
            >
              <span>Coba aplikasi</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
