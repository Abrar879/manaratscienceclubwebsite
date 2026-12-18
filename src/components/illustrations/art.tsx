import type { Tone } from '@/components/illustrations/kit';
import { Bubble, IsoBox, Plate, Pop, Spark, fill, gearPath } from '@/components/illustrations/kit';

/**
 * A radio dish scanning the sky: the hero sticker.
 *
 * @returns The dish sticker artwork.
 */
export function DishArt() {
  return (
    <g>
      <Plate size={196} tone="tint" />
      <IsoBox x={-22} y={-22} z={16} w={44} d={44} h={70} tone="blue" side="blueDeep" />
      <IsoBox x={-26} y={-12} z={86} w={52} d={24} h={12} tone="blueDeep" side="blueDeep" />
      <g className="mv-dish">
        <path className="st-detail" d="M 250 214 L 250 162" />
        <g className="mv-signal mv-signal-a">
          <path className="st-detail st-blue-stroke" d="M 213 57 A 44 44 0 0 1 287 57" />
        </g>
        <g className="mv-signal mv-signal-b">
          <path className="st-detail st-blue-stroke" d="M 199 37 A 62 62 0 0 1 301 37" />
        </g>
        <path className="st-detail" d="M 196 142 L 250 78 M 304 142 L 250 78" />
        <g transform="translate(250 162) rotate(-18)">
          <ellipse className="st-shape f-red" cx={0} cy={0} rx={88} ry={46} />
          <ellipse className="st-shape f-red-deep" cx={0} cy={7} rx={64} ry={30} />
          <path className="st-detail" d="M -88 0 A 88 46 0 0 1 88 0" />
          <path className="st-detail st-yellow-stroke" d="M -40 -10 A 64 30 0 0 1 26 -20" />
        </g>
        <rect className="st-shape f-yellow" x={232} y={62} width={36} height={26} rx={7} />
      </g>
      <Spark cx={368} cy={186} r={26} className="mv-spark" />
      <Spark cx={112} cy={214} r={16} tone="blue" className="mv-spark mv-spark-late" />
    </g>
  );
}

/**
 * An erlenmeyer flask: the about sticker.
 *
 * @returns The flask sticker artwork.
 */
export function FlaskArt() {
  return (
    <g>
      <Plate size={186} tone="tint" />
      <Pop depth={13}>
        <path
          className="st-shape f-paper"
          d="M 232 140 L 268 140 L 268 186 L 306 268 Q 314 289 291 289 L 209 289 Q 186 289 194 268 L 232 186 Z"
        />
        <path
          className="st-shape f-yellow"
          d="M 199 271 L 217 245 L 283 245 L 301 271 Q 308 289 291 289 L 209 289 Q 192 289 199 271 Z"
        />
        <rect className="st-shape f-yellow" x={223} y={128} width={54} height={18} rx={7} />
        <path className="st-detail" d="M 214 214 L 238 214 M 220 236 L 250 236" />
      </Pop>
      <Bubble cx={250} cy={263} r={11} tone="red" className="mv-bubble" />
      <Bubble cx={232} cy={240} r={7} tone="blue" className="mv-bubble mv-bubble-b" />
      <Bubble cx={268} cy={228} r={5} tone="red" className="mv-bubble mv-bubble-c" />
      <Spark cx={340} cy={186} r={20} className="mv-spark" />
    </g>
  );
}

/**
 * One arm that hangs from a shoulder and rotates around it. The held item is
 * drawn upright at the hand.
 *
 * @param props The shoulder x, resting angle, sleeve tone, motion, and held item.
 * @returns The arm markup.
 */
function Arm(props: {
  x: number;
  angle: number;
  tone: Tone;
  className?: string;
  children?: React.ReactNode;
}) {
  const radians = (props.angle * Math.PI) / 180;
  const hand = `${(-Math.sin(radians) * 44).toFixed(1)} ${(Math.cos(radians) * 44).toFixed(1)}`;
  return (
    <g transform={`translate(${props.x} -84)`}>
      <g className={props.className}>
        <g transform={`rotate(${props.angle})`}>
          <rect
            className={`st-shape ${fill(props.tone)}`}
            x={-7}
            y={-4}
            width={14}
            height={44}
            rx={7}
          />
          <circle className="st-shape f-yellow-soft" cx={0} cy={44} r={9} />
        </g>
        <g transform={`translate(${hand})`}>{props.children}</g>
      </g>
    </g>
  );
}

