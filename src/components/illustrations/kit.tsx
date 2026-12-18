/** Isometric horizontal scale: cos(30deg). */
const ISO = 0.866;

/**
 * Projects an isometric coordinate onto the 500 unit sticker canvas.
 *
 * @param x The horizontal grid coordinate.
 * @param y The depth grid coordinate.
 * @param z The height above the plate.
 * @returns The projected point as a canvas coordinate pair.
 */
function isoPoint(x: number, y: number, z: number) {
  return `${(250 + (x - y) * ISO).toFixed(1)} ${(300 + (x + y) * 0.5 - z).toFixed(1)}`;
}

export type Tone =
  | 'ink'
  | 'red'
  | 'redDeep'
  | 'redSoft'
  | 'blue'
  | 'blueDeep'
  | 'blueSoft'
  | 'yellow'
  | 'yellowDeep'
  | 'yellowSoft'
  | 'paper'
  | 'tint'
  | 'tintDeep'
  | 'white';

const TONE_CLASS: Record<Tone, string> = {
  ink: 'f-ink',
  red: 'f-red',
  redDeep: 'f-red-deep',
  redSoft: 'f-red-soft',
  blue: 'f-blue',
  blueDeep: 'f-blue-deep',
  blueSoft: 'f-blue-soft',
  yellow: 'f-yellow',
  yellowDeep: 'f-yellow-deep',
  yellowSoft: 'f-yellow-soft',
  paper: 'f-paper',
  tint: 'f-tint',
  tintDeep: 'f-tint-deep',
  white: 'f-white',
};

export function fill(tone: Tone) {
  return TONE_CLASS[tone];
}

/**
 * Draws an upright isometric box: top face, then the two visible slab sides.
 * `x`/`y` are the near corner, `z` the base height.
 *
 * @param props The box geometry and face tones.
 * @returns The box markup.
 */
export function IsoBox(props: {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  tone?: Tone;
  side?: Tone;
}) {
  const zTop = props.z + props.h;
  const left = [
    isoPoint(props.x + props.w, props.y + props.d, zTop),
    isoPoint(props.x, props.y + props.d, zTop),
    isoPoint(props.x, props.y + props.d, props.z),
    isoPoint(props.x + props.w, props.y + props.d, props.z),
  ].join(' ');
  const right = [
    isoPoint(props.x + props.w, props.y + props.d, zTop),
    isoPoint(props.x + props.w, props.y, zTop),
    isoPoint(props.x + props.w, props.y, props.z),
    isoPoint(props.x + props.w, props.y + props.d, props.z),
  ].join(' ');
  const top = [
    isoPoint(props.x, props.y, zTop),
    isoPoint(props.x + props.w, props.y, zTop),
    isoPoint(props.x + props.w, props.y + props.d, zTop),
    isoPoint(props.x, props.y + props.d, zTop),
  ].join(' ');

  return (
    <g>
      <polygon className={`st-shape ${fill(props.side ?? props.tone ?? 'tint')}`} points={left} />
      <polygon className={`st-shape ${fill(props.side ?? props.tone ?? 'tint')}`} points={right} />
      <polygon className={`st-shape ${fill(props.tone ?? 'tint')}`} points={top} />
    </g>
  );
}

/**
 * The slab plate every sticker stands on.
 *
 * @param props The plate size, thickness, and tones.
 * @returns The plate markup.
 */
export function Plate(props: { size?: number; thickness?: number; tone?: Tone; side?: Tone }) {
  const size = props.size ?? 200;
  const half = size / 2;
  return (
    <IsoBox
      x={-half}
      y={-half}
      z={0}
      w={size}
      d={size}
      h={props.thickness ?? 16}
      tone={props.tone ?? 'tint'}
      side={props.side ?? 'tintDeep'}
    />
  );
}

/**
 * Extrudes a flat silhouette: an ink copy behind the face gives the slab side,
 * the coloured copy on top carries the outline and detail.
 *
 * @param props The extrusion depth and the face to lift.
 * @returns The extruded markup.
 */
export function Pop(props: { depth?: number; children: React.ReactNode }) {
  const depth = props.depth ?? 12;
  return (
    <g>
      <g className="st-side" transform={`translate(${depth} ${depth})`}>
        {props.children}
      </g>
      <g className="st-front">{props.children}</g>
    </g>
  );
}

/**
 * A four point sparkle.
 *
 * @param props The centre, radius, tone, and motion class.
 * @returns The sparkle markup.
 */
export function Spark(props: {
  cx: number;
  cy: number;
  r?: number;
  tone?: Tone;
  className?: string;
}) {
  const r = props.r ?? 20;
  const k = r * 0.28;
  const d = [
    `M ${props.cx} ${props.cy - r}`,
    `Q ${props.cx + k} ${props.cy - k} ${props.cx + r} ${props.cy}`,
    `Q ${props.cx + k} ${props.cy + k} ${props.cx} ${props.cy + r}`,
    `Q ${props.cx - k} ${props.cy + k} ${props.cx - r} ${props.cy}`,
    `Q ${props.cx - k} ${props.cy - k} ${props.cx} ${props.cy - r}`,
    'Z',
  ].join(' ');
  return (
    <path className={`st-shape ${fill(props.tone ?? 'yellow')} ${props.className ?? ''}`} d={d} />
  );
}

/**
 * A droplet-free bubble used by the flask and journal art.
 *
 * @param props The centre, radius, tone, and motion class.
 * @returns The bubble markup.
 */
export function Bubble(props: {
  cx: number;
  cy: number;
  r: number;
  tone: Tone;
  className?: string;
}) {
  return (
    <circle
      className={`st-shape ${fill(props.tone)} ${props.className ?? ''}`}
      cx={props.cx}
      cy={props.cy}
      r={props.r}
    />
  );
}

/**
 * Evenly spaced gear teeth as a polygon, for the engineering sticker.
 *
 * @param cx The gear centre on the x axis.
 * @param cy The gear centre on the y axis.
 * @param outer The tooth tip radius.
 * @param inner The root radius.
 * @param teeth The number of teeth.
 * @returns An SVG path for the gear body.
 */
export function gearPath(cx: number, cy: number, outer: number, inner: number, teeth: number) {
  const step = (Math.PI * 2) / teeth;
  const points: string[] = [];
  for (let index = 0; index < teeth; index += 1) {
    const angle = index * step;
    const next = angle + step / 2;
    points.push(
      `${(cx + Math.cos(angle - step / 4) * outer).toFixed(1)} ${(cy + Math.sin(angle - step / 4) * outer).toFixed(1)}`,
      `${(cx + Math.cos(angle) * inner).toFixed(1)} ${(cy + Math.sin(angle) * inner).toFixed(1)}`,
      `${(cx + Math.cos(next - step / 8) * outer).toFixed(1)} ${(cy + Math.sin(next - step / 8) * outer).toFixed(1)}`,
    );
  }
  return `M ${points.join(' L ')} Z`;
}
