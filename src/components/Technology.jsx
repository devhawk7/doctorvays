import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { useConsultation } from '@/lib/ConsultationContext';
import { translations } from '@/lib/translations';

export default function Technology() {
  const { lang } = useLang();
  const { openConsultation } = useConsultation();
  const t = translations[lang];

  return (
    <section id="technology" className="py-20 md:py-32 px-6 md:px-12 bg-slate-950/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1 text-white">
            <p className="text-[11px] tracking-luxe uppercase text-gold mb-5">{t.technology.label}</p>
            <h2 className="font-heading text-3xl md:text-5xl leading-[1.1] text-white mb-6 text-balance">{t.technology.title}</h2>
            <p className="text-white/70 leading-relaxed mb-8">{t.technology.subtitle}</p>
            <button
              onClick={() => openConsultation()}
              className="button-glass"
            >
              {t.technology.cta}
            </button>
          </div>
          <div className="order-1 lg:order-2">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="https://media.base44.com/images/public/6a46aa1730456f972c58e1f6/761dc8c85_generated_image.png"
                alt={t.technology.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
