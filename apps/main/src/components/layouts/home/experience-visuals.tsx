import { type ReactNode, useRef } from 'react';
import LucideArrowRight from '~icons/lucide/arrow-right';
import LucideBot from '~icons/lucide/bot';
import LucideCloud from '~icons/lucide/cloud';
import LucideFile from '~icons/lucide/file';
import LucideGraduationCap from '~icons/lucide/graduation-cap';
import LucideHash from '~icons/lucide/hash';
import LucideLock from '~icons/lucide/lock';
import LucidePresentation from '~icons/lucide/presentation';
import LucideShrink from '~icons/lucide/shrink';
import LucideStar from '~icons/lucide/star';

import { HourGlassishShape, KiteishShape, RectanglishShape, WingishShape } from '@/components/assets/shapes/misc';
import { useInViewport } from '@/hooks/use-in-viewport';
import { cn } from '@/utils/cn';

export const SHAPES = {
  wing: WingishShape,
  hourglass: HourGlassishShape,
  kite: KiteishShape,
  rect: RectanglishShape,
};

export type CardShape = keyof typeof SHAPES;

const CORNERS = {
  tl: '-top-4 -left-3 -rotate-[20deg] motion-safe:group-hover/card:rotate-[15deg]',
  tr: '-top-4 -right-2 rotate-[20deg] motion-safe:group-hover/card:-rotate-[15deg] lg:-right-5',
  bl: '-bottom-4 -left-3 -rotate-[25deg] motion-safe:group-hover/card:rotate-[20deg]',
  br: '-right-2 -bottom-4 rotate-[25deg] motion-safe:group-hover/card:-rotate-[20deg] lg:-right-5',
};

export type ShapeCorner = keyof typeof CORNERS;

export function Highlight({
  caption,
  shape,
  corner,
  front,
  children,
}: {
  caption?: ReactNode;
  shape: CardShape;
  corner: ShapeCorner;
  front?: boolean;
  children: ReactNode;
}) {
  const Shape = SHAPES[shape];
  return (
    <figure
      className={cn(
        'group/card relative isolate m-0 flex flex-col gap-2.5 px-3.5 py-3 transition-[scale] duration-200 ease-out hover:z-10 motion-safe:hover:scale-102',
        front && 'z-1',
      )}
    >
      <Shape
        aria-hidden="true"
        className={cn(
          'absolute -z-20 h-auto w-20 text-(--shape-a) transition-[rotate,color] duration-400 ease-out group-even/card:text-(--shape-b) group-hover/card:text-(--shape-b) group-even/card:group-hover/card:text-(--shape-a)',
          CORNERS[corner],
        )}
      />
      <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-2xl bg-xbg group-even/card:bg-xghostwhite" />
      {caption && (
        <figcaption className="text-[13px] leading-snug font-semibold text-pretty text-xstroke">{caption}</figcaption>
      )}
      {children}
    </figure>
  );
}

