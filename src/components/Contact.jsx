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
    <section id="contact" className="py-20 md:py-32 px-6 md:px-12 bg-navy text-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-[11px] tracking-luxe uppercase text-greige mb-5">{t.nav.resources}</p>
            <h2 className="font-heading text-3xl md:text-5xl leading-[1.1] mb-10 text-balance">{t.doctors.title}</h2>
            <div className="space-y-6">
              {items.map((item, i) => (
                <div key={i} className="border-b border-white/10 pb-5">
                  <p className="text-[10px] tracking-wide-luxe uppercase text-greige mb-2">{item.label}</p>
                  <p className="text-lg font-light">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end justify-center gap-8">
            <p className="text-xl md:text-2xl font-heading font-light max-w-md text-balance lg:text-right">{t.about.title}</p>
            <button
              onClick={() => openConsultation()}
              className="button-glass"
            >
              {t.hero.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
