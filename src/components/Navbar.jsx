import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { useConsultation } from '@/lib/ConsultationContext';
import { translations } from '@/lib/translations';

export default function Navbar() {
  const { lang, toggleLang } = useLang();
  const { openConsultation } = useConsultation();
  const t = translations[lang];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.about, href: '/#about' },
    { label: t.nav.team, href: '/#doctors' },
    { label: t.nav.treatments, href: '/#services' },
    { label: t.nav.technology, href: '/#technology' },
    { label: t.nav.resources, href: '/#contact' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? 'border-[rgba(255,255,255,0.16)] bg-[rgba(25,25,25,0.24)] backdrop-blur-[18px]'
          : 'border-[rgba(255,255,255,0.10)] bg-[rgba(25,25,25,0.16)] backdrop-blur-[18px]'
      }`}
    >
      <div className="mx-auto flex h-[80px] max-w-[1440px] items-center justify-between px-6 sm:px-8 lg:px-10">
        <Link to="/" className="font-playfair text-[1.6rem] font-medium tracking-[0.06em] text-white transition-colors duration-300 hover:text-[#D9B56D] sm:text-[1.9rem]">
          Doctor Vays
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[10px] font-medium uppercase tracking-[0.28em] text-[rgba(255,255,255,0.78)] transition-all duration-350 hover:text-[#D9B56D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            onClick={toggleLang}
            className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[rgba(255,255,255,0.68)] transition-colors duration-350 hover:text-[#D9B56D]"
          >
            <span className={lang === 'ru' ? 'text-white' : 'text-[rgba(255,255,255,0.7)]'}>RU</span>
            <span className="text-[rgba(255,255,255,0.34)]">|</span>
            <span className={lang === 'uz' ? 'text-white' : 'text-[rgba(255,255,255,0.7)]'}>UZ</span>
          </button>

          <button onClick={() => openConsultation()} className="hidden glass-button md:inline-flex">
            {t.nav.book}
          </button>

          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.10)] text-white backdrop-blur-[16px] lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {mobileOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[rgba(255,255,255,0.12)] bg-[rgba(15,13,12,0.9)] px-6 py-6 backdrop-blur-[20px] lg:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[10px] font-medium uppercase tracking-[0.28em] text-[rgba(255,255,255,0.78)] transition-colors duration-300 hover:text-[#D9B56D]"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                openConsultation();
              }}
              className="mt-2 inline-flex h-12 items-center justify-center rounded-full border border-[rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.10)] px-6 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D9B56D] backdrop-blur-[16px]"
            >
              {t.nav.book}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
