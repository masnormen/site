import { useHover } from '@uidotdev/usehooks';
import { useEffect, useRef } from 'react';

const MAX_SHIFT = 0.065;

export function useFollowMouse<TRef extends HTMLElement = HTMLDivElement>({
  onlyThumbnailHover = false,
}: {
  onlyThumbnailHover?: boolean;
} = {}) {
  const refObj = useRef<TRef>(null);
  const [refCb, isHover] = useHover<TRef>();

  const mergedRef = (node: TRef | null) => {
    refObj.current = node;
    refCb(node);
  };

  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined' || (onlyThumbnailHover && !isHover)) {
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      const node = refObj.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const reach = rect.width * MAX_SHIFT;
      const offset = (pointer: number, center: number, half: number) =>
        Math.max(-1, Math.min(1, (pointer - center) / half)) * reach;

      node.style.setProperty(
        '--mouse-x',
        `${offset(event.clientX, rect.left + rect.width / 2, window.innerWidth / 2)}px`,
      );
      node.style.setProperty(
        '--mouse-y',
        `${offset(event.clientY, rect.top + rect.height / 2, window.innerHeight / 2)}px`,
      );
    };
    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isHover, onlyThumbnailHover]);

  return mergedRef;
}
