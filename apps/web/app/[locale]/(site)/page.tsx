import { StructuredData } from '@/app/_components/StructuredData';
import { hasLocale, useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { use } from 'react';
import { routing } from '@/i18n/routing';
import { Reveal } from '@/app/_components/Reveal';
import { EditorPreview } from '@/app/_components/EditorPreview';
import { ProductHuntButton } from '@/app/_components/ProductHuntButton';
import { StudioButton } from '@/app/_components/StudioButton';
import { ToolStack } from '@/app/_components/ToolStack';

const FEATURE_ICONS = {
  edit: 'M3 6h10M7 12h14M3 18h12',
  export: 'M12 4v11m0 0-4-4m4 4 4-4M5 20h14',
  private: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `/${l}`]));
  return { alternates: { canonical: `/${locale}`, languages: { ...languages, 'x-default': `/${routing.defaultLocale}` } } };
}

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const meta = useTranslations('meta');
  const t = useTranslations('home');

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-3 pb-3">
      <StructuredData locale={locale} description={meta('description')} />

      <section className="relative -mt-16 flex min-h-[calc(100svh-0.75rem)] flex-col items-center justify-center gap-8 rounded-b-xl px-4 py-24 text-center sm:px-8">
        <span aria-hidden className="fade-stroke" />
        <ToolStack />
        <Reveal className="flex flex-col items-center gap-4">
          <h1 className="headline text-fg max-w-3xl text-5xl leading-[1.15] font-semibold text-balance sm:text-6xl">{t('headline')}</h1>
          <p className="text-fg/55 max-w-xl text-base leading-relaxed font-normal text-balance sm:text-lg">{t('sub')}</p>
        </Reveal>
        <Reveal delay={0.16} className="flex flex-wrap items-center justify-center gap-3">
          <StudioButton label={t('openStudio')} />
          <ProductHuntButton label={t('support')} />
        </Reveal>
      </section>

      <div className="section-screen flex flex-col overflow-clip rounded-xl border border-[var(--card-line)] px-4 py-12 sm:px-8">
        <EditorPreview title={t('preview')} />
      </div>

      <section className="grid gap-3 sm:grid-cols-3">
        {(['edit', 'export', 'private'] as const).map((key) => (
          <div key={key} className="relative flex flex-col items-start gap-2 rounded-xl px-4 py-16 sm:px-8">
            <span aria-hidden className="fade-stroke" />
            <span className="bg-panel text-fg mb-3 inline-flex size-12 items-center justify-center rounded-lg">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d={FEATURE_ICONS[key]} />
              </svg>
            </span>
            <h2 className="text-fg text-base font-semibold">{t(`${key}Title`)}</h2>
            <p className="text-fg/55 text-sm leading-relaxed">{t(`${key}Body`)}</p>
          </div>
        ))}
      </section>

      <section className="relative flex flex-col items-center gap-8 rounded-xl px-4 py-32 text-center sm:px-8">
        <span aria-hidden className="fade-stroke" />
        <h2 className="text-fg text-3xl font-semibold text-balance sm:text-4xl">{t('closing')}</h2>
        <StudioButton label={t('openStudio')} />
      </section>
    </main>
  );
}
