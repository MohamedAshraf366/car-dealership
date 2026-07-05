import {
  ArrowLeftRight,
  Gauge as GaugeIcon,
  HandCoins,
  RotateCcw,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Reveal } from './Reveal';

const mainFeatures = [
  { key: 'inspection', icon: ShieldCheck },
  { key: 'financing', icon: HandCoins },
  { key: 'delivery', icon: Truck },
  { key: 'returns', icon: RotateCcw },
] as const;

const extraFeatures = [
  { key: 'insurance', icon: GaugeIcon },
  { key: 'maintenance', icon: Wrench },
  { key: 'tradein', icon: ArrowLeftRight },
] as const;

export async function Features() {
  const t = await getTranslations('features');

  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-neutral-50 to-transparent dark:via-white/[0.02]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-16 text-center">
          <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-brand-500">
            {t('eyebrow')}
          </span>
          <h2 className="mb-4 text-3xl font-black sm:text-4xl lg:text-5xl">{t('title')}</h2>
          <div className="section-divider mx-auto" />
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600 dark:text-neutral-300">{t('subtitle')}</p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {mainFeatures.map(({ key, icon: Icon }, i) => (
            <Reveal key={key} delay={(i + 1) as 1 | 2 | 3 | 4} className="group">
              <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-400/30 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.03]">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-500 transition-transform group-hover:scale-110">
                  <Icon size={26} />
                </div>
                <h3 className="mb-3 text-lg font-bold">{t(`${key}.title`)}</h3>
                <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">{t(`${key}.desc`)}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {extraFeatures.map(({ key, icon: Icon }, i) => (
            <Reveal key={key} delay={(i + 1) as 1 | 2 | 3}>
              <div className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-7 transition-colors hover:border-brand-400/30 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="mb-2 text-base font-bold">{t(`${key}.title`)}</h3>
                  <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">{t(`${key}.desc`)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
