import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { SocialLinks } from '@/app/_components/SocialLinks';
import { STUDIO_URL } from '@/lib/config';
import { Logo } from '@diamotion/design/react';

const link = 'text-sm text-fg-muted hover:text-fg';

export function Footer() {
  const t = useTranslations('footer');
  const column = (title: string, children: React.ReactNode) => (
    <nav aria-label={title} className="flex flex-col items-start gap-2">
      <h2 className="text-fg text-sm font-semibold">{title}</h2>
      {children}
    </nav>
  );
  return (
    <footer className="mx-auto w-full max-w-6xl pb-3">
      <div className="rounded-xl border border-[var(--card-line)] px-4 pt-16 pb-8 sm:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1"><Logo variant="outline" /></div>
          {column(t('product'), <>
            <Link href="/" className={link}>{t('home')}</Link>
            <a href={STUDIO_URL} className={link}>{t('studio')}</a>
          </>)}
          {column(t('project'), <>
            <Link href="/about" className={link}>{t('about')}</Link>
            <Link href="/changelog" className={link}>{t('changelog')}</Link>
          </>)}
          {column(t('help'), <>
            <Link href="/support" className={link}>{t('support')}</Link>
            <a href="/sitemap.xml" className={link}>{t('sitemap')}</a>
          </>)}
          {column(t('legal'), <>
            <Link href="/privacy" className={link}>{t('privacy')}</Link>
            <Link href="/terms" className={link}>{t('terms')}</Link>
          </>)}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-fg-subtle"><bdi dir="ltr">© {new Date().getFullYear()} Diamotion.</bdi></p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
