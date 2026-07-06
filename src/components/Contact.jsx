import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { useConsultation } from '@/lib/ConsultationContext';
import { translations } from '@/lib/translations';

export default function Contact() {
  const { lang } = useLang();
  const { openConsultation } = useConsultation();
  const t = translations[lang];

  const items = [
    { label: t.contact.address, value: t.contact.addressVal },
    { label: t.contact.phone, value: '+998 90 123 45 67' },
    { label: t.contact.email, value: 'info@doctorvays.uz' },
    { label: t.contact.hours, value: t.contact.hoursVal },
  ];

  return (
    <section id="contact" className="py-24 md:py-40 px-6 md:px-12 bg-[var(--accent-navy)] text-white">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <p className="text-caption mb-6 text-[var(--accent-gold)]">{t.nav.resources}</p>
            <h2 className="heading-2 mb-12 text-balance text-white">{t.doctors.title}</h2>
            <div className="space-y-8">
              {items.map((item, i) => (
                <div key={i} className="border-b border-white/15 pb-6">
                  <p className="text-xs uppercase tracking-widest text-[var(--accent-gold)] mb-2">{item.label}</p>
                  <p className="text-lg font-light text-white/90">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end justify-center gap-10">
            <p className="text-2xl md:text-3xl font-serif font-light max-w-md text-balance lg:text-right text-white/90">{t.about.title}</p>
            <button
              onClick={() => openConsultation()}
              className="btn-gold"
            >
              {t.hero.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
