import Image from 'next/image';
import { Star } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Reveal } from './Reveal';

const testimonials = [
  { key: 'review1', name: { en: 'Mohammed Al-Otaibi', ar: 'محمد العتيبي' }, car: { en: 'Toyota Camry 2024', ar: 'تويوتا كامري 2024' }, rating: 5, seed: 'person1' },
  { key: 'review2', name: { en: 'Sara Al-Qahtani', ar: 'سارة القحطاني' }, car: { en: 'Hyundai Tucson 2024', ar: 'هيونداي توسان 2024' }, rating: 5, seed: 'person2' },
  { key: 'review3', name: { en: 'Khalid Al-Shammari', ar: 'خالد الشمري' }, car: { en: 'Nissan Patrol 2023', ar: 'نيسان باترول 2023' }, rating: 4, seed: 'person3' },
] as const;

export async function Testimonials({ locale }: { locale: 'en' | 'ar' }) {
  const t = await getTranslations('testimonials');

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-16 text-center">
          <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-brand-500">
            {t('eyebrow')}
          </span>
          <h2 className="mb-4 text-3xl font-black sm:text-4xl lg:text-5xl">{t('title')}</h2>
          <div className="section-divider mx-auto" />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal
              key={item.key}
              delay={(i + 1) as 1 | 2 | 3}
              className="rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-brand-400/30 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={14}
                    className={idx < item.rating ? 'fill-brand-400 text-brand-400' : 'text-neutral-300 dark:text-neutral-700'}
                  />
                ))}
              </div>
              <p className="mb-6 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                &ldquo;{t(item.key)}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <Image
                  src={`https://picsum.photos/seed/${item.seed}/80/80.jpg`}
                  alt={item.name[locale]}
                  width={44}
                  height={44}
                  className="rounded-full object-cover"
                />
                <div>
                  <div className="text-sm font-bold">{item.name[locale]}</div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {t('bought')} {item.car[locale]}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
