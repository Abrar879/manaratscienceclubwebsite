'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { StemFestPhoto } from '@/data/stemfest';

const INTERVAL_MS = 4200;

type HeroPhotoProps = {
  photos: StemFestPhoto[];
  alts: Record<StemFestPhoto['album'], string>;
  sizes: string;
};

/**
 * Rotates the hero plate through the STEM Fest archive, one frame at a time.
 * @param props - Archive frames, per-album alt text, and the render sizes.
 * @returns The hero photograph.
 */
export function HeroPhoto(props: HeroPhotoProps) {
  const [index, setIndex] = useState(0);
  const frame = useRef<HTMLSpanElement>(null);
  const count = props.photos.length;

  useEffect(() => {
    const element = frame.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!element || count < 2 || reduceMotion) {
      return;
    }

    let isOnScreen = true;
    const observer = new IntersectionObserver(([entry]) => {
      isOnScreen = Boolean(entry?.isIntersecting);
    });
    observer.observe(element);

    const timer = window.setInterval(() => {
      if (isOnScreen && document.visibilityState === 'visible') {
        setIndex((current) => (current + 1) % count);
      }
    }, INTERVAL_MS);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [count]);

  return (
    <span className="msc-paper-hero__frame" ref={frame}>
      {props.photos.map((photo, position) => (
        <Image
          key={photo.id}
          className="msc-paper-hero__photo"
          src={photo.src}
          alt={position === 0 ? props.alts[photo.album] : ''}
          aria-hidden={position === 0 ? undefined : true}
          fill
          sizes={props.sizes}
          priority={position === 0}
          data-active={position === index}
        />
      ))}
    </span>
  );
}
