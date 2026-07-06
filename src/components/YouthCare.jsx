import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function YouthCare() {
  const { lang } = useLang();
  const t = translations[lang];

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 bg-slate-950/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-14">
          <p className="text-[11px] tracking-wide-luxe uppercase text-navy mb-3">{t.youthCare.label}</p>
          <h2 className="font-heading text-3xl md:text-5xl text-navy leading-[1.1] text-balance">
            {t.youthCare.title}
          </h2>
          <p className="text-obsidian/60 max-w-2xl mx-auto mt-4">{t.youthCare.subtitle}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {t.youthCare.cards.map((card, index) => (
            <div key={index} className="rounded-[2rem] border border-white/10 p-8 glass-card">
              <p className="text-[10px] tracking-wide-luxe uppercase text-gold mb-4">{card.label}</p>
              <h3 className="font-heading text-xl text-white mb-3">{card.title}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