/**
 * A front facing person standing with their feet at the origin.
 *
 * @param props The placement, clothing tones, arms, motion delay, and extras.
 * @returns The person markup.
 */
function Person(props: {
  x: number;
  y: number;
  scale: number;
  shirt: Tone;
  pants: Tone;
  hair: Tone;
  left: React.ReactNode;
  right: React.ReactNode;
  delay?: string;
  extras?: React.ReactNode;
}) {
  return (
    <g transform={`translate(${props.x} ${props.y}) scale(${props.scale})`}>
      <g className="mv-cheer" style={props.delay ? { animationDelay: props.delay } : undefined}>
        {props.left}
        {props.right}
        <rect
          className={`st-shape ${fill(props.pants)}`}
          x={-18}
          y={-44}
          width={15}
          height={44}
          rx={5}
        />
        <rect
          className={`st-shape ${fill(props.pants)}`}
          x={3}
          y={-44}
          width={15}
          height={44}
          rx={5}
        />
        <rect
          className={`st-shape ${fill(props.shirt)}`}
          x={-24}
          y={-98}
          width={48}
          height={60}
          rx={15}
        />
        <circle className="st-shape f-yellow-soft" cx={0} cy={-120} r={20} />
        <path
          className={`st-shape ${fill(props.hair)}`}
          d="M -21 -122 A 21 21 0 0 1 21 -122 Q 8 -134 -21 -122 Z"
        />
        <circle className="f-ink" cx={-7} cy={-116} r={2.6} />
        <circle className="f-ink" cx={7} cy={-116} r={2.6} />
        <path className="st-detail" strokeWidth={3} d="M -5 -108 Q 0 -104 5 -108" />
        {props.extras}
      </g>
    </g>
  );
}

/**
 * Two coordinators rallying a small crowd: the activity sticker.
 *
 * @returns The activity sticker artwork.
 */
export function ActivityArt() {
  return (
    <g>
      <Plate size={206} tone="tint" />
      <Person
        x={150}
        y={318}
        scale={0.5}
        shirt="blue"
        pants="blueDeep"
        hair="ink"
        delay="0.2s"
        left={<Arm x={-25} angle={152} tone="blue" />}
        right={<Arm x={25} angle={-14} tone="blue" />}
      />
      <Person
        x={250}
        y={310}
        scale={0.54}
        shirt="yellow"
        pants="ink"
        hair="redDeep"
        delay="0.55s"
        left={<Arm x={-25} angle={152} tone="yellow" />}
        right={<Arm x={25} angle={-150} tone="yellow" />}
      />
      <Person
        x={338}
        y={322}
        scale={0.5}
        shirt="red"
        pants="blueDeep"
        hair="yellowDeep"
        delay="0.9s"
        left={<Arm x={-25} angle={14} tone="red" />}
        right={<Arm x={25} angle={-152} tone="red" />}
      />
      <Person
        x={180}
        y={372}
        scale={0.8}
        shirt="red"
        pants="ink"
        hair="ink"
        left={<Arm x={-25} angle={10} tone="red" />}
        right={<Arm x={25} angle={-125} tone="red" />}
      />
      <g className="mv-shout">
        <path className="st-detail st-red-stroke" strokeWidth={4} d="M 196 266 Q 205 276 196 286" />
        <path className="st-detail st-red-stroke" strokeWidth={4} d="M 206 258 Q 221 276 206 294" />
      </g>
      <Person
        x={328}
        y={372}
        scale={0.8}
        shirt="yellow"
        pants="blueDeep"
        hair="redDeep"
        delay="0.3s"
        left={
          <Arm x={-25} angle={108} tone="yellow" className="mv-clip">
            <rect className="st-shape f-paper" x={-16} y={-22} width={32} height={42} rx={4} />
            <rect className="st-shape f-yellow-deep" x={-7} y={-27} width={14} height={9} rx={3} />
            <path className="st-detail" strokeWidth={3} d="M -9 -8 H 9 M -9 2 H 5 M -9 12 H 7" />
          </Arm>
        }
        right={<Arm x={25} angle={-8} tone="yellow" />}
      />
      <g>
        <path
          className="st-shape f-paper"
          d="M 214 92 H 330 A 16 16 0 0 1 346 108 V 138 A 16 16 0 0 1 330 154 H 262 L 244 176 L 246 154 H 214 A 16 16 0 0 1 198 138 V 108 A 16 16 0 0 1 214 92 Z"
        />
        <circle className="st-shape f-red mv-dot" cx={240} cy={123} r={8} />
        <circle className="st-shape f-blue mv-dot mv-dot-b" cx={272} cy={123} r={8} />
        <circle className="st-shape f-yellow mv-dot mv-dot-c" cx={304} cy={123} r={8} />
      </g>
      <Spark cx={398} cy={186} r={22} className="mv-spark" />
      <Spark cx={102} cy={206} r={14} tone="blue" className="mv-spark mv-spark-late" />
    </g>
  );
}

