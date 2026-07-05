'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { Languages } from 'lucide-react';

export function LanguageToggle({ className = '' }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations('language');
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale = locale === 'ar' ? 'en' : 'ar';

  return (
    <button
      type="button"
      aria-label={t('toggle')}
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      className={`flex h-10 items-center gap-2 rounded-xl border border-neutral-200 bg-white/70 px-3 text-sm font-bold text-neutral-600 transition-colors hover:border-brand-400 hover:text-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300 dark:hover:text-brand-400 ${className}`}
    >
      <Languages size={16} />
      {t(nextLocale as 'en' | 'ar')}
    </button>
  );
}
