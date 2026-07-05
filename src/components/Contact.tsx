'use client';

import { useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Clock, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { cars } from '@/data/cars';
import { Reveal } from './Reveal';
import { Toast } from './Toast';

type ServiceType = 'buy' | 'finance' | 'trade' | 'testDrive';

export function Contact() {
  const t = useTranslations('contact');
  const locale = useLocale() as 'en' | 'ar';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceType>('buy');
  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  const serviceOptions: ServiceType[] = ['buy', 'finance', 'trade', 'testDrive'];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validName = name.trim().length >= 2;
    const validPhone = /^05\d{8}$/.test(phone.trim());
    setNameError(!validName);
    setPhoneError(!validPhone);

    if (!validName || !validPhone) {
      setToast({ msg: t('form.error'), ok: false });
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setToast({ msg: t('form.success'), ok: true });
      setName('');
      setPhone('');
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-neutral-50 to-transparent dark:via-white/[0.02]" />
      <div className="glow-orb start-1/4 top-0 h-80 w-80 bg-brand-500/10" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-brand-500">
            {t('eyebrow')}
          </span>
          <h2 className="mb-4 text-3xl font-black sm:text-4xl">{t('title')}</h2>
          <div className="section-divider" />
          <p className="mb-10 mt-6 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">{t('subtitle')}</p>

          <div className="space-y-6">
            <InfoRow icon={MapPin} title={t('address')} value={t('addressValue')} />
            <InfoRow icon={Phone} title={t('phone')} value="+201111166832" ltr href="tel:++201111166832" />
            <InfoRow icon={Mail} title={t('email')} value="info@autoelite.sa" href="mailto:info@autoelite.sa" />
            <InfoRow icon={Clock} title={t('hours')} value={t('hoursValue')} />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="https://wa.me/+201111166832"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-green-700"
            >
              {t('whatsapp')}
            </a>
            <a
              href="tel:++201111166832"
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-5 py-3 text-sm font-bold transition-colors hover:border-brand-400 dark:border-white/15"
            >
              <Phone size={15} />
              {t('callNow')}
            </a>
          </div>
        </Reveal>

        <Reveal delay={2}>
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03] sm:p-8"
          >
            <div>
              <h3 className="text-xl font-bold">{t('form.title')}</h3>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{t('form.subtitle')}</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={t('form.name')}>
                <input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (e.target.value.trim().length >= 2) setNameError(false);
                  }}
                  type="text"
                  placeholder={t('form.namePlaceholder')}
                  className={inputClass(nameError)}
                />
                {nameError && <ErrorText>{t('form.nameError')}</ErrorText>}
              </Field>
              <Field label={t('form.phone')}>
                <input
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (/^05\d{8}$/.test(e.target.value.trim())) setPhoneError(false);
                  }}
                  type="tel"
                  dir="ltr"
                  placeholder="05XXXXXXXX"
                  className={inputClass(phoneError)}
                />
                {phoneError && <ErrorText>{t('form.phoneError')}</ErrorText>}
              </Field>
            </div>

            <Field label={t('form.carInterest')}>
              <select defaultValue="" className={inputClass(false)}>
                <option value="" disabled>
                  {t('form.chooseCar')}
                </option>
                {cars.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name[locale]}
                  </option>
                ))}
                <option value="other">{t('form.otherCar')}</option>
              </select>
            </Field>

            <Field label={t('form.serviceType')}>
              <div className="grid grid-cols-2 gap-3">
                {serviceOptions.map((opt) => (
                  <label
                    key={opt}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm transition-colors ${
                      service === opt
                        ? 'border-brand-400 bg-brand-500/5'
                        : 'border-neutral-200 hover:border-brand-300/50 dark:border-white/10'
                    }`}
                  >
                    <input
                      type="radio"
                      name="serviceType"
                      className="accent-brand-500"
                      checked={service === opt}
                      onChange={() => setService(opt)}
                    />
                    {t(`form.${opt}`)}
                  </label>
                ))}
              </div>
            </Field>

            <Field label={t('form.message')}>
              <textarea rows={4} placeholder={t('form.messagePlaceholder')} className={`${inputClass(false)} resize-none`} />
            </Field>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 py-4 text-base font-bold text-white shadow-lg shadow-brand-500/25 transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  {t('form.sending')}
                </>
              ) : (
                <>
                  {t('form.submit')}
                  <Send size={16} />
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>

      {toast && <Toast message={toast.msg} ok={toast.ok} onDone={() => setToast(null)} />}
    </section>
  );
}

function InfoRow({
  icon: Icon,
  title,
  value,
  href,
  ltr,
}: {
  icon: typeof MapPin;
  title: string;
  value: string;
  href?: string;
  ltr?: boolean;
}) {
  const content = (
    <div>
      <div className="text-sm font-bold">{title}</div>
      <div className="text-sm text-neutral-500 dark:text-neutral-400" dir={ltr ? 'ltr' : undefined}>
        {value}
      </div>
    </div>
  );
  return (
    <div className="flex items-center gap-4">
      <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-500">
        <Icon size={18} />
      </span>
      {href ? (
        <a href={href} className="transition-colors hover:text-brand-500">
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-neutral-600 dark:text-neutral-300">{label}</label>
      {children}
    </div>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return <span className="mt-1 block text-xs text-red-500">{children}</span>;
}

function inputClass(error: boolean) {
  return `w-full rounded-xl border bg-neutral-50 px-4 py-3.5 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-brand-400 focus:bg-brand-500/[0.03] focus:ring-2 focus:ring-brand-500/10 dark:bg-white/5 dark:text-white ${
    error ? 'border-red-400' : 'border-neutral-200 dark:border-white/10'
  }`;
}