/**
 * A retro camera ejecting a framed photo: the media sticker.
 *
 * @returns The media sticker artwork.
 */
export function MediaArt() {
  return (
    <g>
      <Plate size={206} tone="tint" />
      <g className="mv-photo">
        <rect className="st-shape f-paper" x={296} y={200} width={104} height={84} rx={8} />
        <rect className="st-shape f-blue-soft" x={304} y={208} width={72} height={48} rx={4} />
        <circle className="st-shape f-yellow" cx={360} cy={221} r={7} />
        <path className="st-shape f-red" d="M 304 256 L 320 236 L 332 250 L 342 240 L 376 256 Z" />
        <path className="st-detail" strokeWidth={4} d="M 304 270 H 368 M 304 280 H 340" />
      </g>
      <path
        className="st-shape f-blue"
        d="M 146 218 H 350 V 288 A 20 20 0 0 1 330 308 H 166 A 20 20 0 0 1 146 288 Z"
      />
      <path
        className="st-shape f-blue-deep"
        d="M 146 282 H 350 V 288 A 20 20 0 0 1 330 308 H 166 A 20 20 0 0 1 146 288 Z"
      />
      <path
        className="st-shape f-paper"
        d="M 146 218 V 216 A 20 20 0 0 1 166 196 H 330 A 20 20 0 0 1 350 216 V 218 Z"
      />
      <rect className="st-shape f-blue-deep" x={170} y={170} width={48} height={30} rx={8} />
      <circle className="st-shape f-paper" cx={194} cy={185} r={9} />
      <rect className="st-shape f-red" x={254} y={168} width={20} height={12} rx={6} />
      <g className="mv-flash">
        <rect className="st-shape f-yellow" x={296} y={170} width={40} height={30} rx={8} />
        <path className="st-detail" strokeWidth={3} d="M 306 179 H 326 M 306 189 H 320" />
        <Spark cx={316} cy={152} r={30} />
      </g>
      <circle className="f-red" cx={232} cy={207} r={5} />
      <path className="st-detail" strokeWidth={4} d="M 146 232 Q 128 246 146 262" />
      <g className="mv-lens">
        <circle className="st-shape f-yellow" cx={248} cy={254} r={52} />
        <circle className="st-shape f-paper" cx={248} cy={254} r={40} />
        <circle className="st-shape f-blue-deep" cx={248} cy={254} r={30} />
        <circle className="st-shape f-blue" cx={248} cy={254} r={19} />
        <circle className="f-ink" cx={248} cy={254} r={8} />
        <ellipse
          className="f-white"
          cx={234}
          cy={238}
          rx={9}
          ry={5}
          transform="rotate(-35 234 238)"
        />
      </g>
      <Spark cx={404} cy={158} r={20} className="mv-spark" />
      <Spark cx={108} cy={226} r={14} tone="red" className="mv-spark mv-spark-late" />
    </g>
  );
}

/**
 * A painter's palette with a brush and three paint blobs: the creative sticker.
 *
 * @returns The creative sticker artwork.
 */
