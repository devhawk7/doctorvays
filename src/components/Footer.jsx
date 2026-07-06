import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function Footer() {
  const { lang } = useLang();
  const t = translations[lang];

  const links = [
    { label: t.nav.about, href: '/#about' },
    { label: t.nav.team, href: '/#doctors' },
    { label: t.nav.treatments, href: '/#services' },
    { label: t.nav.technology, href: '/#technology' },
    { label: t.nav.resources, href: '/#contact' },
  ];

  return (
    <footer className="bg-[var(--text-primary)] text-white pt-16 pb-8 px-6 md:px-12">
      <div className="container-luxury">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 items-start pb-12 border-b border-white/10">
          <div>
            <Link to="/" className="font-serif text-2xl md:text-3xl font-bold text-white">DOCTORVAYS</Link>
            <p className="text-sm text-white/60 font-light mt-4 max-w-xs leading-relaxed">{t.footer.tagline}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--accent-gold)] mb-4 font-semibold">{t.footer.quickLinks}</p>
            <nav className="flex flex-col gap-3">
              {links.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-white/60 hover:text-[var(--accent-gold)] transition-colors duration-300">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--accent-gold)] mb-4 font-semibold">{t.footer.contactTitle}</p>
            <div className="flex flex-col gap-3">
              <a href="tel:+998901234567" className="text-sm text-white/60 hover:text-[var(--accent-gold)] transition-colors">+998 90 123 45 67</a>
              <a href="mailto:info@doctorvays.uz" className="text-sm text-white/60 hover:text-[var(--accent-gold)] transition-colors">info@doctorvays.uz</a>
              <p className="text-sm text-white/60">{t.contact.addressVal}</p>
              <p className="text-sm text-white/60">{t.contact.hoursVal}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">© {new Date().getFullYear()} Doctor Vays. {t.footer.rights}.</p>
          <p className="text-xs tracking-widest uppercase text-white/30">Tashkent · Uzbekistan</p>
        </div>
      </div>
    </footer>
  );
}
