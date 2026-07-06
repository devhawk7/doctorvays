import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function YouthCare() {
  const { lang } = useLang();
  const t = translations[lang];

  return (
    <section className="py-24 md:py-40 px-6 md:px-12 bg-[var(--bg-secondary)]">
      <div className="container-luxury">
        <div className="text-center mb-20">
          <p className="text-caption mb-6 text-[var(--accent-gold)]">{t.youthCare.label}</p>
          <h2 className="heading-2 text-[var(--text-primary)] leading-[1.1] text-balance mb-6">
            {t.youthCare.title}
          </h2>
          <p className="text-body max-w-2xl mx-auto text-[var(--text-secondary)]">{t.youthCare.subtitle}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {t.youthCare.cards.map((card, index) => (
            <div key={index} className="card-premium">
              <p className="text-caption mb-4 text-[var(--accent-gold)]">{card.label}</p>
              <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)] mb-3">{card.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
