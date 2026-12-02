import type { FC } from 'react';
import type { Metadata } from 'next';

import BlogList from '@/src/components/blog/BlogList';
import { getAllPosts } from '@/src/utils/blog';
import { openGraph } from '@/src/data/site';

const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles de Jérôme Pogeant sur le développement web et sur les produits qu\'il conçoit, '
    + 'comme Lomely et Slidy.',
  alternates: { canonical: '/blog' },
  openGraph: { ...openGraph, url: '/blog' },
};

const BlogPage: FC = async () => {
  const posts = await getAllPosts();

  return <BlogList posts={posts} />;
};

export default BlogPage;
export { metadata };
