import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function About() {
  const { lang } = useLang();
  const t = translations[lang];

  const bullets = [
    { title: t.about.bullet1Title, text: t.about.bullet1 },
    { title: t.about.bullet2Title, text: t.about.bullet2 },
    { title: t.about.bullet3Title, text: t.about.bullet3 },
    { title: t.about.bullet4Title, text: t.about.bullet4 },
  ];

  const stats = [
    { value: '15', label: t.about.stat1 },
    { value: '12K+', label: t.about.stat2 },
    { value: '10K+', label: t.about.stat3 },
    { value: '6', label: t.about.stat4 },
  ];

  return (
    <section id="about" className="py-24 md:py-40 px-6 md:px-12 bg-[var(--bg-secondary)]">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-20">
          <div className="relative group">
            <div className="aspect-video overflow-hidden bg-[var(--accent-light)] border border-[var(--border-color)]">
              <img
                src="https://media.base44.com/images/public/6a46aa1730456f972c58e1f6/9f1870301_generated_image.png"
                alt={t.about.videoTitle}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-[var(--accent-gold)] flex items-center justify-center cursor-pointer hover:bg-[var(--accent-navy)] transition-all duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" className="ml-1">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
            <p className="text-center text-sm text-[var(--text-secondary)] mt-6 font-serif">{t.about.videoTitle}</p>
          </div>

          <div>
            <p className="text-caption mb-6 text-[var(--accent-gold)]">{t.about.label}</p>
            <h2 className="heading-2 mb-8 text-[var(--text-primary)]">
              {t.about.title}
            </h2>
            <div className="space-y-4 text-body mb-10">
              <p>{t.about.text1}</p>
              <p>{t.about.text2}</p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {bullets.map((b, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-1 h-1 rounded-full bg-[var(--accent-gold)] mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{b.title}</p>
                    <p className="text-xs text-[var(--text-tertiary)] mt-1">{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-[var(--border-color)]">
          {stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <p className="font-serif text-4xl md:text-5xl font-semibold text-[var(--text-primary)]">{stat.value}</p>
              <p className="text-caption mt-3 text-[var(--text-secondary)]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
