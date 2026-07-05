'use client';

import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, CalendarCheck, RotateCcw, ShieldCheck, Star } from 'lucide-react';
import { useLocale } from 'next-intl';

const CarViewer3D = dynamic(() => import('./three/CarViewer3D').then((m) => m.CarViewer3D), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-brand-400 border-t-transparent" />
    </div>
  ),
});

export function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <header id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-8">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-500/10 via-transparent to-transparent dark:from-brand-500/[0.08]" />
      <div className="grid-pattern" />
      <div className="glow-orb -top-10 end-10 h-72 w-72 bg-brand-400/30" />
      <div className="glow-orb bottom-0 start-10 h-96 w-96 bg-brand-700/10" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="order-2 lg:order-1">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-2 text-sm font-bold text-brand-500">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
            {t('eyebrow')}
          </span>

          <h1 className="mb-6 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            <div>{t('titleLine1')}</div>
            <div className="text-brand-500">{t('titleLine2')}</div>
            <div>{t('titleLine3')}</div>
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-xl">
            {t('description')}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#cars"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-transform hover:-translate-y-0.5"
            >
              {t('browseCars')}
              <Arrow size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-8 py-3.5 text-sm font-bold transition-colors hover:border-brand-400 hover:bg-brand-500/5 dark:border-white/15"
            >
              <CalendarCheck size={16} />
              {t('bookTestDrive')}
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8">
            <div>
              <div className="text-2xl font-black">+500</div>
              <div className="text-sm text-neutral-500 dark:text-neutral-400">{t('statCars')}</div>
            </div>
            <div className="w-px bg-neutral-200 dark:bg-white/10" />
            <div>
              <div className="text-2xl font-black">+15</div>
              <div className="text-sm text-neutral-500 dark:text-neutral-400">{t('statBrands')}</div>
            </div>
            <div className="w-px bg-neutral-200 dark:bg-white/10" />
            <div>
              <div className="text-2xl font-black">24/7</div>
              <div className="text-sm text-neutral-500 dark:text-neutral-400">{t('statSupport')}</div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative overflow-hidden rounded-3xl border border-neutral-200/70 bg-gradient-to-b from-neutral-100 to-neutral-50 shadow-2xl dark:border-white/10 dark:from-white/[0.04] dark:to-transparent">
            <CarViewer3D color="#ff9533" idleSpin className="h-[380px] w-full sm:h-[440px]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                <RotateCcw size={12} />
                {t('dragToRotate')}
              </span>
            </div>
          </div>

          {/* Floating info cards */}
          <div className="relative">
            <div className="absolute -top-14 start-4 flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white/95 p-3 shadow-xl dark:border-white/10 dark:bg-neutral-900/95 sm:start-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/15 text-green-500">
                <ShieldCheck size={20} />
              </span>
              <div>
                <div className="text-sm font-bold">{t('warranty')}</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">{t('warrantyLength')}</div>
              </div>
            </div>
            <div className="absolute -top-28 end-4 flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white/95 p-3 shadow-xl dark:border-white/10 dark:bg-neutral-900/95 sm:end-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-500">
                <Star size={20} />
              </span>
              <div>
                <div className="text-sm font-bold">{t('rating')}</div>
                <div className="text-xs font-bold text-brand-500">4.9 / 5</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
