import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { useConsultation } from '@/lib/ConsultationContext';
import { translations, doctorsData } from '@/lib/translations';

export default function Doctors() {
  const { lang } = useLang();
  const { openConsultation } = useConsultation();
  const t = translations[lang];

  return (
    <section id="doctors" className="py-24 md:py-40 px-6 md:px-12 bg-[var(--bg-primary)]">
      <div className="container-luxury">
        <div className="text-center mb-20">
          <p className="text-caption mb-6 text-[var(--accent-gold)]">{t.doctors.label}</p>
          <h2 className="heading-2 mb-6 text-[var(--text-primary)] text-balance">{t.doctors.title}</h2>
          <p className="text-body max-w-2xl mx-auto text-[var(--text-secondary)]">{t.doctors.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-16">
          {doctorsData.map((doc) => (
            <div key={doc.id} className="flex flex-col items-center text-center group cursor-pointer" onClick={() => openConsultation()}>
              <div className="w-48 h-48 md:w-56 md:h-56 overflow-hidden mb-8 border border-[var(--border-color)] group-hover:border-[var(--accent-gold)] transition-all duration-500">
                <img
                  src={doc.image}
                  alt={lang === 'ru' ? doc.nameRu : doc.nameUz}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)] mb-2">{lang === 'ru' ? doc.nameRu : doc.nameUz}</h3>
              <p className="text-sm text-[var(--text-secondary)] font-light mb-4">{lang === 'ru' ? doc.specRu : doc.specUz}</p>
              <p className="text-xs uppercase tracking-widest text-[var(--accent-gold)]">{doc.exp} {t.doctors.exp}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => openConsultation()}
            className="btn-primary"
          >
            {t.doctors.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
