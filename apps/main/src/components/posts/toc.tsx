import { Link } from '@tanstack/react-router';
import { Fragment } from 'react/jsx-runtime';

import type { InlineNode, Post } from '@/types/post';

import { useMediaQuery } from '@/hooks/use-media-query';
import { Route } from '@/routes/$contentType.$slug';
import { cn } from '@/utils/cn';

function InlineMarkdown({ nodes }: { nodes: InlineNode[] }) {
  return nodes.map((node) => {
    const inner = node.children ? <InlineMarkdown nodes={node.children} /> : node.value;
    if (node.type === 'strong') return <strong key={node.offset}>{inner}</strong>;
    if (node.type === 'emphasis') return <em key={node.offset}>{inner}</em>;
    if (node.type === 'inlineCode')
      return (
        <code key={node.offset} className="font-mono">
          {inner}
        </code>
      );
    return <Fragment key={node.offset}>{inner}</Fragment>;
  });
}

export function TableOfContents({
  post,
  className,
}: {
  post: Pick<Post, 'title' | 'slug' | 'toc'>;
  className?: string;
}) {
  const params = Route.useParams();

  const isLargeScreen = useMediaQuery('(min-width: 1024px)', {
    defaultValue: true,
  });

  return (
    <div className="top-16 sm:sticky lg:mb-16">
      <details
        className={cn(
          'details-animated mt-8 flex flex-col rounded-xl bg-xbg px-5 py-4 transition-[background-color,box-shadow] duration-200 sm:hover:bg-xarrow sm:hover:shadow-2xs lg:mt-16 lg:rounded-l-none lg:rounded-r-cxl lg:py-8',
          '[&[open]_summary]:mb-2',
          className,
        )}
        open={isLargeScreen ? true : undefined}
      >
        <summary className="text-sm font-bold lg:hidden">Table of Contents</summary>
        <div className="block space-y-1 leading-tight">
          {post.toc.map((toc) => (
            <Fragment key={toc.id}>
              <span
                style={{
                  '--indent': `${(toc.level - 1) * 1.25}ch`,
                }}
                className={cn(
                  '-mb-1 inline-flex flex-row gap-2 text-xpink not-last-of-type:mb-1.5',
                  'pl-[var(--indent)]',
                  toc.level === 1 && 'font-semibold',
                )}
              >
                <span className="inline-block select-none">{['▲', '→', '✻', '△', '⬠', '⬡'][toc.level - 1]}</span>
                <div>
                  <Link
                    to="/$contentType/$slug"
                    params={{
                      contentType: params.contentType,
                      slug: post.slug,
                    }}
                    hash={toc.id}
                    preload={false}
                    className="link text-sm break-words"
                  >
                    <InlineMarkdown nodes={toc.nodes} />
                  </Link>
                </div>
              </span>
              <br />
            </Fragment>
          ))}
          <Link
            to="/$contentType/$slug"
            params={{ contentType: params.contentType, slug: post.slug }}
            hash="_top_"
            preload={false}
            className="link mt-1.5 ml-1 hidden text-sm lg:inline-flex"
          >
            ↑ Back to top
          </Link>
        </div>
      </details>

      <section className="hidden p-6 text-sm text-xghoststroke italic lg:block">{post.title}</section>
    </div>
  );
}
