import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { useConsultation } from '@/lib/ConsultationContext';
import { translations } from '@/lib/translations';

export default function Hero() {
  const { lang } = useLang();
  const { openConsultation } = useConsultation();
  const t = translations[lang];

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#1F1D1B]">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.05, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src="https://media.base44.com/images/public/6a46aa1730456f972c58e1f6/2e8a78f45_generated_image.png"
          alt="Doctor Vays Clinic"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(217,181,109,0.12),transparent_30%),linear-gradient(90deg,rgba(0,0,0,0.46)_0%,rgba(0,0,0,0.18)_45%,rgba(0,0,0,0.82)_100%)]" />
      </motion.div>

      <div className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-end px-6 py-24 sm:px-8 md:px-10 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[620px] rounded-[32px] border border-[rgba(255,255,255,0.22)] bg-[rgba(255,255,255,0.10)] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-[18px] sm:p-10 lg:p-14"
          >
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.32em] text-[rgba(255,255,255,0.72)]">
              {t.hero.bannerLabel}
            </p>
            <h1 className="font-playfair text-[42px] leading-[0.95] text-[#D9B56D] sm:text-[56px] lg:text-[72px]">
              <span className="block">Премиальный</span>
              <span className="block">уход для</span>
              <span className="block">вашего здоровья</span>
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button onClick={() => openConsultation()} className="glass-button">
                {t.hero.cta}
              </button>
              <div className="hidden rounded-full border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.10)] px-5 py-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[rgba(255,255,255,0.76)] backdrop-blur-[16px] md:inline-flex">
                Premium care
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.25 }}
        className="absolute bottom-8 right-8 z-10 flex items-center gap-3 md:bottom-10 md:right-10"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[rgba(255,255,255,0.72)]">
          {t.hero.scroll}
        </span>
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,255,255,0.25)] bg-[rgba(255,255,255,0.10)] shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur-[12px] animate-float">
          <ArrowRight className="h-4 w-4 rotate-90 text-[#E8CF93]" />
        </div>
      </motion.div>
    </section>
  );
}
