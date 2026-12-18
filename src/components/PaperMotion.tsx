'use client';

import { animate, createDrawable, onScroll, stagger } from 'animejs';
import { useEffect, useRef } from 'react';

/**
 * A small drawn section rule that quietly marks a change in subject.
 * @param props - Accent tone and an optional positioning class.
 * @returns A decorative SVG divider.
 */
export function PaperMotion(props: { variant: 'burst' | 'ribbon'; className?: string }) {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = root.current;
    let cleanup: (() => void) | undefined;

    if (element && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const lines = createDrawable(element.querySelectorAll('[data-motion-line]'));
      const dots = element.querySelectorAll<SVGCircleElement>('[data-motion-dot]');
      const timeline = animate(lines, {
        draw: ['0 0', '0 1'],
        delay: stagger(100),
        duration: 650,
        ease: 'inOutSine',
        autoplay: false,
      });
      const dotAnimation = animate(dots, {
        opacity: [0, 1],
        scale: [0.6, 1],
        delay: stagger(70, { start: 220 }),
        duration: 420,
        ease: 'outBack',
        autoplay: false,
      });
      const observer = onScroll({
        target: element,
        enter: 'end start',
        leave: 'start end',
        repeat: false,
        onEnter: () => {
          timeline.play();
          dotAnimation.play();
        },
      });

      cleanup = () => {
        observer.revert();
        timeline.revert();
        dotAnimation.revert();
      };
    }

    return cleanup;
  }, [props.variant]);

  return (
    <svg
      className={`msc-paper-motion msc-paper-motion--${props.variant}${props.className ? ` ${props.className}` : ''}`}
      ref={root}
      viewBox="0 0 180 40"
      fill="none"
      aria-hidden="true"
    >
      <path data-motion-line d="M2 20H65" />
      <circle data-motion-dot cx="76" cy="20" r="4" />
      <circle data-motion-dot cx="90" cy="20" r="4" />
      <circle data-motion-dot cx="104" cy="20" r="4" />
      <path data-motion-line d="M115 20H178" />
    </svg>
  );
}
