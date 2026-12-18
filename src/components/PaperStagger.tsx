'use client';

import { animate, onScroll, stagger } from 'animejs';
import { useEffect, useRef } from 'react';

/**
 * Deals a group of cards into place once, like sheets placed on a table.
 * @param props - Content and a selector for the items to animate.
 * @returns The observed group.
 */
export function PaperStagger(props: {
  children: React.ReactNode;
  itemSelector: string;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    const items = element ? element.querySelectorAll<HTMLElement>(props.itemSelector) : null;
    let animation: ReturnType<typeof animate> | undefined;
    let observer: ReturnType<typeof onScroll> | undefined;

    if (
      element &&
      items &&
      items.length > 0 &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      observer = onScroll({
        target: element,
        enter: 'end start',
        leave: 'start end',
        repeat: false,
        onEnter: () => {
          if (animation) {
            return;
          }
          animation = animate(items, {
            opacity: [0, 1],
            translateY: [32, 0],
            rotate: [-2, 0],
            scale: [0.985, 1],
            delay: stagger(75),
            duration: 640,
            ease: 'outQuart',
            onComplete: () => {
              element.dataset.staggerRevealed = 'true';
              for (const item of items) {
                item.style.removeProperty('opacity');
                item.style.removeProperty('transform');
              }
            },
          });
        },
      });
      element.dataset.staggerReady = 'true';
    }

    return () => {
      observer?.revert();
      animation?.revert();
      if (element) {
        delete element.dataset.staggerReady;
        delete element.dataset.staggerRevealed;
      }
    };
  }, [props.itemSelector]);

  return (
    <div className={props.className} ref={root}>
      {props.children}
    </div>
  );
}