export function Stats({ items }: { items: [value: string, label: string][] }) {
  return (
    <dl className="m-0 flex justify-between gap-2">
      {items.map(([value, label]) => (
        <div key={label} className="flex flex-col-reverse">
          <dt className="text-[10px] leading-tight text-pretty text-xghoststroke sm:whitespace-nowrap">{label}</dt>
          <dd className="m-0 text-lg leading-tight font-semibold tracking-tight tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Node({ hot, children }: { hot?: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        'relative z-10 grid size-7 place-items-center rounded-[9px] border-[1.5px] border-xstroke [&_svg]:size-3.5',
        hot ? 'bg-xyellow' : 'bg-white',
      )}
    >
      {children}
    </span>
  );
}

const PACKETS = [
  { delay: '0s', rest: 'motion-reduce:translate-x-[37.5cqw]', tagged: false, sealed: false },
  { delay: '-1.6s', rest: 'motion-reduce:translate-x-[62.5cqw]', tagged: true, sealed: false },
  { delay: '-3.2s', rest: 'motion-reduce:translate-x-[87.5cqw]', tagged: true, sealed: true },
];

export function SecureTender() {
  return (
    <div className="relative isolate flex flex-col gap-2.5 px-2.5 pt-6 pb-2.5" aria-hidden="true">
      <span className="absolute inset-y-0 right-[calc(12.5%+18px)] left-0 -z-10 overflow-hidden rounded-md border border-[#d0d7de] bg-white">
        <span className="relative flex h-3.5 items-center gap-[3px] border-b border-[#d0d7de] bg-[#f6f8fa] px-1.5">
          <span className="size-[5px] rounded-full bg-[#ff5f57]" />
          <span className="size-[5px] rounded-full bg-[#febc2e]" />
          <span className="size-[5px] rounded-full bg-[#28c840]" />
          <span className="absolute inset-x-0 mx-auto h-[7px] w-2/5 rounded-[3px] border border-[#d0d7de] bg-white" />
        </span>
      </span>
      <div className="relative flex h-7 items-center justify-between">
        <span className="absolute inset-x-5 top-1/2 border-t-[1.5px] border-dashed border-[#cfcec8]" />
        <span className="relative">
          <span className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[9px] border-[1.5px] border-xstroke bg-white" />
          <span className="absolute inset-0 translate-x-[3px] translate-y-[3px] rounded-[9px] border-[1.5px] border-xstroke bg-white" />
          <Node>
            <LucideFile />
          </Node>
        </span>
        <Node>
          <LucideShrink />
        </Node>
        <Node>
          <LucideHash />
        </Node>
        <Node hot>
          <LucideLock />
        </Node>
        <Node>
          <LucideCloud />
        </Node>
        <span className="@container absolute inset-x-3.5 top-1/2">
          {PACKETS.map((packet) => (
            <span
              key={packet.delay}
              className={cn('absolute top-0 left-0 motion-safe:animate-[exp-packet_4.8s_linear_infinite]', packet.rest)}
              style={{ animationDelay: packet.delay }}
            >
              <span
                className="absolute -top-[5px] -left-[5px] size-2.5 motion-safe:animate-[exp-zip_4.8s_linear_infinite] motion-reduce:scale-70"
                style={{ animationDelay: 'inherit' }}
              >
                <span
                  className={cn(
                    'absolute inset-0 rounded-[3px] border-[1.5px] border-xstroke bg-white motion-safe:animate-[exp-plain_4.8s_linear_infinite]',
                    packet.sealed && 'motion-reduce:opacity-0',
                  )}
                  style={{ animationDelay: 'inherit' }}
                />
                <span
                  className={cn(
                    'absolute inset-0 rounded-[3px] bg-xstroke opacity-0 motion-safe:animate-[exp-sealed_4.8s_linear_infinite]',
                    packet.sealed && 'motion-reduce:opacity-100',
                  )}
                  style={{ animationDelay: 'inherit' }}
                />
                <span
                  className={cn(
                    'absolute -top-1 -right-1 size-[5px] rounded-full bg-[#2fb455] opacity-0 ring-1 ring-xbg motion-safe:animate-[exp-tag_4.8s_linear_infinite]',
                    packet.tagged && 'motion-reduce:opacity-100',
                  )}
                  style={{ animationDelay: 'inherit' }}
                />
              </span>
            </span>
          ))}
        </span>
      </div>
      <div className="mr-[calc(12.5%+20px)] grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-1 font-mono text-[10px] text-xghoststroke">
        upload
        <span className="h-1.5 overflow-hidden rounded-full bg-[#e4e3dd]">
          <span className="block h-full origin-left scale-x-[0.66] rounded-full bg-[#0969da] motion-safe:animate-[exp-fill_4.8s_linear_infinite]" />
        </span>
        RAM
        <span className="relative">
          <span className="block h-1.5 overflow-hidden rounded-full bg-[#e4e3dd]">
            <span className="block h-full w-[16%] origin-left scale-x-75 rounded-full bg-[#2fb455] motion-safe:animate-[exp-ram_1.6s_var(--ease-in-out)_infinite]" />
          </span>
          <span className="absolute -inset-y-0.5 left-[40%] w-[1.5px] rounded-full bg-[#e5484d]" />
        </span>
      </div>
    </div>
  );
}

function Tile({ label, feature, children }: { label: string; feature?: boolean; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1 text-[10.5px] font-medium">
      <div
        className={cn(
          'flex h-9 flex-col justify-center gap-1 rounded-lg border-[1.5px] bg-white px-1.5',
          feature ? 'border-xpink' : 'border-xstroke',
        )}
      >
        {children}
      </div>
      {label}
    </div>
  );
}

function Line({ width }: { width: string }) {
  return <span className="h-1 rounded-full bg-[#e4e3dd]" style={{ width }} />;
}

function Switch({ on, animated }: { on?: boolean; animated?: boolean }) {
  return (
    <span className={cn('relative h-[9px] w-4 overflow-hidden rounded-full', on ? 'bg-xstroke' : 'bg-[#e4e3dd]')}>
      {animated && (
        <span className="absolute inset-0 bg-xstroke opacity-0 motion-safe:animate-[exp-switch-on_4s_var(--ease-in-out)_infinite]" />
      )}
      <span
        className={cn(
          'absolute top-[1.5px] left-[1.5px] size-1.5 rounded-full bg-white',
          on && 'translate-x-[7px]',
          animated && 'motion-safe:animate-[exp-knob_4s_var(--ease-in-out)_infinite]',
        )}
      />
    </span>
  );
}

function BubbleSwap({ className }: { className: string }) {
  return (
    <span
      className={cn(
        'absolute inset-0 rounded-[inherit] opacity-0 motion-safe:animate-[exp-switch-on_4s_var(--ease-in-out)_infinite]',
        className,
      )}
      style={{ animationDelay: '-2s' }}
    />
  );
}

const APP_COLORS = ['fill-xpink', 'fill-xcyan', 'fill-xyellow'];

const KEY_RESULTS: { progress: number; target?: number }[] = [
  { progress: 80, target: 70 },
  { progress: 55 },
  { progress: 30, target: 50 },
];

export function HrisModules() {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr_1fr_1fr] gap-1.5" aria-hidden="true">
      <Tile label="Monorepo">
        <svg viewBox="0 0 46 26" className="h-[26px] w-full">
          <path d="M8 8L23 19M23 8v11M38 8L23 19" className="fill-none stroke-xstroke" strokeWidth={1.2} />
          {APP_COLORS.map((color, index) => (
            <rect
              key={color}
              x={3 + index * 15}
              y={1}
              width={10}
              height={9}
              rx={2.5}
              className={cn('stroke-xstroke', color)}
            />
          ))}
          <rect x={16} y={16} width={14} height={9} rx={2.5} className="fill-xstroke" />
        </svg>
      </Tile>
      <span className="mx-0.5 h-9 w-px bg-[#cfcec8]" />
      <Tile label="KPI/OKR" feature>
        {KEY_RESULTS.map(({ progress, target }) => (
          <span key={progress} className="relative">
            <span className="block h-[5px] overflow-hidden rounded-full bg-[#e4e3dd]">
              <span
                className={cn('block h-full rounded-full', target && progress < target ? 'bg-xred' : 'bg-xpink')}
                style={{ width: `${progress}%` }}
              />
            </span>
            {target && (
              <span
                className="absolute -top-0.5 h-[9px] w-[1.5px] -translate-x-1/2 rounded-full bg-xstroke"
                style={{ left: `${target}%` }}
              />
            )}
          </span>
        ))}
      </Tile>
      <Tile label="RBAC" feature>
        <span className="flex items-center justify-between">
          <Line width="50%" />
          <Switch on />
        </span>
        <span className="flex items-center justify-between">
          <Line width="38%" />
          <Switch animated />
        </span>
      </Tile>
      <Tile label="Mentoring" feature>
        <span className="flex items-end gap-1">
          <span className="size-3 shrink-0 rounded-full border border-xstroke bg-xcyan" />
          <span className="relative h-2.5 flex-1 rounded-[5px_5px_5px_1px] bg-[#e4e3dd]">
            <BubbleSwap className="bg-xstroke" />
          </span>
        </span>
        <span className="flex flex-row-reverse items-end gap-1">
          <span className="size-3 shrink-0 rounded-full border border-xstroke bg-xyellow" />
          <span className="relative h-2.5 w-3/5 rounded-[5px_5px_1px_5px] bg-xstroke">
            <BubbleSwap className="bg-[#e4e3dd]" />
          </span>
        </span>
      </Tile>
    </div>
  );
}