export function CreativeArt() {
  return (
    <g>
      <Plate size={206} tone="tint" />
      <Pop depth={13}>
        <path
          className="st-shape f-paper"
          d="M 154 186 C 158 148 202 132 250 136 C 306 140 356 164 370 202 C 384 240 362 278 320 290 C 294 298 274 284 266 266 C 260 250 242 248 230 260 C 216 274 194 280 176 266 C 150 246 148 216 154 186 Z"
        />
        <ellipse className="st-shape f-tint" cx={306} cy={240} rx={27} ry={22} />
        <circle className="st-shape f-red" cx={188} cy={190} r={19} />
        <circle className="st-shape f-blue" cx={228} cy={168} r={15} />
        <circle className="st-shape f-yellow" cx={272} cy={164} r={18} />
        <circle className="st-shape f-red" cx={318} cy={186} r={13} />
        <circle className="f-white" cx={182} cy={184} r={5} />
        <circle className="f-white" cx={223} cy={163} r={4} />
        <circle className="f-white" cx={267} cy={159} r={5} />
      </Pop>
      <g transform="translate(348 330) rotate(38)">
        <g className="mv-bob">
          <rect className="st-shape f-blue-deep" x={-9} y={-96} width={18} height={108} rx={9} />
          <rect className="st-shape f-yellow" x={-11} y={-116} width={22} height={22} rx={5} />
          <path className="st-shape f-red" d="M -11 -116 L -7 -152 L 0 -160 L 7 -152 L 11 -116 Z" />
          <path className="st-detail" strokeWidth={3} d="M 0 -140 V -122" />
        </g>
      </g>
      <Spark cx={400} cy={152} r={22} className="mv-spark" />
      <Spark cx={112} cy={196} r={14} tone="red" className="mv-spark mv-spark-late" />
    </g>
  );
}

/**
 * An open academic book with a fountain pen writing in it: the academic sticker.
 *
 * @returns The academic sticker artwork.
 */
export function AcademicArt() {
  return (
    <g>
      <Plate size={206} tone="tint" />
      <path
        className="st-shape f-blue-deep"
        d="M 118 240 L 250 268 L 382 240 L 382 332 L 250 362 L 118 332 Z"
      />
      <path className="st-shape f-paper" d="M 250 266 L 136 238 L 136 330 Q 190 336 250 352 Z" />
      <path className="st-shape f-paper" d="M 250 266 L 364 238 L 364 330 Q 310 336 250 352 Z" />
      <path className="st-shape f-yellow" d="M 154 262 L 234 282 L 234 296 L 154 276 Z" />
      <path className="st-detail" strokeWidth={4} d="M 152 300 L 228 318 M 152 314 L 212 328" />
      <path className="st-shape f-red" d="M 244 350 L 256 354 L 256 384 L 250 376 L 244 384 Z" />
      <g className="mv-page">
        <path className="st-shape f-yellow" d="M 250 266 L 364 238 L 364 254 L 250 282 Z" />
      </g>
      <path
        className="st-detail st-red-stroke mv-draw mv-draw-a"
        pathLength={1}
        d="M 262 288 L 338 270"
      />
      <path
        className="st-detail st-red-stroke mv-draw mv-draw-b"
        pathLength={1}
        d="M 262 306 L 346 288"
      />
      <path
        className="st-detail st-red-stroke mv-draw mv-draw-c"
        pathLength={1}
        d="M 262 324 L 322 310"
      />
      <g transform="translate(346 288)">
        <g className="mv-writer">
          <g transform="rotate(35)">
            <path className="st-shape f-yellow-deep" d="M 0 0 L -6 -18 L 6 -18 Z" />
            <path className="st-detail" strokeWidth={3} d="M 0 -4 V -14" />
            <rect className="st-shape f-red" x={-8} y={-96} width={16} height={66} rx={7} />
            <rect className="st-shape f-yellow" x={-8} y={-40} width={16} height={9} rx={3} />
          </g>
        </g>
      </g>
      <Spark cx={400} cy={180} r={20} className="mv-spark" />
      <Spark cx={106} cy={182} r={14} tone="red" className="mv-spark mv-spark-late" />
    </g>
  );
}

/**
 * An open laptop writing code beside a mug of coffee: the IT sticker.
 *
 * @returns The IT sticker artwork.
 */
