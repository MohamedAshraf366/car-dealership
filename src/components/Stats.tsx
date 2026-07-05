'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Reveal } from './Reveal';

const stats = [
  { target: 1250, key: 'sold' },
  { target: 850, key: 'clients' },
  { target: 15, key: 'brands' },
  { target: 8, key: 'years' },
] as const;

function Counter({ target, locale }: { target: number; locale: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          const duration = 2000;
          const startTime = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setValue(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, started]);

  return (
    <div ref={ref} className="stat-number">
      {value.toLocaleString(locale === 'ar' ? 'ar-SA' : 'en-US')}+
    </div>
  );
}

export function Stats() {
  const t = useTranslations('stats');
  const locale = useLocale();

  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-24">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 via-transparent to-brand-500/5" />
      <div className="grid-pattern opacity-60" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map(({ target, key }, i) => (
          <Reveal key={key} delay={(i + 1) as 1 | 2 | 3 | 4} className="text-center">
            <Counter target={target} locale={locale} />
            <div className="mt-2 font-medium text-neutral-600 dark:text-neutral-300">{t(key)}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
