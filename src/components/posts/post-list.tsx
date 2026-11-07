import dayjs from 'dayjs';
import { use } from 'react';

import type { Post } from '@/types/post';

import { BlogCard } from '@/components/posts/blog-card';
import { cn } from '@/utils/cn';
import { loadThumbnails } from '@/utils/post-modules';

export function PostList({
  posts,
  featured = false,
  children,
}: {
  posts: Post[];
  featured?: boolean;
  children?: React.ReactNode;
}) {
  const thumbnails = use(loadThumbnails('blog'));
  // The lead spans three rows beside tiles 1-3, so tiles pair up from index 4 and an unpaired last one spans both columns.
  const isOrphanTile = (i: number) => featured && i === posts.length - 1 && i >= 4 && i % 2 === 0;

  return (
    <div
      data-testid="bloglist"
      className={cn(
        'relative mx-auto grid w-full max-w-4xl grid-cols-1 gap-1 sm:gap-4',
        featured ? 'lg:grid-cols-[1.05fr_1fr] lg:gap-3.5' : 'lg:grid-cols-2',
      )}
    >
      {posts.map((post, i) => (
        <BlogCard
          key={post.slug}
          slug={post.slug}
          title={post.title}
          description={post.description}
          date={dayjs(post.createdAt).format('MMM DD, YYYY')}
          tags={post.tags}
          Thumbnail={thumbnails[post.slug] ?? null}
          nth={i}
          variant={featured ? (i === 0 ? 'lead' : 'tile') : 'card'}
          className={cn(isOrphanTile(i) && 'lg:col-span-2')}
        />
      ))}
      {children}
    </div>
  );
}
