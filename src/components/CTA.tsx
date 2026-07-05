import Image from 'next/image';
import { Phone } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Reveal } from './Reveal';

export async function CTA() {
  const t = await getTranslations('cta');

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0">
        <Image
          src="https://picsum.photos/seed/car-cta-bg/1600/600.jpg"
          alt=""
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white dark:from-neutral-950 dark:via-neutral-950/90 dark:to-neutral-950" />
      </div>

      <Reveal className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="mb-6 text-3xl font-black sm:text-4xl lg:text-5xl">{t('title')}</h2>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-neutral-600 dark:text-neutral-300">{t('subtitle')}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`https://wa.me/+201111166832?text=${encodeURIComponent(t('whatsappMessage'))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-500/25"
          >
            {t('whatsapp')}
          </a>
          <a
            href="tel:+966500000000"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-8 py-4 text-base font-bold dark:border-white/15"
          >
            <Phone size={18} />
            {t('call')}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