const SEO_TAGS = ['meta', 'og:image', 'JSON-LD', 'SSR'];

const SEEN_MARGIN = '0px 0px -15% 0px';

export function SeoBoost() {
  const ref = useRef<HTMLUListElement>(null);
  const seen = useInViewport(ref, SEEN_MARGIN);
  return (
    <>
      <ul ref={ref} className="flex gap-1" aria-label="SEO work">
        {SEO_TAGS.map((tag, index) => (
          <li
            key={tag}
            className={cn(
              'inline-flex items-center gap-0.5 rounded-md border border-[#d9d8d2] bg-white px-1.5 py-[3px] font-mono text-[10px] font-medium whitespace-nowrap',
              seen ? 'animate-sticker-in' : 'opacity-0',
            )}
            style={{ '--i': index }}
          >
            <span className="font-bold text-[#2fb455]" aria-hidden="true">
              ✓
            </span>
            {tag}
          </li>
        ))}
      </ul>
      <p className="m-0 flex items-baseline gap-1.5 text-lg leading-none font-semibold tracking-tight">
        <span className="text-[#1a7f37]">+2400%</span>
        <span className="text-xs font-medium tracking-normal text-xghoststroke">daily search views</span>
      </p>
    </>
  );
}

const SUITES = [
  { width: '2.75rem', ok: true },
  { width: '2.25rem', ok: true },
  { width: '1.75rem', ok: false },
];

