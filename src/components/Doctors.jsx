import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { useConsultation } from '@/lib/ConsultationContext';
import { translations, doctorsData } from '@/lib/translations';

export default function Doctors() {
  const { lang } = useLang();
  const { openConsultation } = useConsultation();
  const t = translations[lang];

  return (
    <section id="doctors" className="py-20 md:py-32 px-6 md:px-12 bg-slate-950/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16 text-white">
          <p className="text-[11px] tracking-luxe uppercase text-navy mb-5">{t.doctors.label}</p>
          <h2 className="font-heading text-3xl md:text-5xl leading-[1.1] text-navy mb-4 text-balance">{t.doctors.title}</h2>
          <p className="text-obsidian/60 max-w-xl mx-auto">{t.doctors.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-12">
          {doctorsData.map((doc) => (
            <div key={doc.id} className="flex flex-col items-center text-center group cursor-pointer" onClick={() => openConsultation()}>
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden mb-6 ring-4 ring-greige/40 group-hover:ring-navy transition-all duration-500">
                <img
                  src={doc.image}
                  alt={lang === 'ru' ? doc.nameRu : doc.nameUz}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <h3 className="font-heading text-xl lg:text-2xl text-navy mb-2">{lang === 'ru' ? doc.nameRu : doc.nameUz}</h3>
              <p className="text-sm text-obsidian/60 font-light mb-3">{lang === 'ru' ? doc.specRu : doc.specUz}</p>
              <p className="text-[10px] tracking-wide-luxe uppercase text-navy/50">{doc.exp} {t.doctors.exp}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => openConsultation()}
            className="button-glass"
          >
            {t.doctors.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
