import React, { useEffect, useState } from 'react';
import { useLang } from '@/lib/LanguageContext';
import { useConsultation } from '@/lib/ConsultationContext';
import { translations } from '@/lib/translations';
import { services } from '@/lib/services';

export default function ConsultationModal() {
  const { lang } = useLang();
  const { isOpen, presetService, closeConsultation } = useConsultation();
  const t = translations[lang];

  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (isOpen) {
      setForm({ name: '', phone: '', service: presetService || '', message: '' });
      setStatus('idle');
    }
  }, [isOpen, presetService]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const serviceName = form.service
        ? (services.find(s => s.id === form.service)?.name[lang] || form.service)
        : t.consult.anyService;
      console.log('Consultation request', { ...form, service: serviceName });
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center animate-fade-in">
      <div className="absolute inset-0 bg-obsidian/60 backdrop-blur-sm" onClick={status === 'sending' ? undefined : closeConsultation} />

      <div className="relative bg-alabaster w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto animate-scale-in">
        {status === 'success' ? (
          <div className="p-10 md:p-14 text-center">
            <div className="w-16 h-16 mx-auto mb-8 rounded-full border border-gold flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C5A37E" strokeWidth="1.5">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h3 className="font-heading text-3xl md:text-4xl text-obsidian mb-4">{t.consult.successTitle}</h3>
            <p className="text-obsidian/60 font-light leading-relaxed mb-10">{t.consult.successText}</p>
            <button
              onClick={closeConsultation}
              className="button-glass"
            >
              {t.consult.close}
            </button>
          </div>
        ) : (
          <div className="p-8 md:p-12">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-[10px] tracking-luxe uppercase text-gold mb-3">{t.nav.consult}</p>
                <h3 className="font-heading text-3xl md:text-4xl text-obsidian">{t.consult.title}</h3>
              </div>
              <button onClick={closeConsultation} className="text-obsidian/40 hover:text-obsidian transition-colors" aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <p className="text-sm text-obsidian/60 font-light mb-8 leading-relaxed">{t.consult.subtitle}</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[10px] tracking-wide-luxe uppercase text-obsidian/50 mb-2">{t.consult.name}</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder={t.consult.namePlaceholder}
                  className="w-full bg-transparent border-b border-border py-3 text-obsidian placeholder:text-obsidian/30 focus:border-gold focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-wide-luxe uppercase text-obsidian/50 mb-2">{t.consult.phone}</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange('phone')}
                  placeholder={t.consult.phonePlaceholder}
                  className="w-full bg-transparent border-b border-border py-3 text-obsidian placeholder:text-obsidian/30 focus:border-gold focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-wide-luxe uppercase text-obsidian/50 mb-2">{t.consult.service}</label>
                <select
                  value={form.service}
                  onChange={handleChange('service')}
                  className="w-full bg-transparent border-b border-border py-3 text-obsidian focus:border-gold focus:outline-none transition-colors"
                >
                  <option value="">{t.consult.selectService}</option>
                  {services.map(s => (
                    <option key={s.id} value={s.id}>{s.name[lang]}</option>
                  ))}
                  <option value="general">{t.consult.anyService}</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] tracking-wide-luxe uppercase text-obsidian/50 mb-2">{t.consult.message}</label>
                <textarea
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder={t.consult.messagePlaceholder}
                  rows={3}
                  className="w-full bg-transparent border-b border-border py-3 text-obsidian placeholder:text-obsidian/30 focus:border-gold focus:outline-none transition-colors resize-none"
                />
              </div>

              {status === 'error' && (
                <p className="text-sm text-destructive">{lang === 'ru' ? 'Ошибка отправки. Попробуйте ещё раз.' : 'Yuborishda xato. Qayta urinib ko‘ring.'}</p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group w-full inline-flex items-center justify-center gap-3 bg-obsidian text-alabaster px-8 py-4 text-xs tracking-wide-luxe uppercase hover:bg-gold hover:text-obsidian transition-all duration-500 disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    <span className="w-4 h-4 border-2 border-alabaster/30 border-t-alabaster rounded-full animate-spin" />
                    {t.consult.sending}
                  </>
                ) : (
                  <>
                    {t.consult.send}
                    <span className="inline-block w-6 h-px bg-current transition-all duration-500 group-hover:w-10" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
