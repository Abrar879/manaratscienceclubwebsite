import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Flight } from '@/components/home/Flight';
import { Stations } from '@/components/home/Stations';
import { site } from '@/data/site';

export const dynamic = 'force-dynamic';
function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  );
}
export default async function HomePage() {
  const t = await getTranslations('LandingPage');
  return (
    <main className="obs">
      <Flight />
      <section id="top" className="obs-hero">
        <div className="obs-poster" aria-hidden="true" />
        <div className="obs-copy">
          <div className="obs-label obs-live">
            <i />
            {t('live')}
            <b />
            {t('hero_stamp')}
          </div>
          <h1>{t.rich('hero_title', { br: () => <br />, em: (chunk) => <em>{chunk}</em> })}</h1>
          <div className="obs-actions">
            <Link href="/join" className="obs-btn">
              {t('hero_join')}
              <Arrow />
            </Link>
            <a className="obs-link" href="#divisions">
              {t('explore')} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <aside className="obs-hud obs-label" aria-hidden="true">
          <span>{t('hero_coords')}</span>
          <span>{t('hero_location')}</span>
        </aside>
        <div className="obs-metrics">
          {site.metrics.map((item) => (
            <div key={item.key}>
              <strong>{item.value}</strong>
              <small className="obs-label">{t(item.key)}</small>
            </div>
          ))}
          <a href="#about" className="obs-label">
            {t('scroll')}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <Stations />
    </main>
  );
}
