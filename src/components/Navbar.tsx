'use client';

import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { href: '#home', label: 'home' },
  { href: '#stats', label: 'stats' },
  { href: '#work', label: 'work' },
  { href: '#achievements', label: 'achievements' },
  { href: '#contact', label: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = NAV_LINKS.map(l => l.href.slice(1));
      let current = 'home';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) current = section;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
          scrolled ? 'bg-[#131313]/80 backdrop-blur-xl shadow-lg shadow-black/20' : 'bg-transparent'
        }`}
      >
        <div className="flex justify-between items-center px-6 md:px-12 lg:px-20 py-4 max-w-[1440px] mx-auto">
          <a href="#home" className="text-xl font-bold text-on-surface tracking-tighter font-headline hover:text-signal-green transition-colors">
            SOHAM<span className="text-signal-green">_</span>MARGAJ
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 items-center">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={`font-headline lowercase tracking-tighter text-sm transition-all duration-300 ${
                  activeSection === link.href.slice(1)
                    ? 'text-signal-green border-b-2 border-signal-green pb-1'
                    : 'text-on-surface-variant hover:text-signal-green'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-signal-green p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileMenuOpen ? (
                <path d="M6 6L18 18M6 18L18 6" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#131313]/95 backdrop-blur-xl border-t border-outline-variant/20">
            <div className="flex flex-col px-6 py-4 gap-4">
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-headline lowercase tracking-tighter text-lg py-2 transition-colors ${
                    activeSection === link.href.slice(1) ? 'text-signal-green' : 'text-on-surface-variant'
                  }`}
                >
                  {'> '}{link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Side Progress Nav (Desktop) */}
      <aside className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-6 items-center">
        <div className="flex flex-col gap-6 items-center">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-all duration-300 ${
                activeSection === link.href.slice(1)
                  ? 'text-signal-green scale-150'
                  : 'text-outline-variant hover:text-signal-green scale-100'
              }`}
              title={link.label}
            >
              <div className={`w-2 h-2 rounded-full ${
                activeSection === link.href.slice(1) ? 'bg-signal-green' : 'bg-outline-variant'
              }`} />
            </a>
          ))}
        </div>
        <div className="h-16 w-[1px] bg-outline-variant/30 mt-3" />
        <span
          className="font-headline text-[9px] uppercase tracking-[0.3em] text-on-surface-variant"
          style={{ writingMode: 'vertical-rl' }}
        >
          Scroll
        </span>
      </aside>
    </>
  );
}
