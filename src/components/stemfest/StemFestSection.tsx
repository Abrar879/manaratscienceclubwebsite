import { Text } from '@astryxdesign/core/Text';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import Link from 'next/link';
import { stemFestAlbums, stemFestPhotos, stemFestPreview } from '@/data/stemfest';
import type { StemFestAlbumId } from '@/data/stemfest';

/**
 * Landing band that previews the STEM Fest photobook with a chapter legend.
 * @returns The festival contact sheet.
 */
export async function StemFestSection() {
  const t = await getTranslations('StemFest');
  const albumLabels: Record<StemFestAlbumId, string> = {
    'project-displays': t('album_project_displays'),
    esports: t('album_esports'),
    committee: t('album_committee'),
    field: t('album_field'),
  };
  return (
    <section className="msc-fest-preview" aria-label={t('mosaic_aria')}>
      <ul className="msc-fest-preview__grid">
        {stemFestPreview.map((photo, index) => (
          <li
            key={photo.id}
            className={
              index === 0
                ? 'msc-fest-preview__item msc-fest-preview__item--lead'
                : 'msc-fest-preview__item'
            }
          >
            <Link
              className="msc-fest-preview__tile"
              href="/stemfest"
              aria-label={t('open_photo', {
                album: albumLabels[photo.album],
                number: index + 1,
              })}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                priority={index === 0}
                sizes="(max-width: 40rem) 50vw, 33vw"
              />
              <span className="msc-fest-preview__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="msc-fest-preview__chapter" aria-hidden="true">
                {albumLabels[photo.album]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="msc-fest-preview__legend" aria-label={t('chapters_aria')}>
        {stemFestAlbums.map((album) => (
          <li key={album.id} className="msc-fest-preview__legend-item">
            <span
              className={`msc-eyebrow__dot msc-eyebrow__dot--${album.tone}`}
              aria-hidden="true"
            />
            <Text type="supporting" color="secondary">
              {albumLabels[album.id]}
            </Text>
            <Text type="supporting" color="secondary" className="msc-fest-preview__legend-count">
              {album.files.length}
            </Text>
          </li>
        ))}
      </ul>
      <Text className="msc-fest-preview__note" color="secondary">
        {t('count', { count: stemFestPhotos.length })}
      </Text>
    </section>
  );
}
