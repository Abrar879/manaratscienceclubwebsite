import Link from 'next/link';
import { HeroPhoto } from '@/components/HeroPhoto';
import type { StemFestAlbumId, StemFestPhoto } from '@/data/stemfest';

type PaperHeroProps = {
  kicker: string;
  title: string;
  titleMark: string;
  lede: string;
  join: string;
  joinHref: string;
  secondary: string;
  secondaryHref: string;
  members: string;
  membersLabel: string;
  divisions: string;
  divisionsLabel: string;
  photos: StemFestPhoto[];
  alts: Record<StemFestAlbumId, string>;
};

/**
 * Renders the landing hero: the club at work, printed in ink beside the claim.
 * @param props - Copy, figures, and the photograph of members presenting.
 * @returns The hero markup.
 */
export function PaperHero(props: PaperHeroProps) {
  const lines = props.title.split('|');

  return (
    <section className="msc-paper-hero" aria-labelledby="landing-title">
      <div className="msc-paper-hero__inner msc-paper-hero__grid">
        <div className="msc-paper-hero__copy">
          <p className="msc-paper-hero__kicker">{props.kicker}</p>
          <h1 className="msc-paper-hero__title" id="landing-title">
            {lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span className="msc-paper-hero__mark">{props.titleMark}</span>
          </h1>
          <p className="msc-paper-hero__lede">{props.lede}</p>
          <div className="msc-paper-hero__actions">
            <Link href={props.joinHref} className="msc-paper-hero__cta">
              {props.join}
              <span aria-hidden="true">↗</span>
            </Link>
            <Link href={props.secondaryHref} className="msc-paper-hero__link">
              {props.secondary}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="msc-paper-hero__figures">
            <span className="msc-paper-hero__figure">
              <b>{props.members}</b> {props.membersLabel}
            </span>
            <span className="msc-paper-hero__figure">
              <b>{props.divisions}</b> {props.divisionsLabel}
            </span>
          </p>
        </div>

        <figure className="msc-paper-hero__plate">
          <HeroPhoto
            photos={props.photos}
            alts={props.alts}
            sizes="(max-width: 62rem) 100vw, 55vw"
          />
        </figure>
      </div>
    </section>
  );
}
