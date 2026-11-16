import type { ThumbnailProps } from '@/types/post';

import { cn } from '@/contents/common/cn';

import { useFollowMouse } from '../../common/use-follow-mouse';
import GitLogo from './assets/git-logo.png';
import Popcat from './assets/popcat.webp';

export function Thumbnail({ isHover, className, ...rest }: ThumbnailProps) {
  const ref = useFollowMouse();

  return (
    <div
      ref={ref}
      className={cn(
        'filter-noisy @container relative flex aspect-3/2! max-h-full max-w-full flex-col items-center justify-center bg-background',
        className,
      )}
      {...rest}
    >
      <div className="absolute top-[45%] left-[4%] flex w-[48%] translate-x-[calc(-0.7*var(--mouse-x,0))] translate-y-[calc(-1*var(--mouse-y,0))] items-center justify-center">
        <img width="92%" height="auto" src={Popcat} loading="lazy" alt="" />
      </div>

      <div className="absolute top-[45%] left-[44%] flex w-[56%] animate-wiggle items-center justify-center">
        <img width="92%" height="auto" src={GitLogo} loading="lazy" alt="" />
      </div>

      <div className="absolute top-[22%] left-[6%] flex items-center justify-center font-mono text-[6.5cqw] font-bold">
        i can haz 2 accounts?
      </div>

      {isHover && (
        <div className="absolute top-[70%] right-[5%] flex items-center justify-center font-mono text-[5.5cqw] font-bold whitespace-nowrap">
          not rly (read the post) 😉
        </div>
      )}
    </div>
  );
}
