'use client';

import { useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Car, Instagram, Send, Twitter, Youtube } from 'lucide-react';
import { cars } from '@/data/cars';
import { Toast } from './Toast';

export function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');
  const locale = useLocale() as 'en' | 'ar';
  const [email, setEmail] = useState('');
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    setToast({ msg: valid ? t('newsletterSuccess') : t('newsletterError'), ok: valid });
    if (valid) setEmail('');
  };

  return (
    <footer className="border-t border-neutral-200 pb-8 pt-16 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600">
                <Car className="text-white" size={20} />
              </span>
              <span className="text-xl font-extrabold">
                Auto<span className="text-brand-500">Elite</span>
              </span>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">{t('about')}</p>
            <div className="flex gap-3">
              {[Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-neutral-500 transition-colors hover:border-brand-400/40 hover:text-brand-500 dark:border-white/10 dark:text-neutral-400"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-bold">{t('quickLinks')}</h3>
            <ul className="space-y-3 text-sm">
              {(['cars', 'features', 'stats', 'contact'] as const).map((key) => (
                <li key={key}>
                  <a
                    href={`#${key === 'stats' ? 'about' : key}`}
                    className="text-neutral-500 transition-colors hover:text-brand-500 dark:text-neutral-400"
                  >
                    {nav(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 font-bold">{t('popularCars')}</h3>
            <ul className="space-y-3 text-sm">
              {cars.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <a href="#cars" className="text-neutral-500 transition-colors hover:text-brand-500 dark:text-neutral-400">
                    {c.name[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 font-bold">{t('newsletter')}</h3>
            <p className="mb-4 text-sm text-neutral-500 dark:text-neutral-400">{t('newsletterDesc')}</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder={t('emailPlaceholder')}
                aria-label={t('emailPlaceholder')}
                className="flex-1 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm outline-none focus:border-brand-400 dark:border-white/10 dark:bg-white/5"
              />
              <button
                type="submit"
                aria-label={t('newsletter')}
                className="flex flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 px-4 text-white"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="mb-8 h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent dark:via-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-neutral-400 sm:flex-row">
          <p>{t('rights')}</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-brand-500">
              {t('privacy')}
            </a>
            <a href="#" className="transition-colors hover:text-brand-500">
              {t('terms')}
            </a>
          </div>
        </div>
      </div>

      {toast && <Toast message={toast.msg} ok={toast.ok} onDone={() => setToast(null)} />}
    </footer>
  );
}
