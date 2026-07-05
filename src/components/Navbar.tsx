'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Car, Menu, Phone, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';

const navKeys = ['cars', 'features', 'stats', 'contact'] as const;

export function Navbar() {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <div className="sticky top-0 z-40 bg-gradient-to-l from-brand-700 via-brand-500 to-brand-700 bg-[length:200%_100%] py-2 text-center text-xs font-bold tracking-wide text-white animate-shimmerBar">
        🔥 15% off all new cars this month
      </div>

      <nav
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-neutral-200/70 bg-white/80 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-black/60'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#hero" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600">
              <Car className="text-white" size={20} />
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              Auto<span className="text-brand-500">Elite</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navKeys.map((key) => (
              <a
                key={key}
                href={`#${key === 'stats' ? 'about' : key}`}
                className="text-sm font-medium text-neutral-600 transition-colors hover:text-brand-500 dark:text-neutral-300"
              >
                {t(key)}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="tel:++201111166832"
              className="flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-brand-500 dark:text-neutral-300"
            >
              <Phone size={14} />
              <span dir="ltr">+201111166832</span>
            </a>
            <ThemeToggle />
            <LanguageToggle />
            <a
              href="#contact"
              className="rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-500/20 transition-transform hover:-translate-y-0.5"
            >
              {t('bookAppointment')}
            </a>
          </div>

          <button
            type="button"
            className="p-2 text-2xl md:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[1000] flex flex-col items-center justify-center gap-6 bg-white/95 backdrop-blur-xl transition-opacity duration-300 dark:bg-black/95 ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => setOpen(false)}
          className="absolute top-6 end-6 p-2 text-2xl"
        >
          <X />
        </button>
        {navKeys.map((key) => (
          <a
            key={key}
            href={`#${key === 'stats' ? 'about' : key}`}
            onClick={() => setOpen(false)}
            className="text-2xl font-bold"
          >
            {t(key)}
          </a>
        ))}
        <div className="mt-4 flex items-center gap-3">
          <ThemeToggle />
          <LanguageToggle />
        </div>
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 px-6 py-3 text-base font-bold text-white"
        >
          {t('bookAppointment')}
        </a>
      </div>
    </>
  );
}
