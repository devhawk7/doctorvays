import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';
import { services } from '@/lib/services';

export default function ServicesGrid() {
  const { lang } = useLang();
  const t = translations[lang];

  return (
    <section id="services" className="py-20 md:py-32 px-6 md:px-12 bg-slate-950/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16 text-white">
          <p className="text-[11px] tracking-luxe uppercase text-navy mb-5">{t.services.label}</p>
          <h2 className="font-heading text-3xl md:text-5xl leading-[1.1] text-navy mb-4 text-balance">{t.services.title}</h2>
          <p className="text-obsidian/60 max-w-xl mx-auto">{t.services.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <Link to={`/service/${service.id}`} key={service.id} className="group block glass-card overflow-hidden transition-all duration-500">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={service.image} alt={service.name[lang]} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6 lg:p-8">
                <p className="text-[10px] tracking-luxe uppercase text-gold/80 mb-2">{t.services.from} {service.price[lang]}</p>
                <h3 className="font-heading text-xl lg:text-2xl text-white mb-3">{service.name[lang]}</h3>
                <p className="text-sm text-white/70 line-clamp-2 mb-4 leading-relaxed">{service.tagline[lang]}</p>
                <span className="inline-flex items-center gap-2 text-[10px] tracking-wide-luxe uppercase text-gold transition-colors">
                  {t.services.learnMore}
                  <span className="inline-block w-4 h-px bg-current transition-all duration-500 group-hover:w-8" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