export function ItArt() {
  const keyRows = [271, 283, 295];
  return (
    <g>
      <Plate size={206} tone="tint" />
      <rect className="st-shape f-blue-deep" x={128} y={126} width={200} height={140} rx={16} />
      <rect className="st-shape f-paper" x={142} y={140} width={172} height={106} rx={8} />
      <circle className="f-red" cx={156} cy={152} r={5} />
      <circle className="f-yellow" cx={172} cy={152} r={5} />
      <circle className="f-blue" cx={188} cy={152} r={5} />
      <path className="st-detail" strokeWidth={3} d="M 150 161 H 306" />
      <rect className="st-shape f-red" x={146} y={172} width={58} height={9} rx={4} />
      <rect className="st-shape f-yellow" x={160} y={188} width={84} height={9} rx={4} />
      <rect className="st-shape f-blue" x={160} y={204} width={52} height={9} rx={4} />
      <rect className="st-shape f-red" x={176} y={220} width={36} height={9} rx={4} />
      <rect className="f-ink mv-cursor" x={218} y={220} width={8} height={9} rx={2} />
      <path className="st-shape f-blue" d="M 124 266 L 324 266 L 346 304 L 102 304 Z" />
      <rect className="st-shape f-blue-deep" x={102} y={304} width={244} height={12} rx={6} />
      {keyRows.map((rowY) => (
        <g key={rowY}>
          {Array.from({ length: 8 }, (_, keyIndex) => (
            <rect
              key={keyIndex}
              className="st-shape f-tint"
              x={146 + keyIndex * 20}
              y={rowY}
              width={16}
              height={8}
              rx={3}
            />
          ))}
        </g>
      ))}
      <g className="mv-steam mv-steam-a">
        <path
          className="st-detail"
          strokeWidth={4}
          d="M 344 254 Q 340 246 344 238 Q 348 232 344 224"
        />
      </g>
      <g className="mv-steam mv-steam-b">
        <path
          className="st-detail"
          strokeWidth={4}
          d="M 360 254 Q 356 246 360 238 Q 364 232 360 224"
        />
      </g>
      <rect className="st-shape f-red" x={336} y={264} width={30} height={42} rx={6} />
      <path
        className="st-detail"
        strokeWidth={4}
        d="M 366 274 Q 378 278 376 290 Q 374 298 366 298"
      />
      <g className="mv-chip">
        <rect className="st-shape f-yellow" x={372} y={118} width={56} height={56} rx={14} />
        <path
          className="st-detail"
          strokeWidth={4}
          d="M 392 138 L 382 146 L 392 154 M 408 138 L 418 146 L 408 154 M 402 134 L 394 158"
        />
      </g>
      <Spark cx={118} cy={172} r={16} tone="red" className="mv-spark" />
    </g>
  );
}

/**
 * A friendly robot waving with a spinning chest gear: the engineering sticker.
 *
 * @returns The robot sticker artwork.
 */
export function RobotArt() {
  return (
    <g>
      <Plate size={206} tone="tint" />
      <g className="mv-bob">
        <rect className="st-shape f-blue-deep" x={222} y={270} width={20} height={34} rx={6} />
        <rect className="st-shape f-blue-deep" x={258} y={270} width={20} height={34} rx={6} />
        <rect className="st-shape f-red-deep" x={214} y={300} width={34} height={14} rx={7} />
        <rect className="st-shape f-red-deep" x={252} y={300} width={34} height={14} rx={7} />
        <g transform="translate(198 194)">
          <g transform="rotate(-50)">
            <rect className="st-shape f-red" x={-8} y={-4} width={16} height={46} rx={8} />
            <circle className="st-shape f-yellow" cx={0} cy={42} r={9} />
          </g>
        </g>
        <g transform="translate(302 194)">
          <g className="mv-wave">
            <g transform="rotate(-160)">
              <rect className="st-shape f-red" x={-8} y={-4} width={16} height={46} rx={8} />
              <circle className="st-shape f-yellow" cx={0} cy={42} r={9} />
            </g>
          </g>
        </g>
        <rect className="st-shape f-blue" x={200} y={180} width={100} height={94} rx={20} />
        <rect className="st-shape f-paper" x={214} y={194} width={72} height={52} rx={12} />
        <g className="mv-spin">
          <path className="st-shape f-yellow" d={gearPath(250, 220, 19, 13, 8)} />
          <circle className="f-ink" cx={250} cy={220} r={5} />
        </g>
        <rect className="st-shape f-blue-deep" x={238} y={166} width={24} height={18} rx={5} />
        <rect className="st-shape f-yellow" x={192} y={104} width={116} height={68} rx={22} />
        <rect className="st-shape f-ink" x={206} y={118} width={88} height={40} rx={16} />
        <circle className="f-white mv-eye" cx={232} cy={138} r={9} />
        <circle className="f-white mv-eye" cx={268} cy={138} r={9} />
        <rect className="st-shape f-red-deep" x={182} y={120} width={12} height={26} rx={5} />
        <rect className="st-shape f-red-deep" x={306} y={120} width={12} height={26} rx={5} />
        <path className="st-detail" d="M 250 104 V 84" />
        <circle className="st-shape f-red mv-bulb" cx={250} cy={76} r={10} />
      </g>
      <Spark cx={112} cy={170} r={18} className="mv-spark" />
      <Spark cx={394} cy={148} r={14} tone="blue" className="mv-spark mv-spark-late" />
    </g>
  );
}

