'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cars, type Car } from '@/data/cars';
import { CarCard } from './CarCard';
import { Reveal } from './Reveal';

const Car360Modal = dynamic(() => import('./three/Car360Modal').then((m) => m.Car360Modal), { ssr: false });

type Filter = 'all' | 'new' | 'used' | 'suv' | 'sedan';

export function CarsSection() {
  const t = useTranslations('cars');
  const locale = useLocale();
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight;
  const [filter, setFilter] = useState<Filter>('all');
  const [activeCar, setActiveCar] = useState<Car | null>(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return cars;
    return cars.filter((c) => c.category === filter || c.type === filter);
  }, [filter]);

  const filters: Filter[] = ['all', 'new', 'used', 'suv', 'sedan'];

  return (
    <section id="cars" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 text-center">
          <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-brand-500">
            {t('eyebrow')}
          </span>
          <h2 className="mb-4 text-3xl font-black sm:text-4xl lg:text-5xl">{t('title')}</h2>
          <div className="section-divider mx-auto" />
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600 dark:text-neutral-300">{t('subtitle')}</p>
        </Reveal>

        <Reveal delay={1} className="mb-12 flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-xl border px-6 py-2.5 text-sm font-semibold transition-all ${
                filter === f
                  ? 'border-brand-400 bg-brand-500/10 text-brand-500'
                  : 'border-neutral-200 text-neutral-500 hover:border-brand-300 hover:text-brand-500 dark:border-white/10 dark:text-neutral-400'
              }`}
            >
              {t(`filters.${f}`)}
            </button>
          ))}
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((car, i) => (
            <Reveal key={car.id} delay={(Math.min(i + 1, 4) as 1 | 2 | 3 | 4)}>
              <CarCard car={car} onView3D={setActiveCar} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-8 py-3.5 text-sm font-bold transition-colors hover:border-brand-400 hover:bg-brand-500/5 dark:border-white/15"
          >
            {t('viewAll')}
            <Arrow size={16} />
          </a>
        </Reveal>
      </div>

      {activeCar && <Car360Modal car={activeCar} onClose={() => setActiveCar(null)} />}
    </section>
  );
}
