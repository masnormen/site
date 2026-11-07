import Comments from '@giscus/react';
import { ClientOnly, createFileRoute, notFound } from '@tanstack/react-router';
import { useRef } from 'react';

import { CrossShape } from '@/components/assets/shapes/ornaments';
import { Footer } from '@/components/layouts/footer';
import { Contact } from '@/components/layouts/home/contact';
import { PageKawung } from '@/components/layouts/page-kawung';
import { PostBody } from '@/components/layouts/post/body';
import { PostHeader } from '@/components/layouts/post/header';
import { Section } from '@/components/layouts/section';
import { useInViewport } from '@/hooks/use-in-viewport';
import { getContentServerFn } from '@/services/posts';
import { loadPost } from '@/utils/post-modules';

import gfmCss from '../styles/gfm.css?inline';
import shikiCss from '../styles/shiki.css?inline';

export const Route = createFileRoute('/$contentType/$slug')({
  component: Post,
  params: {
    parse: (params) => {
      if (params.contentType === 'blog' || params.contentType === 'projects') {
        return params as { contentType: 'blog' | 'projects'; slug: string };
      }
      throw notFound();
    },
  },
  loader: async ({ params }) => {
    const [content] = await Promise.all([
      getContentServerFn({ data: { contentType: params.contentType, slug: params.slug } }),
      loadPost(params.contentType, params.slug),
    ]);
    if (!content) throw notFound();
    return content;
  },
  head: ({ params, loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.title || (params.contentType === 'blog' ? 'Article' : 'Project')} • Nourman Hajar`,
      },
      {
        name: 'description',
        content:
          loaderData?.description ||
          'A blog on software engineering, AI, design, and miscellaneous tech stuff, by Nourman Hajar.',
      },
      {
        property: 'og:title',
        content: `${loaderData?.title || (params.contentType === 'blog' ? 'Article' : 'Project')} • Nourman Hajar`,
      },
      {
        property: 'og:description',
        content:
          loaderData?.description ||
          'A blog on software engineering, AI, design, and miscellaneous tech stuff, by Nourman Hajar.',
      },
      {
        property: 'og:url',
        content: `https://nourman.com/${params.contentType}/${params.slug}`,
      },
      {
        property: 'og:image',
        content: `https://nourman.com/og/${params.contentType}/${params.slug}.png`,
      },
    ],
    links: [{ rel: 'canonical', href: `https://nourman.com/${params.contentType}/${params.slug}` }],
    styles: [{ children: gfmCss }, { children: shikiCss }],
  }),
});

const useLazyLoadComment = () => {
  const commentRef = useRef<HTMLDivElement>(null);
  const hasScrolled = useInViewport(commentRef, '1000px');

  return { commentRef, hasScrolled };
};

function Post() {
  const { commentRef, hasScrolled } = useLazyLoadComment();

  return (
    <>
      <PageKawung />
      <PostHeader />
      <PostBody />
      <Section
        ref={commentRef}
        className="py-8 md:py-16"
        title={
          <>
            Say <span className="text-xblue">Something</span>
          </>
        }
        icon={
          <CrossShape
            className="h-[70%] w-[70%] translate-x-[10%] translate-y-[20%] rotate-[25deg] text-xcyan transition-transform hover:scale-120 hover:rotate-[-40deg]"
            aria-hidden="true"
          />
        }
        description="I read every comment. Sign in with GitHub to post."
      >
        <ClientOnly>
          {hasScrolled && (
            <Comments
              id="comments"
              repo="masnormen/site"
              repoId="R_kgDOGb4nwQ"
              category="Comments"
              categoryId="DIC_kwDOGb4nwc4CUigF"
              mapping="pathname"
              strict="0"
              reactionsEnabled="1"
              emitMetadata="0"
              inputPosition="top"
              theme="light_protanopia"
              lang="en"
            />
          )}
        </ClientOnly>
      </Section>
      <Contact />
      <Footer />
    </>
  );
}