/**
 * A calendar card with a date tile lifting out: the events sticker.
 *
 * @returns The calendar sticker artwork.
 */
export function CalendarArt() {
  return (
    <g>
      <Plate size={190} tone="tint" />
      <circle className="st-detail" cx={210} cy={132} r={11} />
      <circle className="st-detail" cx={290} cy={132} r={11} />
      <rect className="st-shape f-paper" x={162} y={138} width={176} height={162} rx={15} />
      <path
        className="st-shape f-red"
        d="M 177 138 H 323 A 15 15 0 0 1 338 153 V 174 H 162 V 153 A 15 15 0 0 1 177 138 Z"
      />
      <path
        className="st-detail st-yellow-stroke"
        d="M 186 160 H 214 M 238 160 H 266 M 290 160 H 318"
      />
      <rect className="st-shape f-tint" x={182} y={192} width={28} height={22} rx={5} />
      <rect className="st-shape f-tint" x={222} y={192} width={28} height={22} rx={5} />
      <rect className="st-shape f-tint" x={262} y={192} width={28} height={22} rx={5} />
      <rect className="st-shape f-tint" x={182} y={232} width={28} height={22} rx={5} />
      <rect className="st-shape f-tint" x={222} y={232} width={28} height={22} rx={5} />
      <rect className="st-shape f-tint" x={262} y={232} width={28} height={22} rx={5} />
      <rect className="st-shape f-tint" x={182} y={272} width={28} height={22} rx={5} />
      <g className="mv-date">
        <rect className="st-shape f-yellow" x={276} y={214} width={52} height={52} rx={10} />
        <Spark cx={302} cy={240} r={16} tone="red" />
      </g>
      <Spark cx={146} cy={252} r={16} tone="blue" className="mv-spark" />
    </g>
  );
}

/**
 * A notebook and pen: the journal sticker.
 *
 * @returns The notebook sticker artwork.
 */
export function NotebookArt() {
  return (
    <g>
      <Plate size={190} tone="tint" />
      <rect className="st-shape f-blue" x={166} y={166} width={168} height={150} rx={13} />
      <rect className="st-shape f-paper" x={180} y={174} width={142} height={130} rx={7} />
      <circle className="st-shape f-tint-deep" cx={172} cy={192} r={8} />
      <circle className="st-shape f-tint-deep" cx={172} cy={222} r={8} />
      <circle className="st-shape f-tint-deep" cx={172} cy={252} r={8} />
      <circle className="st-shape f-tint-deep" cx={172} cy={282} r={8} />
      <path className="st-detail" d="M 196 204 H 296 M 196 226 H 280" />
      <path className="st-detail st-red-stroke mv-ink" d="M 196 268 Q 232 256 264 270 T 306 258" />
      <g className="mv-pen">
        <rect
          className="st-shape f-red"
          x={302}
          y={146}
          width={16}
          height={92}
          rx={8}
          transform="rotate(38 310 192)"
        />
        <path
          className="st-shape f-ink"
          d="M 326 214 L 340 244 L 312 232 Z"
          transform="rotate(-6 326 230)"
        />
      </g>
      <g className="mv-spark">
        <Spark cx={350} cy={124} r={22} />
      </g>
    </g>
  );
}

/**
 * Mini atom sticker for floating accents.
 *
 * @returns The atom sticker artwork.
 */
export function AtomArt() {
  return (
    <g>
      <g className="mv-orbit">
        <ellipse className="st-detail st-blue-stroke" cx={250} cy={250} rx={150} ry={60} />
        <ellipse
          className="st-detail st-blue-stroke"
          cx={250}
          cy={250}
          rx={150}
          ry={60}
          transform="rotate(60 250 250)"
        />
        <ellipse
          className="st-detail st-blue-stroke"
          cx={250}
          cy={250}
          rx={150}
          ry={60}
          transform="rotate(120 250 250)"
        />
      </g>
      <circle className="st-shape f-red" cx={250} cy={250} r={44} />
      <Spark cx={372} cy={158} r={26} />
    </g>
  );
}

/**
 * Mini sparkle sticker for floating accents.
 *
 * @returns The spark sticker artwork.
 */
export function SparkArt() {
  return (
    <g>
      <Spark cx={250} cy={250} r={92} className="mv-spark" />
      <Spark cx={374} cy={170} r={34} tone="red" className="mv-spark mv-spark-late" />
      <Spark cx={136} cy={344} r={26} tone="blue" />
    </g>
  );
}
