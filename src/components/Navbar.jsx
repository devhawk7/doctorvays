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
          ? 'border-[var(--border-color)] bg-[rgba(245,243,240,0.95)] backdrop-blur-[12px]'
          : 'border-[var(--border-subtle)] bg-[rgba(245,243,240,0.85)]'
      }`}
    >
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        <Link to="/" className="font-serif text-2xl font-bold tracking-tight text-[var(--text-primary)] transition-colors duration-300 hover:text-[var(--accent-gold)]">
          DOCTORVAYS
        </Link>

        <nav className="hidden items-center gap-12 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--accent-gold)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          <button
            onClick={toggleLang}
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--text-tertiary)] transition-colors duration-300 hover:text-[var(--accent-gold)]"
          >
            <span className={lang === 'ru' ? 'text-[var(--text-primary)] font-semibold' : 'text-[var(--text-tertiary)]'}>RU</span>
            <span className="text-[var(--border-color)]">/</span>
            <span className={lang === 'uz' ? 'text-[var(--text-primary)] font-semibold' : 'text-[var(--text-tertiary)]'}>UZ</span>
          </button>

          <button onClick={() => openConsultation()} className="hidden btn-gold md:inline-flex">
            {t.nav.book}
          </button>

          <button
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--accent-gold)] lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {mobileOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-6 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--accent-gold)]"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                openConsultation();
              }}
              className="mt-4 btn-gold w-full"
            >
              {t.nav.book}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
