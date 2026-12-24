import { HStack } from '@astryxdesign/core/HStack';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { MobileMenu } from '@/components/MobileMenu';
import { getSessionUser } from '@/libs/Auth';

/**
 * Sticky public header with every destination available at every width.
 * @returns The shared site header.
 */
export async function SiteHeader() {
  const t = await getTranslations('Shell');
  const user = await getSessionUser();
  const staff = user?.role === 'admin' || user?.role === 'editor';
  let accountHref = '/sign-in';
  let accountLabel = t('sign_in');
  if (user) {
    accountHref = staff ? '/admin' : '/member';
    accountLabel = staff ? t('admin') : t('account');
  }
  const links = [
    { href: '/#divisions', label: t('nav_divisions') },
    { href: '/events', label: t('nav_events') },
    { href: '/stemfest', label: t('nav_stemfest') },
    { href: '/journal', label: t('nav_journal') },
    { href: '/members', label: t('nav_members') },
    { href: '/gallery', label: t('nav_gallery') },
  ];
  return (
    <header className="msc-header">
      <HStack gap={4} vAlign="center" hAlign="between" className="msc-header__inner msc-container">
        <Link className="msc-brand" href="/" aria-label={t('name')}>
          <span className="msc-brand__inner">
            <span className="msc-brand__mark" aria-hidden="true">
              {t('short_name')}
            </span>
            <span className="msc-brand__name">{t('name')}</span>
          </span>
        </Link>
        <HStack gap={1} vAlign="center" className="msc-nav">
          {links.map((link) => (
            <Link key={link.href} className="msc-nav__link" href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="msc-nav__link msc-account" href={accountHref}>
            {accountLabel}
          </Link>
          <Link className="msc-sky-join" href="/join">
            {t('footer_join')} <span aria-hidden="true">↗</span>
          </Link>
        </HStack>
        <MobileMenu
          label={t('menu')}
          links={[...links, { href: '/join', label: t('footer_join') }]}
          accountHref={accountHref}
          accountLabel={accountLabel}
        />
      </HStack>
    </header>
  );
}

/**
 * Shared navigation above the valley at the end of each page.
 * @returns The site footer.
 */
export async function SiteFooter() {
  const t = await getTranslations('Shell');
  return (
    <footer className="msc-footer">
      <div className="sky-gate" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="foot-map">
        <div className="foot-brand">
          <Link href="/">
            <span className="msc-brand__mark" aria-hidden="true" />
            {t('name')}
          </Link>
          <p>{t('tagline')}</p>
          <Link href="/join" className="sky-button">
            {t('footer_join')} <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <nav aria-label={t('footer_explore')}>
          <strong>{t('footer_explore')}</strong>
          <Link href="/#divisions">{t('nav_divisions')}</Link>
          <Link href="/events">{t('nav_events')}</Link>
          <Link href="/stemfest">{t('nav_stemfest')}</Link>
          <Link href="/journal">{t('nav_journal')}</Link>
        </nav>
        <nav aria-label={t('footer_club')}>
          <strong>{t('footer_club')}</strong>
          <Link href="/members">{t('nav_members')}</Link>
          <Link href="/gallery">{t('nav_gallery')}</Link>
          <Link href="/forms/volunteer">{t('nav_volunteer')}</Link>
          <Link href="/member">{t('account')}</Link>
        </nav>
        <div>
          <strong>{t('footer_contact')}</strong>
          <a href={`mailto:${t('email')}`}>{t('email')} ↗</a>
          <p>
            {t('school')}
            <br />
            {t('address')}
          </p>
        </div>
      </div>
      <div className="foot-line">
        <small>{t('footer_line', { year: new Date().getFullYear(), name: t('name') })}</small>
        <a href="#main">{t('footer_top')} ↑</a>
      </div>
    </footer>
  );
}
