import { FOUNDER } from '@/lib/config';
import { focusRing } from '@diamotion/design/styles';

/** The mark in Product Hunt's own orange, on the shape of the site's buttons. Opens in a new tab. */
export function ProductHuntButton({ label }: { label: string }) {
  return (
    <a
      href={FOUNDER.links.find((url) => url.includes('producthunt.com'))}
      target="_blank"
      rel="noreferrer"
      className={`text-fg hover:bg-raised inline-flex h-12 items-center gap-2 rounded-full border border-[var(--card-line)] ps-3 pe-6 text-sm font-semibold ${focusRing}`}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="#FF6154" aria-hidden="true"><path d="M13.604 8.4h-3.405V12h3.405c.995 0 1.801-.806 1.801-1.801 0-.993-.805-1.799-1.801-1.799zM12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm1.604 14.4h-3.405V18H7.801V6h5.804c2.319 0 4.2 1.88 4.2 4.199 0 2.321-1.881 4.201-4.201 4.201z" /></svg>
      <span>{label} <bdi>Product Hunt</bdi></span>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-fg-muted rtl:-scale-x-100"><path d="M7 17 17 7M8 7h9v9" /></svg>
    </a>
  );
}
