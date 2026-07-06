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
    <section id="about" className="py-20 md:py-32 px-6 md:px-12 bg-slate-950/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16 text-white">
          <div className="relative">
            <div className="aspect-video overflow-hidden bg-navy/5">
              <img
                src="https://media.base44.com/images/public/6a46aa1730456f972c58e1f6/9f1870301_generated_image.png"
                alt={t.about.videoTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-navy/80 flex items-center justify-center cursor-pointer hover:bg-navy transition-all duration-300 group">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" className="ml-1">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
            <p className="text-center text-sm text-obsidian/60 mt-4 font-heading text-lg">{t.about.videoTitle}</p>
          </div>

          <div>
            <p className="text-[11px] tracking-luxe uppercase text-navy mb-5">{t.about.label}</p>
            <h2 className="font-heading text-3xl md:text-5xl leading-[1.1] text-navy mb-6 text-balance">
              {t.about.title}
            </h2>
            <div className="space-y-4 text-obsidian/70 leading-relaxed mb-8">
              <p>{t.about.text1}</p>
              <p>{t.about.text2}</p>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {bullets.map((b, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-greige mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-navy">{b.title}</p>
                    <p className="text-xs text-obsidian/60 mt-1">{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-border">
          {stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <p className="font-heading text-3xl md:text-5xl text-navy">{stat.value}</p>
              <p className="text-[10px] tracking-wide-luxe uppercase text-obsidian/50 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
