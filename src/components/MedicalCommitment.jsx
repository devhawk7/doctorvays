import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function MedicalCommitment() {
  const { lang } = useLang();
  const t = translations[lang];

  return (
    <section className="py-24 md:py-40 px-6 md:px-12 bg-[var(--bg-primary)]">
      <div className="container-luxury">
        <div className="text-center mb-20">
          <p className="text-caption mb-6 text-[var(--accent-gold)]">{t.commitment.label}</p>
          <h2 className="heading-2 mb-6 text-[var(--text-primary)] text-balance">{t.commitment.title}</h2>
          <p className="text-body max-w-2xl mx-auto text-[var(--text-secondary)]">{t.commitment.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 mb-20">
          <div>
            <h3 className="font-serif text-2xl text-[var(--text-primary)] mb-8 pb-4 border-b border-[var(--border-color)]">{t.commitment.col1Title}</h3>
            <ul className="space-y-4">
              {t.commitment.col1.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[var(--accent-gold)] mt-1 flex-shrink-0 font-semibold">✓</span>
                  <span className="text-[var(--text-secondary)] text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-2xl text-[var(--text-primary)] mb-8 pb-4 border-b border-[var(--border-color)]">{t.commitment.col2Title}</h3>
            <ul className="space-y-4">
              {t.commitment.col2.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[var(--accent-gold)] mt-1 flex-shrink-0 font-semibold">✓</span>
                  <span className="text-[var(--text-secondary)] text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-16 border-t border-[var(--border-color)]">
          <div className="flex flex-col items-center text-center md:items-start md:text-left gap-6">
            <div className="w-16 h-16 bg-[var(--accent-navy)] flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
                <path d="M9 11h6M11 9v4" stroke="white" strokeWidth="1" />
              </svg>
            </div>
            <div>
              <p className="font-serif text-lg font-semibold text-[var(--text-primary)] mb-2">{t.commitment.icon1Title}</p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">{t.commitment.icon1Text}</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center md:items-start md:text-left gap-6">
            <div className="w-16 h-16 bg-[var(--accent-navy)] flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z" />
              </svg>
            </div>
            <div>
              <p className="font-serif text-lg font-semibold text-[var(--text-primary)] mb-2">{t.commitment.icon2Title}</p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">{t.commitment.icon2Text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
