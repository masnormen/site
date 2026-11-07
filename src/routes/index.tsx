import { createFileRoute } from '@tanstack/react-router';

import { Footer } from '@/components/layouts/footer';
import { About } from '@/components/layouts/home/about';
import { Contact } from '@/components/layouts/home/contact';
import { Experience } from '@/components/layouts/home/experience';
import { FeaturedPosts } from '@/components/layouts/home/featured-posts';
import { FeaturedProjects } from '@/components/layouts/home/featured-projects';
import { Hero } from '@/components/layouts/home/hero';
import { getContentListServerFn } from '@/services/posts';
import { loadThumbnails } from '@/utils/post-modules';

export const Route = createFileRoute('/')({
  loader: async () => {
    const [posts, projects] = await Promise.all([
      getContentListServerFn({ data: { contentType: 'blog' } }),
      getContentListServerFn({ data: { contentType: 'projects' } }),
      loadThumbnails('blog'),
      loadThumbnails('projects'),
    ]);
    return { posts, projects };
  },
  head: () => ({
    links: [{ rel: 'canonical', href: 'https://nourman.com/' }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <FeaturedPosts />
      <FeaturedProjects />
      <About />
      <Experience />
      <Contact />
      <Footer />
    </>
  );
}
