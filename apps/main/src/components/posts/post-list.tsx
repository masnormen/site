import dayjs from 'dayjs';
import { use } from 'react';

import type { Post } from '@/types/post';

import { BlogCard } from '@/components/posts/blog-card';
import { MorePostsTile } from '@/components/posts/more-posts-tile';
import { cn } from '@/utils/cn';
import { loadThumbnails } from '@/utils/post-modules';

const FEATURED_POSTS = 7;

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
  // The lead spans three rows beside tiles 1-3, so an odd count of later tiles leaves the last slot for the More tile.
  const shown = featured ? posts.slice(0, FEATURED_POSTS) : posts;

  return (
    <div
      data-testid="bloglist"
      className={cn(
        'relative mx-auto grid w-full max-w-4xl grid-cols-1 gap-1 sm:gap-4',
        featured ? 'lg:auto-rows-fr lg:grid-cols-[1.05fr_1fr] lg:gap-3.5' : 'lg:grid-cols-2',
      )}
    >
      {shown.map((post, i) => (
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
        />
      ))}
      {featured && (
        <MorePostsTile hiddenCount={posts.length - shown.length} />
      )}
      {children}
    </div>
  );
}
