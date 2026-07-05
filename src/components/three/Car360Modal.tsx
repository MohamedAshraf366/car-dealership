'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { X } from 'lucide-react';
import { CarViewer3D } from './CarViewer3D';
import type { Car } from '@/data/cars';
import { useLocale } from 'next-intl';

interface Car360ModalProps {
  car: Car;
  onClose: () => void;
}

export function Car360Modal({ car, onClose }: Car360ModalProps) {
  const t = useTranslations('viewer');
  const locale = useLocale() as 'en' | 'ar';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t('title')}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-neutral-200 bg-surface-light shadow-2xl dark:border-white/10 dark:bg-surface-dark-alt"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 dark:border-white/10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-500">{t('title')}</p>
            <h3 className="text-lg font-extrabold">{car.name[locale]}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('close')}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 dark:bg-white/10 dark:text-neutral-200 dark:hover:bg-white/20"
          >
            <X size={18} />
          </button>
        </div>
        <CarViewer3D
          color={car.color3d}
          className="h-[60vh] max-h-[560px] w-full"
          showControls
          labels={{
            resetView: t('resetView'),
            autoRotate: t('autoRotate'),
            instructions: t('instructions'),
          }}
        />
      </div>
    </div>
  );
}
