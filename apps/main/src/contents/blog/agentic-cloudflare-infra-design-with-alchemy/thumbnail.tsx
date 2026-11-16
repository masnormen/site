import type { ThumbnailProps } from '@/types/post';

import { cn } from '@/contents/common/cn';

const INK = '#1d1d1d';
const PAPER = '#f9fafb';
const ORANGE = '#f38020';
const ORANGE_LIGHT = '#faae40';
const YELLOW = '#ffcb41';
const ADDED = '#7fd68f';
const FILES = '#84def9';
const MUTED = '#8b949e';
const PLACEHOLDER = '#9a968c';
const TERMINAL = '#0b0d0f';
const MONO = 'var(--font-mono), monospace';
const EASE = 'ease-[cubic-bezier(0.23,1,0.32,1)]';

const Mono = ({
  x,
  y,
  size,
  fill = INK,
  anchor = 'middle',
  children,
}: {
  x: number;
  y: number;
  size: number;
  fill?: string;
  anchor?: 'start' | 'middle';
  children: React.ReactNode;
}) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fontSize={size}
    fontWeight="bold"
    fontFamily={MONO}
    fill={fill}
    stroke="none"
    xmlSpace="preserve"
  >
    {children}
  </text>
);

const Cylinder = ({ cx, top, fill, dashed }: { cx: number; top: number; fill?: string; dashed?: boolean }) => (
  <g strokeWidth="2" strokeDasharray={dashed ? '3.5 3' : undefined} stroke={dashed ? PLACEHOLDER : INK}>
    <path
      d={`M${cx - 15},${top + 4} L${cx - 15},${top + 20} Q${cx},${top + 26} ${cx + 15},${top + 20} L${cx + 15},${top + 4}`}
      fill={fill ?? 'none'}
    />
    <ellipse cx={cx} cy={top + 4} rx="15" ry="4" fill={fill ?? 'none'} />
    {!dashed && (
      <Mono x={cx} y={top + 18.5} size={8.5}>
        R2
      </Mono>
    )}
  </g>
);

const Reveal = ({
  show,
  delay,
  origin,
  children,
}: {
  show: boolean;
  delay: string;
  origin: string;
  children: React.ReactNode;
}) => (
  <g
    className={cn('transition-[opacity,scale] duration-300', EASE, show ? delay : 'delay-0')}
    style={{ opacity: show ? 1 : 0, scale: show ? '1' : '0.85', transformBox: 'view-box', transformOrigin: origin }}
  >
    {children}
  </g>
);

const Chevron = ({ y }: { y: number }) => <path d={`M94,${y} L100,${y + 5} L106,${y}`} strokeWidth="2.5" stroke="#b9b6ad" />;

const Box = ({
  x,
  y,
  w,
  fill,
  label,
  size,
  color = INK,
}: {
  x: number;
  y: number;
  w: number;
  fill: string;
  label: string;
  size: number;
  color?: string;
}) => (
  <g>
    <rect x={x} y={y} width={w} height="18" rx="4" fill={fill} strokeWidth="2" />
    <Mono x={x + w / 2} y={y + 12.3} size={size} fill={color}>
      {label}
    </Mono>
  </g>
);

