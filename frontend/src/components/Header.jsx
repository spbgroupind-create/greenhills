import React, { useEffect, useState } from 'react';
import spbLogo from '../assets/spb logo.png';
import { navigateToSection, SECTION_PATHS } from '../utils/navigation.js';

const NAV_LINKS = [
  { id: 'highlights', label: 'Highlights', href: SECTION_PATHS.highlights },
  { id: 'plots', label: 'Plot Details', href: SECTION_PATHS.plots },
  { id: 'master-plan', label: 'Master Plan', href: SECTION_PATHS['master-plan'] },
  { id: 'amen', label: 'Amenities', href: SECTION_PATHS.amen },
  { id: 'loc', label: 'Location', href: SECTION_PATHS.loc },
  { id: 'faqs', label: 'FAQs', href: SECTION_PATHS.faqs },
];

export default function Header({ onOpenEnquire }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    function onScroll() {
      if (window.scrollY < 220) {
        setActiveId('');
        return;
      }
      const triggerY = 180;
      let current = '';
      for (let i = 0; i < NAV_LINKS.length; i++) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= triggerY) {
            current = NAV_LINKS[i].id;
          }
        }
      }
      setActiveId(current);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#FCFBF8]/95 backdrop-blur-xl border-b border-[#0C2318]/10 shadow-[0_4px_22px_rgba(12,35,24,0.06)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-2.5">
        <div className="flex items-center justify-between gap-6">
          <a
            href={SECTION_PATHS.home}
            onClick={(e) => navigateToSection(e, 'home')}
            className="group inline-flex items-center gap-3 no-underline shrink-0"
            aria-label="SPB Group — Green Hills"
          >
            <img src={spbLogo} alt="SPB Group" className="h-9 sm:h-10 w-auto object-contain block" />
            <span className="w-[1px] h-7 bg-[#C4A464]/45" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="font-serif text-[18px] sm:text-[20px] leading-none text-[#0C2318] tracking-tight">
                Green Hills
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8E6F36] mt-1 leading-none">
                SPB Group · Hosur
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-[11px] font-semibold uppercase tracking-[0.17em]">
            {NAV_LINKS.map((link) => {
              const active = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => navigateToSection(e, link.id)}
                  className={`py-1.5 no-underline border-b-2 transition-colors ${active
                    ? 'text-[#8E6F36] border-[#C4A464]'
                    : 'text-[#0C2318]/75 border-transparent hover:text-[#0C2318] hover:border-[#C4A464]/55'
                    }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center">
            <a
              href={SECTION_PATHS.contact}
              onClick={(e) => navigateToSection(e, 'contact')}
              className="inline-flex items-center justify-center min-h-[38px] px-5 rounded-[2px] bg-[#0C2318] hover:bg-[#173B2A] text-[#FCFBF8] border border-[#0C2318] no-underline font-semibold text-[11px] uppercase tracking-[0.18em] transition-colors"
            >
              Contact Us
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-[2px] text-[#0C2318] hover:bg-[#0C2318]/5 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden mt-3 pt-4 pb-2 border-t border-[#0C2318]/10 flex flex-wrap gap-2.5 justify-center text-[11px] uppercase tracking-[0.16em] font-semibold">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  setMobileOpen(false);
                  navigateToSection(e, link.id);
                }}
                className="px-3 py-1.5 border border-[#0C2318]/15 rounded-[2px] no-underline text-[#0C2318] hover:border-[#C4A464]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SECTION_PATHS.contact}
              onClick={(e) => {
                setMobileOpen(false);
                navigateToSection(e, 'contact');
              }}
              className="sm:hidden px-3 py-1.5 bg-[#0C2318] text-[#FCFBF8] rounded-[2px] no-underline"
            >
              Contact Us
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