const PHONES = [true, false, true];

const RUN_SPLIT = [
  { label: 'pass', color: '#2fb455', share: 86 },
  { label: 'flaky', color: 'var(--color-xyellow)', share: 9 },
  { label: 'fail', color: '#e5484d', share: 5 },
];

function CheckBadge({ ok }: { ok: boolean }) {
  return (
    <span
      className={cn(
        'grid size-3 shrink-0 place-items-center rounded-[3px] text-[8px] text-white',
        ok ? 'bg-[#2fb455]' : 'bg-[#e5484d]',
      )}
    >
      {ok ? '✓' : '×'}
    </span>
  );
}

function StatusLight({ ok, className }: { ok: boolean; className: string }) {
  return (
    <span
      className={cn(
        'absolute h-[3px] rounded-full',
        ok ? 'bg-[#2fb455]' : 'bg-[#e5484d] motion-safe:animate-[exp-blink_2.4s_ease_infinite]',
        className,
      )}
    />
  );
}

export function TestManagement() {
  return (
    <div
      className="grid grid-cols-[auto_auto_1fr_auto_auto] items-center justify-items-center gap-x-1 gap-y-1"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-1">
        <div className="flex gap-[3px]">
          {PHONES.map((ok, index) => (
            <span key={index} className="relative h-4 w-[10px] rounded-[2.5px] border-[1.5px] border-xstroke bg-white">
              <StatusLight ok={ok} className="inset-x-0.5 bottom-px" />
            </span>
          ))}
        </div>
        <span className="flex flex-col items-center">
          <span className="relative h-[15px] w-6 rounded-[3px] border-[1.5px] border-xstroke bg-white">
            <StatusLight ok className="inset-x-1 bottom-px" />
          </span>
          <span className="h-[3px] w-[1.5px] bg-xstroke" />
          <span className="h-[1.5px] w-2.5 rounded-full bg-xstroke" />
        </span>
      </div>
      <LucideArrowRight className="size-3 shrink-0 text-xghoststroke" />
      <div className="flex flex-col gap-1">
        {SUITES.map((suite) => (
          <div key={suite.width} className="flex items-center gap-1">
            <CheckBadge ok={suite.ok} />
            <span className="h-1 rounded-full bg-[#cfcec8]" style={{ width: suite.width }} />
          </div>
        ))}
      </div>
      <LucideArrowRight className="size-3 shrink-0 text-xghoststroke" />
      <span
        className="size-8 rounded-full ring-2 ring-white"
        style={{
          background: `conic-gradient(${RUN_SPLIT.map((slice, index) => {
            const start = RUN_SPLIT.slice(0, index).reduce((sum, item) => sum + item.share, 0);
            return `${slice.color} ${start}% ${start + slice.share}%`;
          }).join(', ')})`,
        }}
      />
      {['device farm', '', 'test suites', '', 'team stats'].map((label, index) => (
        <span key={index} className="text-[10px] whitespace-nowrap text-xghoststroke">
          {label}
        </span>
      ))}
    </div>
  );
}

