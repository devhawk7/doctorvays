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
    <section className="relative isolate min-h-screen overflow-hidden bg-[var(--bg-primary)] pt-24">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src="https://media.base44.com/images/public/6a46aa1730456f972c58e1f6/2e8a78f45_generated_image.png"
          alt="Doctor Vays Clinic"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(245,243,240,0.92)_0%,rgba(245,243,240,0.85)_50%,rgba(245,243,240,0.78)_100%)]" />
      </motion.div>

      <div className="relative z-10 flex min-h-screen items-center justify-start">
        <div className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-[var(--accent-gold)]">
              {t.hero.bannerLabel}
            </p>
            <h1 className="heading-1 mb-6 text-[var(--text-primary)]">
              Premium Care for Your Health
            </h1>
            <p className="text-body mb-8 max-w-xl text-[var(--text-secondary)]">
              Experience world-class medical treatment with personalized attention and cutting-edge technology. Your wellness is our priority.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button onClick={() => openConsultation()} className="btn-primary">
                {t.hero.cta}
              </button>
              <button className="btn-secondary">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 transform"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-tertiary)]">
            {t.hero.scroll}
          </span>
          <div className="flex h-8 w-8 items-center justify-center border border-[var(--accent-gold)]">
            <ArrowRight className="h-3 w-3 rotate-90 text-[var(--accent-gold)]" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
