import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { useConsultation } from '@/lib/ConsultationContext';
import { translations } from '@/lib/translations';
import { services } from '@/lib/services';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ServiceDetail() {
  const { id } = useParams();
  const { lang } = useLang();
  const { openConsultation } = useConsultation();
  const t = translations[lang];

  const service = services.find(s => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return (
      <div className="min-h-screen bg-alabaster flex items-center justify-center">
        <div className="text-center">
          <p className="font-heading text-4xl text-navy mb-4">404</p>
          <Link to="/" className="text-xs tracking-wide-luxe uppercase text-navy hover:text-navy/70 transition-colors">
            {t.serviceDetail.back}
          </Link>
        </div>
      </div>
    );
  }

  const sections = [
    { label: t.serviceDetail.science, title: t.serviceDetail.scienceLabel, content: service.science[lang] },
    { label: t.serviceDetail.ritual, title: t.serviceDetail.ritualLabel, content: service.ritual[lang] },
    { label: t.serviceDetail.outcome, title: t.serviceDetail.outcomeLabel, content: service.outcome[lang] },
  ];

  const meta = [
    { label: t.serviceDetail.price, value: `${t.services.from} ${service.price[lang]}` },
    { label: t.serviceDetail.duration, value: service.duration[lang] },
    { label: t.serviceDetail.recovery, value: service.recovery[lang] },
  ];

  return (
    <div className="min-h-screen bg-alabaster">
      <Navbar />

      <section className="pt-32 md:pt-40 pb-16 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-[10px] tracking-wide-luxe uppercase text-obsidian/50 hover:text-navy transition-colors mb-10">
            <span className="inline-block w-4 h-px bg-current" />
            {t.serviceDetail.back}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20">
            <div>
              <p className="text-[11px] tracking-luxe uppercase text-navy mb-5">{service.tagline[lang]}</p>
              <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-navy mb-8 text-balance">
                {service.name[lang]}
              </h1>
              <p className="text-lg text-obsidian/60 font-light leading-relaxed max-w-lg">
                {service.taglineShort[lang]}
              </p>
            </div>
            <div className="aspect-[4/5] overflow-hidden">
              <img src={service.image} alt={service.name[lang]} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-12 bg-greige/20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {sections.map((section, i) => (
              <div key={i} className={i === 2 ? 'lg:col-span-2' : ''}>
                <p className="text-[10px] tracking-luxe uppercase text-navy mb-3">{section.label}</p>
                <h2 className="font-heading text-3xl md:text-5xl text-navy mb-6 text-balance">{section.title}</h2>
                <p className="text-obsidian/70 font-light leading-relaxed text-lg">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 border-t border-border pt-12">
            {meta.map((item, i) => (
              <div key={i}>
                <p className="text-[10px] tracking-wide-luxe uppercase text-obsidian/50 mb-3">{item.label}</p>
                <p className="font-heading text-3xl md:text-4xl text-navy">{item.value}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => openConsultation(service.id)}
            className="group button-glass"
          >
            {t.serviceDetail.consult}
            <span className="inline-block w-6 h-px bg-current transition-all duration-500 group-hover:w-10" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
