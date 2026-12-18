import { Grid } from '@astryxdesign/core/Grid';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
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
          <Link className="msc-nav__link" href={accountHref}>
            {accountLabel}
          </Link>
        </HStack>
        <MobileMenu
          label={t('menu')}
          links={links}
          accountHref={accountHref}
          accountLabel={accountLabel}
        />
      </HStack>
    </header>
  );
}

/**
 * Dark closing band: brand, three link groups, and one bottom line.
 * @returns The shared site footer.
 */
export async function SiteFooter() {
  const t = await getTranslations('Shell');
  return (
    <footer className="msc-footer">
      <VStack gap={8} className="msc-container">
        <Grid columns={{ minWidth: 200, max: 4 }} gap={6}>
          <VStack gap={2} className="msc-footer__brand">
            <HStack gap={2} vAlign="center">
              <span className="msc-brand__mark" aria-hidden="true">
                {t('short_name')}
              </span>
              <span className="msc-footer__name">{t('name')}</span>
            </HStack>
            <p className="msc-footer__desc">{t('tagline')}</p>
            <p className="msc-footer__address">
              {t('school')}
              <br />
              {t('address')}
            </p>
          </VStack>
          <nav className="msc-footer__col" aria-label={t('footer_explore')}>
            <span className="msc-footer__label">{t('footer_explore')}</span>
            <Link className="msc-footer__link" href="/events">
              {t('nav_events')}
            </Link>
            <Link className="msc-footer__link" href="/stemfest">
              {t('nav_stemfest')}
            </Link>
            <Link className="msc-footer__link" href="/journal">
              {t('nav_journal')}
            </Link>
            <Link className="msc-footer__link" href="/members">
              {t('nav_members')}
            </Link>
          </nav>
          <nav className="msc-footer__col" aria-label={t('footer_club')}>
            <span className="msc-footer__label">{t('footer_club')}</span>
            <Link className="msc-footer__link" href="/#divisions">
              {t('nav_divisions')}
            </Link>
            <Link className="msc-footer__link" href="/forms/volunteer">
              {t('nav_volunteer')}
            </Link>
            <Link className="msc-footer__link" href="/join">
              {t('footer_join')}
            </Link>
          </nav>
          <nav className="msc-footer__col" aria-label={t('footer_contact')}>
            <span className="msc-footer__label">{t('footer_contact')}</span>
            <Link className="msc-footer__link" href={`mailto:${t('email')}`}>
              {t('email')}
            </Link>
            <p className="msc-footer__desc">{t('footer_contact_note')}</p>
          </nav>
        </Grid>
        <HStack gap={2} vAlign="center" hAlign="between" wrap="wrap" className="msc-footer__bottom">
          <Text type="supporting" color="inherit">
            {t('footer_line', { year: new Date().getFullYear(), name: t('name') })}
          </Text>
          <Text type="supporting" color="inherit">
            {t('footer_note')}
          </Text>
        </HStack>
      </VStack>
    </footer>
  );
}
