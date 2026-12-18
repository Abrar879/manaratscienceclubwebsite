import type { ComponentType } from 'react';
import {
  AcademicArt,
  ActivityArt,
  AtomArt,
  CalendarArt,
  CreativeArt,
  DishArt,
  FlaskArt,
  ItArt,
  MediaArt,
  NotebookArt,
  RobotArt,
  SparkArt,
} from '@/components/illustrations/art';

type ArtName =
  | 'academic'
  | 'activity'
  | 'atom'
  | 'calendar'
  | 'creative'
  | 'dish'
  | 'engineering'
  | 'flask'
  | 'it'
  | 'media'
  | 'notebook'
  | 'spark';

const ART: Record<ArtName, ComponentType> = {
  academic: AcademicArt,
  activity: ActivityArt,
  atom: AtomArt,
  calendar: CalendarArt,
  creative: CreativeArt,
  dish: DishArt,
  engineering: RobotArt,
  flask: FlaskArt,
  it: ItArt,
  media: MediaArt,
  notebook: NotebookArt,
  spark: SparkArt,
};

/**
 * Draws one sticker on a 500 unit canvas. Motion lives in `stickers.css` so a
 * sticker needs no client JavaScript and the reduced-motion still frame is the
 * same drawing at rest.
 */
type StickerProps =
  | { art: ArtName; label: string; className?: string; isDecorative?: false }
  | { art: ArtName; label?: string; className?: string; isDecorative: true };

export function Sticker(props: StickerProps) {
  const Art = ART[props.art];
  return (
    <figure
      className={`sticker ${props.className ?? ''}`.trim()}
      data-art={props.art}
      aria-hidden={props.isDecorative ? true : undefined}
    >
      <svg
        className="sticker__frame"
        viewBox="0 0 500 500"
        role={props.isDecorative ? 'presentation' : 'img'}
        aria-label={props.isDecorative ? undefined : props.label}
        focusable="false"
      >
        <Art />
      </svg>
    </figure>
  );
}
