import type { FC } from 'react';
import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { getPostBySlug, getPostSlugs } from '@/src/utils/blog';
import type { BlogPost as Post } from '@/src/utils/blog';
import BlogPost from '@/src/components/blog/BlogPost';
import { JsonLd } from '@/src/components/JsonLd';
import { openGraph, personId, siteName, siteUrl } from '@/src/data/site';

type BlogPostPageProps = {
  params: Promise<{ slug: string }>
};

const generateStaticParams = () => {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({ slug }));
};

const generateMetadata = async ({ params }: BlogPostPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      ...openGraph,
      type: 'article',
      url: `/blog/${slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [siteUrl],
    },
  };
};

const blogPostingJsonLd = (post: Post) => {
  const url = `${siteUrl}/blog/${post.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.description,
    'datePublished': post.date,
    'dateModified': post.updated,
    url,
    'mainEntityOfPage': url,
    'inLanguage': 'fr-FR',
    'image': `${siteUrl}/og-image.jpg`,
    'author': { '@type': 'Person', '@id': personId, 'name': siteName, 'url': siteUrl },
  };
};

const BlogPostPage: FC<BlogPostPageProps> = async ({ params }) => {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <JsonLd data={blogPostingJsonLd(post)} />
      <BlogPost
        title={post.title}
        date={post.date}
        updated={post.updated}
        content={post.content}
        tags={post.tags}
      />
    </>
  );
};

export default BlogPostPage;
export { generateStaticParams, generateMetadata };
