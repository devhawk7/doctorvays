import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';
import { services } from '@/lib/services';

export default function ServicesGrid() {
  const { lang } = useLang();
  const t = translations[lang];

  return (
    <section id="services" className="py-24 md:py-40 px-6 md:px-12 bg-[var(--bg-primary)]">
      <div className="container-luxury">
        <div className="text-center mb-20">
          <p className="text-caption mb-6 text-[var(--accent-gold)]">{t.services.label}</p>
          <h2 className="heading-2 mb-6 text-[var(--text-primary)] text-balance">{t.services.title}</h2>
          <p className="text-body max-w-2xl mx-auto text-[var(--text-secondary)]">{t.services.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link to={`/service/${service.id}`} key={service.id} className="group block card-premium overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-[var(--accent-light)]">
                <img src={service.image} alt={service.name[lang]} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-8">
                <p className="text-caption mb-3 text-[var(--accent-gold)]">{t.services.from} {service.price[lang]}</p>
                <h3 className="heading-3 font-normal text-lg text-[var(--text-primary)] mb-4 tracking-normal">{service.name[lang]}</h3>
                <p className="text-sm text-[var(--text-secondary)] line-clamp-2 mb-6 leading-relaxed">{service.tagline[lang]}</p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)] transition-colors group-hover:text-[var(--accent-navy)]">
                  {t.services.learnMore}
                  <span className="inline-block w-3 h-px bg-current transition-all duration-500 group-hover:w-5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
