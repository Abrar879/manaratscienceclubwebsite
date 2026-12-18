'use client';

import { useLightbox } from '@astryxdesign/core/Lightbox';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';
import { initialsOf } from '@/utils/Initials';

export type WallPhoto = {
  id: string;
  src: string;
  name: string;
  group: string;
};

const ALL_GROUPS = 'all';

/**
 * Full-bleed contact sheet of every photo, narrowed by group and opened in a lightbox.
 * @param props - The photos and the group names they can be filtered by.
 * @returns The photo wall with its filters and lightbox.
 */
export function GalleryWall(props: { photos: WallPhoto[]; groups: string[] }) {
  const t = useTranslations('GalleryWall');
  const [group, setGroup] = useState(ALL_GROUPS);
  const [broken, setBroken] = useState<string[]>([]);
  const filtered =
    group === ALL_GROUPS ? props.photos : props.photos.filter((photo) => photo.group === group);
  const lightbox = useLightbox({
    media: filtered.map((photo) => ({
      src: photo.src,
      alt: t('photo_alt', { name: photo.name }),
      caption: t('caption', { name: photo.name, group: photo.group }),
    })),
    hasZoom: true,
  });

  const chooseGroup = (next: string) => {
    setGroup(next);
    lightbox.close();
  };

  return (
    <section className="msc-wall" aria-label={t('aria')}>
      <header className="msc-wall__toolbar">
        <fieldset className="msc-wall__filters" aria-label={t('filters_aria')}>
          <button
            type="button"
            className={group === ALL_GROUPS ? 'chip active' : 'chip'}
            onClick={() => {
              chooseGroup(ALL_GROUPS);
            }}
          >
            {t('all_groups')}
          </button>
          {props.groups.map((name) => (
            <button
              key={name}
              type="button"
              className={group === name ? 'chip active' : 'chip'}
              onClick={() => {
                chooseGroup(name);
              }}
            >
              {name}
            </button>
          ))}
        </fieldset>
        <p className="msc-wall__count" aria-live="polite">
          {t('count', { count: filtered.length })}
        </p>
      </header>

      {filtered.length === 0 ? (
        <p className="msc-wall__empty">{t('empty')}</p>
      ) : (
        <ul className="msc-wall__grid" key={group}>
          {filtered.map((photo, index) => (
            <li key={photo.id} className="msc-wall__item">
              <button
                type="button"
                className="msc-wall__tile"
                aria-label={t('open', { name: photo.name })}
                {...lightbox.getTriggerProps(index)}
              >
                {broken.includes(photo.id) ? (
                  <span className="msc-wall__initials" aria-hidden="true">
                    {initialsOf(photo.name)}
                  </span>
                ) : (
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(max-width: 40rem) 30vw, (max-width: 64rem) 20vw, 12vw"
                    onError={() => {
                      setBroken((previous) => [...previous, photo.id]);
                    }}
                  />
                )}
                <span className="msc-wall__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="msc-wall__veil" aria-hidden="true">
                  <span className="msc-wall__name">{photo.name}</span>
                  <span className="msc-wall__group">{photo.group}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {lightbox.element}
    </section>
  );
}
