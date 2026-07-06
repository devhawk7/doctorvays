import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { useConsultation } from '@/lib/ConsultationContext';
import { translations } from '@/lib/translations';

export default function Technology() {
  const { lang } = useLang();
  const { openConsultation } = useConsultation();
  const t = translations[lang];

  return (
    <section id="technology" className="py-24 md:py-40 px-6 md:px-12 bg-[var(--bg-secondary)]">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-caption mb-6 text-[var(--accent-gold)]">{t.technology.label}</p>
            <h2 className="heading-2 mb-8 text-[var(--text-primary)] text-balance">{t.technology.title}</h2>
            <p className="text-body mb-10 text-[var(--text-secondary)]">{t.technology.subtitle}</p>
            <button
              onClick={() => openConsultation()}
              className="btn-primary"
            >
              {t.technology.cta}
            </button>
          </div>
          <div className="order-1 lg:order-2">
            <div className="aspect-[4/3] overflow-hidden border border-[var(--border-color)] hover:border-[var(--accent-gold)] transition-all duration-500">
              <img
                src="https://media.base44.com/images/public/6a46aa1730456f972c58e1f6/761dc8c85_generated_image.png"
                alt={t.technology.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