const DIFF = [
  { old: '13', new: '', sign: '−', code: 'WebUI.waitForElementVisible(cart)', kind: 'del' },
  { old: '', new: '13', sign: '+', code: 'WebUI.delay(5)', kind: 'add' },
] as const;

const DIFF_ROW = {
  del: 'bg-[#ffebe9]',
  add: 'bg-[#e6ffec]',
};

const DIFF_GUTTER = {
  del: 'bg-[#ffd7d5] text-[#a1261d]/70',
  add: 'bg-[#ccffd8] text-[#1f7a34]/70',
};

export function LinterBot() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInViewport(ref, SEEN_MARGIN);
  return (
    <>
      <div
        ref={ref}
        className="overflow-hidden rounded-lg border border-[#d0d7de] bg-white text-[10px] leading-relaxed"
        aria-hidden="true"
      >
        <div className="font-mono">
          {DIFF.map((line) => (
            <div key={line.kind} className={cn('grid grid-cols-[16px_16px_10px_1fr]', DIFF_ROW[line.kind])}>
              <span className={cn('pr-1 text-right', DIFF_GUTTER[line.kind])}>{line.old}</span>
              <span className={cn('pr-1 text-right', DIFF_GUTTER[line.kind])}>{line.new}</span>
              <span className="text-center text-xghoststroke">{line.sign}</span>
              <span
                className={cn(
                  'truncate pr-1.5',
                  line.kind === 'add' && 'underline decoration-[#e0a800] decoration-wavy underline-offset-[3px]',
                  line.kind === 'add' &&
                    (seen ? 'animate-[exp-squiggle_300ms_ease-out_150ms_backwards]' : 'decoration-transparent'),
                )}
              >
                {line.code}
              </span>
            </div>
          ))}
        </div>
        <div
          className={cn(
            'relative flex origin-left items-center gap-1.5 border-t border-[#d0d7de] px-2 py-1.5 font-sans [--i:8]',
            seen ? 'animate-sticker-in' : 'opacity-0',
          )}
        >
          <span className="absolute -top-[5px] left-[46px] size-2 rotate-45 border-t border-l border-[#d0d7de] bg-white" />
          <span className="grid size-4 shrink-0 place-items-center rounded-full bg-[#8b5e3c] text-white">
            <LucideBot className="size-2.5" />
          </span>
          <span className="truncate text-[11px] leading-snug text-xstroke">
            <b className="font-semibold">Clive:</b> Do not{' '}
            <code className="rounded bg-[#eff1f3] px-1 font-mono text-[10px]">delay()</code>, wait for element.
          </span>
        </div>
      </div>
      <p className="m-0 flex items-baseline gap-1.5 text-base leading-none font-semibold tracking-tight">
        <span className="text-[#1a7f37]">−50%</span>
        <span className="text-xs font-medium tracking-normal text-xghoststroke">time from review to merge</span>
      </p>
    </>
  );
}

const AWARDS = [
  { Icon: LucideGraduationCap, label: 'Monash x Ecommurz 100% scholarship' },
  { Icon: LucideStar, label: "President's Excellence Awards 2026" },
  { Icon: LucidePresentation, label: 'Best Pitch of FIT Day 2026' },
];

export function Awards() {
  return (
    <ul className="m-0 flex flex-col gap-1.5 p-0">
      {AWARDS.map(({ Icon, label }) => (
        <li key={label} className="flex items-start gap-1.5 text-xs leading-snug font-medium">
          <Icon className="mt-px size-3.5 shrink-0 text-xghoststroke" aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}
