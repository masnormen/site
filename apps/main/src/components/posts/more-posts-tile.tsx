import { Link } from '@tanstack/react-router';

import { cn } from '@/utils/cn';

const INK = '#1d1d1d';

const PAPERS = [
  { year: '2021', fill: '#84def9', rest: 'rotate-[-8deg]', open: 'group-hover:-translate-y-[14%] group-hover:rotate-[-14deg]' },
  { year: '2024', fill: '#ff8fca', rest: 'rotate-[5deg]', open: 'group-hover:-translate-y-[20%] group-hover:rotate-[9deg]' },
  { year: '2026', fill: '#f9fafb', rest: 'rotate-0', open: 'group-hover:-translate-y-[26%]' },
];

function FolderVisual() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 84 84"
      className="size-full overflow-visible"
      fill="none"
      stroke={INK}
      strokeWidth="2.5"
      strokeLinejoin="round"
    >
      <path d="M8,24 L30,24 L36,30 L76,30 Q78,30 78,32 L78,74 L6,74 L6,26 Q6,24 8,24 Z" fill="#e0a92a" />
      {PAPERS.map(({ year, fill, rest, open }) => (
        <g
          key={year}
          className={cn('transition-[rotate,translate] duration-300 ease-out', rest, open)}
          style={{ transformBox: 'view-box', transformOrigin: '42px 70px' }}
        >
          <rect x="17" y="18" width="50" height="40" rx="3" fill={fill} />
          <text
            x="25"
            y="31"
            fontSize="9"
            fontWeight="bold"
            fontFamily="var(--font-mono), monospace"
            fill={INK}
            stroke="none"
          >
            {year}
          </text>
        </g>
      ))}
      <g
        className="transition-[scale] duration-300 ease-out group-hover:scale-y-[0.88]"
        style={{ transformBox: 'view-box', transformOrigin: '42px 74px' }}
      >
        <path d="M4,40 L80,40 L76,74 L8,74 Z" fill="#ffcb41" />
      </g>
    </svg>
  );
}

export function MorePostsTile({ hiddenCount }: { hiddenCount: number }) {
  return (
    <Link
      to="/$contentType"
      params={{ contentType: 'blog' }}
      className="group/hit transition-[scale] duration-160 ease-out active:scale-98"
      aria-label="All posts"
    >
      <article className="group grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3.5 rounded-[20px] px-3 py-2.5 transition-[scale,background-color] duration-200 ease-out group-hover/hit:bg-xbg sm:gap-5 sm:rounded-[28px] sm:bg-xbg sm:py-3.5 sm:pr-5 sm:pl-5.5 sm:group-hover/hit:scale-99 sm:group-hover/hit:bg-xarrow">
        <div className="size-14 sm:size-21">
          <FolderVisual />
        </div>
        <header className="grid gap-1.5 sm:gap-2">
          <h1 className="font-title text-sm leading-[1.3] font-semibold sm:text-[15px] sm:leading-[1.25]">More posts</h1>
          <p className="flex items-center gap-1.5 text-xs">
            {hiddenCount > 0 ? `+${hiddenCount} more in the archive` : 'Browse all posts'}
            <span className="transition-transform duration-200 ease-out group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </p>
        </header>
      </article>
    </Link>
  );
}