export function Thumbnail({ isHover, className, ...rest }: ThumbnailProps) {
  return (
    <div className={cn('@container relative flex h-full w-full bg-[#f6f5f1]', className)} {...rest}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 200"
        className="h-full w-full"
        fill="none"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="20" y="18" width="160" height="28" rx="7" fill={TERMINAL} stroke="#6b7280" strokeWidth="1.5" />
        <Mono x={30} y={36} size={10} anchor="start" fill={MUTED}>
          {'>'}
        </Mono>
        <Mono x={42} y={36} size={10} anchor="start" fill={PAPER}>
          add an exports bucket
        </Mono>
        <rect
          x="171"
          y="26"
          width="5.5"
          height="12"
          fill={PAPER}
          stroke="none"
          className={cn(!isHover && 'motion-safe:animate-pulse')}
          style={{ opacity: isHover ? 0 : 1 }}
        />
        <Chevron y={50} />

        <rect x="20" y="60" width="160" height="44" rx="8" fill={TERMINAL} strokeWidth="2" />
        <Mono x={38} y={77.4} size={9.5} anchor="start" fill={MUTED}>
          Hyperdrive("db")
        </Mono>
        <rect x="144" y="67.5" width="28" height="12" rx="6" fill="#2a2f35" stroke="none" />
        <Mono x={158} y={76} size={7} fill={ORANGE}>
          agent
        </Mono>
        <rect
          x="22"
          y="83.5"
          width="156"
          height="14"
          fill="#1f3a27"
          stroke="none"
          className={cn('transition-opacity duration-300', EASE)}
          style={{ opacity: isHover ? 1 : 0.55 }}
        />
        <Mono x={29} y={93.9} size={9.5} anchor="start" fill={ADDED}>
          +
        </Mono>
        <text x="38" y="93.9" fontSize="9.5" fontWeight="bold" fontFamily={MONO} stroke="none" xmlSpace="preserve">
          <tspan fill={FILES}>R2.Bucket(</tspan>
          <tspan fill={ADDED}>"exports"</tspan>
          <tspan fill={PAPER}>)</tspan>
        </text>
        <Chevron y={108} />

        <g transform="translate(45.6 96) scale(0.85)" stroke="none">
          <path
            fill={ORANGE}
            d="M87.295 89.022c.763-2.617.472-5.015-.8-6.796-1.163-1.635-3.125-2.58-5.488-2.689l-44.737-.581c-.291 0-.545-.145-.691-.363s-.182-.509-.109-.8c.145-.436.581-.763 1.054-.8l45.137-.581c5.342-.254 11.157-4.579 13.192-9.885l2.58-6.723c.109-.291.145-.581.073-.872-2.906-13.158-14.644-22.97-28.672-22.97-12.938 0-23.913 8.359-27.838 19.952a13.35 13.35 0 0 0-9.267-2.58c-6.215.618-11.193 5.597-11.811 11.811-.145 1.599-.036 3.162.327 4.615C10.104 70.051 2 78.337 2 88.549c0 .909.073 1.817.182 2.726a.895.895 0 0 0 .872.763h82.57c.472 0 .909-.327 1.054-.8l.617-2.216z"
          />
          <path
            fill={ORANGE_LIGHT}
            d="M101.542 60.275c-.4 0-.836 0-1.236.036-.291 0-.545.218-.654.509l-1.744 6.069c-.763 2.617-.472 5.015.8 6.796 1.163 1.635 3.125 2.58 5.488 2.689l9.522.581c.291 0 .545.145.691.363.145.218.182.545.109.8-.145.436-.581.763-1.054.8l-9.924.582c-5.379.254-11.157 4.579-13.192 9.885l-.727 1.853c-.145.363.109.727.509.727h34.089c.4 0 .763-.254.872-.654.581-2.108.909-4.325.909-6.614 0-13.447-10.975-24.422-24.458-24.422"
          />
        </g>

        <g strokeWidth="1.75">
          <path d="M70,129 C78,129 72,160 80,160" />
          <path d="M70,171 C76,171 74,166 80,166" />
          <path d="M120,166 C134,166 138,167 150,167" />
          <path d="M120,160 C134,160 138,130 150,130" strokeDasharray="3 3" stroke={PLACEHOLDER} />
          <path
            d="M120,160 C134,160 138,130 150,130"
            pathLength={1}
            strokeDasharray="1"
            className={cn('transition-[stroke-dashoffset,opacity] duration-500', EASE, isHover ? 'delay-100' : 'delay-0')}
            style={{ strokeDashoffset: isHover ? 0 : 1, opacity: isHover ? 1 : 0 }}
          />
        </g>

        <Box x={20} y={120} w={50} fill={PAPER} label="Turnstile" size={7} />
        <Box x={80} y={155} w={40} fill={INK} label="Worker" color={ORANGE} size={7.5} />
        <Box x={20} y={162} w={50} fill={YELLOW} label="Hyperdrive" size={7} />

        <Cylinder cx={165} top={153} fill={FILES} />
        <Cylinder cx={165} top={116} dashed />
        <Reveal show={isHover} delay="delay-[350ms]" origin="165px 128px">
          <Cylinder cx={165} top={116} fill={ADDED} />
        </Reveal>
        <g>
          <rect
            x="112.75"
            y="139"
            width="46"
            height="12"
            rx="6"
            fill={PAPER}
            strokeWidth="1.5"
            stroke={isHover ? INK : PLACEHOLDER}
            strokeDasharray={isHover ? undefined : '2.5 2'}
          />
          <g
            className={cn('transition-opacity duration-200', EASE, isHover ? 'delay-0' : 'delay-[550ms]')}
            style={{ opacity: isHover ? 0 : 1 }}
          >
            <Mono x={135.75} y={147.4} size={6.5} fill={PLACEHOLDER}>
              planned
            </Mono>
          </g>
          <g
            className={cn('transition-opacity duration-200', EASE, isHover ? 'delay-[550ms]' : 'delay-0')}
            style={{ opacity: isHover ? 1 : 0 }}
          >
            <Mono x={135.75} y={147.4} size={6.5} fill="#2f8a43">
              ✓ created
            </Mono>
          </g>
        </g>
      </svg>
    </div>
  );
}
