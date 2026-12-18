'use client';

import { animate, onScroll } from 'animejs';
import { useEffect, useRef } from 'react';

/**
 * Lets a section settle onto the page as it enters the reading area.
 * @param props - Content and an optional stagger index.
 * @returns The observed section wrapper.
 */
export function PaperReveal(props: { children: React.ReactNode; index?: number }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    let animation: ReturnType<typeof animate> | undefined;
    let observer: ReturnType<typeof onScroll> | undefined;

    const reveal = () => {
      if (!element || element.dataset.revealed === 'true') {
        return;
      }
      element.dataset.revealed = 'true';
      animation = animate(element, {
        opacity: [0, 1],
        translateY: [18, 0],
        duration: 680,
        delay: (props.index ?? 0) * 55,
        ease: 'outQuart',
        onComplete: () => {
          element.style.removeProperty('opacity');
          element.style.removeProperty('transform');
        },
      });
    };

    if (element && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      observer = onScroll({
        target: element,
        enter: '90% start',
        leave: 'start end',
        repeat: false,
        onEnter: reveal,
        onEnterBackward: reveal,
      });
      element.dataset.revealReady = 'true';
    }

    return () => {
      observer?.revert();
      animation?.revert();
      if (element) {
        delete element.dataset.revealReady;
        delete element.dataset.revealed;
      }
    };
  }, [props.index]);

  return <div ref={root}>{props.children}</div>;
}
