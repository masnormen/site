import { Link } from '@tanstack/react-router';
import { useHover } from '@uidotdev/usehooks';

import type { ThumbnailProps } from '@/types/post';

import { Chip } from '@/components/posts/chip';
import { ThumbnailDisplay } from '@/components/posts/thumbnail-display';
import { useThumbTransition } from '@/hooks/use-thumb-transition';
import { cn } from '@/utils/cn';

export interface BlogCardProps {
  Thumbnail: React.FC<ThumbnailProps> | string | null;
  title: string;
  description?: string;
  date?: string;
  tags?: string[];
  slug: string;
  className?: string;
  nth?: number;
  variant?: 'card' | 'tile' | 'lead';
}

export function BlogCard({
  Thumbnail,
  title,
  description,
  date,
  tags = [],
  slug,
  className,
  nth = 0,
  variant = 'card',
}: BlogCardProps) {
  const [ref, isHover] = useHover<HTMLElement>();
  const { thumbStyle, markThumb } = useThumbTransition(slug, 'blog');
  const isLead = variant === 'lead';
  const isTile = variant === 'tile';

  const chips = tags.map((tag) => (
    <Chip
      label={tag}
      key={tag}
      className="transition-colors duration-200 group-hover:bg-xblue group-hover:text-white"
    />
  ));

  const thumbnail = !!Thumbnail && (
    <ThumbnailDisplay
      Thumbnail={Thumbnail}
      isHover={isHover}
      withOrnaments
      loading="lazy"
      style={thumbStyle}
      className={cn(
        'm-0 transition-[scale,rotate] [--thumb-r:20%]',
        isLead && 'size-35 sm:size-46',
        variant === 'card' && 'size-14 sm:size-32',
        isTile && ['size-14 sm:size-21 sm:group-hover:rotate-0', nth % 2 ? 'sm:rotate-4' : 'sm:-rotate-4'],
      )}
    />
  );

  return (
    <Link
      to="/$contentType/$slug"
      params={{
        contentType: 'blog',
        slug,
      }}
      className={cn(
        'group/hit transition-[scale] duration-160 ease-out active:scale-98',
        isLead && 'mb-3 sm:mb-0 lg:row-span-3',
        className,
      )}
      onClick={markThumb}
      aria-label={title}
    >
      {isLead ? (
        <article
          ref={ref}
          className="group flex h-full flex-col gap-5 rounded-[30px] bg-xbg pb-6 transition-[scale,background-color] duration-200 ease-out sm:gap-6 sm:rounded-cxl sm:pb-7 sm:group-hover/hit:scale-99 sm:group-hover/hit:bg-xarrow"
        >
          {!!thumbnail && (
            <div className="flex justify-center rounded-t-[inherit] bg-xyellow/25 pt-6.5 pb-5">{thumbnail}</div>
          )}
          <header className="grid gap-2 px-5.5 sm:px-7">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <time className="text-xs font-bold" dateTime={date}>
                {date}
              </time>
              {chips}
            </div>
            <h1 className="line-clamp-3 font-title text-lg leading-[1.2] font-semibold text-pretty sm:text-[21px]">
              {title}
            </h1>
            <p className="line-clamp-2 text-sm text-xghoststroke">{description}</p>
          </header>
        </article>
      ) : (
        <article
          ref={ref}
          className={cn(
            'group grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3.5 rounded-[20px] px-3 py-2.5 transition-[scale,background-color] duration-200 ease-out group-hover/hit:bg-xbg sm:bg-xbg sm:group-hover/hit:scale-99 sm:group-hover/hit:bg-xarrow',
            isTile
              ? 'sm:gap-5 sm:rounded-[28px] sm:py-3.5 sm:pr-5 sm:pl-5.5'
              : 'sm:gap-5.5 sm:rounded-[32px] sm:py-4.5 sm:pr-5.5 sm:pl-6.5',
          )}
        >
          {thumbnail}
          <header className="grid gap-1.5 sm:gap-2">
            <h1
              className={cn(
                'line-clamp-2 font-title text-sm leading-[1.3] font-semibold text-pretty sm:leading-[1.25]',
                isTile ? 'sm:text-[15px]' : 'sm:line-clamp-3 sm:text-base',
              )}
            >
              {title}
            </h1>
            {!isTile && (
              <p className="hidden text-[13px] leading-[1.45] text-xghoststroke sm:line-clamp-2">{description}</p>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <time className="font-mono text-xs text-xghoststroke sm:font-main sm:text-xstroke" dateTime={date}>
                {date}
              </time>
              {chips}
            </div>
          </header>
        </article>
      )}
    </Link>
  );
}
