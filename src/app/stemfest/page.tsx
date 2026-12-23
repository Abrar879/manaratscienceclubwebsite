import { existsSync } from 'node:fs';
import path from 'node:path';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { JoinCallout } from '@/components/JoinCallout';
import { PublicPage } from '@/components/PageFrame';
import { PageHeader } from '@/components/PageHeader';
import { StemFestGallery } from '@/components/stemfest/StemFestGallery';
import { StemFestRecap } from '@/components/stemfest/StemFestRecap';
import { stemFestPhotos } from '@/data/stemfest';

export const dynamic = 'force-dynamic';

/**
 * Page metadata for the STEM Fest recap.
 * @returns The title and description for the festival recap.
 */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('StemFestPage');
  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

/**
 * STEM Fest 2026 recap: the weekend in prose and infographics, then the photobook.
 * @returns The recap page.
 */
export default async function StemFestPage() {
  const t = await getTranslations('StemFestPage');
  const photos = stemFestPhotos.filter((photo) =>
    existsSync(path.join(process.cwd(), 'public', photo.src)),
  );
  return (
    <PublicPage>
      <PageHeader art="trophy" eyebrow={t('eyebrow')} title={t('title')} lede={t('lede')} />
      <StemFestRecap />
      <section className="msc-fest-gallery-section" aria-label={t('gallery_aria')}>
        <header className="msc-fest-gallery-head">
          <Heading level={2}>{t('gallery_title')}</Heading>
          <Text type="large" color="secondary">
            {t(photos.length ? 'gallery_lede' : 'gallery_empty')}
          </Text>
        </header>
        {photos.length > 0 && <StemFestGallery photos={photos} />}
      </section>
      <JoinCallout
        eyebrow={t('callout_eyebrow')}
        title={t('callout_title')}
        lede={t('callout_lede')}
        label={t('callout_cta')}
        href="/join"
      />
    </PublicPage>
  );
}
