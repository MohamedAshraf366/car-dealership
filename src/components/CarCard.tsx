'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, Box, Fuel, Gauge, Settings2 } from 'lucide-react';
import type { Car } from '@/data/cars';

interface CarCardProps {
  car: Car;
  onView3D: (car: Car) => void;
}

const badgeStyles: Record<'new' | 'used' | 'featured', string> = {
  new: 'bg-green-500/15 text-green-600 border-green-500/25 dark:text-green-400',
  used: 'bg-brand-500/15 text-brand-600 border-brand-500/25 dark:text-brand-400',
  featured: 'bg-red-500/15 text-red-600 border-red-500/25 dark:text-red-400',
};

export function CarCard({ car, onView3D }: CarCardProps) {
  const locale = useLocale() as 'en' | 'ar';
  const t = useTranslations('cars');
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  const badgeKey = car.category === 'new' ? 'new' : car.type === 'suv' && car.category === 'used' ? 'featured' : 'used';

  const whatsappHref = `https://wa.me/+201111166832?text=${encodeURIComponent(
    `${locale === 'ar' ? 'أرغب في الاستفسار عن' : 'I would like to ask about'} ${car.name[locale]}`
  )}`;

  return (
    <article className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-brand-400/40 hover:shadow-2xl hover:shadow-brand-500/10 dark:border-white/10 dark:bg-white/[0.03]">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={car.image}
          alt={car.name[locale]}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white dark:from-neutral-950" />
        <span
          className={`absolute top-3 start-3 rounded-full border px-3 py-1 text-xs font-bold ${badgeStyles[badgeKey]}`}
        >
          {t(`badges.${badgeKey}`)}
        </span>
        {car.oldPrice && (
          <span className="absolute top-3 end-3 rounded-lg bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
            {t('discount')}
          </span>
        )}
        <button
          type="button"
          onClick={() => onView3D(car)}
          className="absolute bottom-3 start-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-brand-500"
        >
          <Box size={13} />
          {t('viewIn3d')}
        </button>
      </div>

      <div className="p-5">
        <div className="mb-1 text-xs font-medium text-neutral-400">
          {car.brand[locale]} &middot; {car.year}
        </div>
        <h3 className="mb-3 text-lg font-bold">{car.name[locale]}</h3>

        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="flex items-center gap-1">
            <Gauge size={13} /> {car.mileageKm.toLocaleString(locale === 'ar' ? 'ar-SA' : 'en-US')} km
          </span>
          <span className="flex items-center gap-1">
            <Fuel size={13} /> {car.fuel[locale]}
          </span>
          <span className="flex items-center gap-1">
            <Settings2 size={13} /> {car.transmission[locale]}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-neutral-100 pt-4 dark:border-white/10">
          <div>
            <span className="text-xl font-black text-brand-500">
              {car.price.toLocaleString(locale === 'ar' ? 'ar-SA' : 'en-US')}
            </span>
            <span className="ms-1 text-sm text-neutral-400">{t('currency')}</span>
            {car.oldPrice && (
              <div className="text-xs text-neutral-400 line-through">
                {car.oldPrice.toLocaleString(locale === 'ar' ? 'ar-SA' : 'en-US')} {t('currency')}
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('inquireWhatsapp')}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-green-600/25 bg-green-600/15 text-green-600 transition-colors hover:bg-green-600/25 dark:text-green-400"
            >
              <svg viewBox="0 0 24 24" width={15} height={15} fill="currentColor">
                <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.47 1.33 4.98L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm5.8 14.13c-.24.68-1.4 1.3-1.93 1.35-.5.05-1.03.24-3.44-.74-2.9-1.18-4.76-4.1-4.9-4.29-.15-.2-1.17-1.56-1.17-2.98 0-1.42.74-2.11 1-2.4.26-.29.58-.36.77-.36.19 0 .38 0 .55.01.18.01.42-.07.65.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.29.76 1.26 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.13.63-.08.17-.2.72-.84.91-1.13.19-.29.38-.24.63-.14.26.1 1.65.78 1.93.92.29.15.48.22.55.34.07.13.07.75-.17 1.43Z" />
              </svg>
            </a>
            <a
              href="#contact"
              aria-label={t('details')}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-500/25 bg-brand-500/15 text-brand-500 transition-colors hover:bg-brand-500/25"
            >
              <Arrow size={15} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
