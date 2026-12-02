import Link from 'next/link';
import type { FC } from 'react';
import Tag from '../Tag';
import { useMDXComponents } from '@/src/hooks/useMdxComponents';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { formatDate } from '@/src/utils/formatDate';

type BlogPostProps = {
  title: string
  date: string
  updated: string
  content: string
  tags?: string[]
};

const BlogPost: FC<BlogPostProps> = ({ title, date, updated, content, tags }) => {
  const components = useMDXComponents({});

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="mb-8">
        <Link
          href="/blog"
          className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 mb-6 transition-colors"
        >
          Retourner à la liste
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {title}
        </h1>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4 sm:mb-0">
            <time dateTime={date}>
              {formatDate(date)}
            </time>
            {updated !== date && (
              <>
                {', mis à jour le '}
                <time dateTime={updated}>
                  {formatDate(updated)}
                </time>
              </>
            )}
          </p>

          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Tag key={tag} content={tag} variant="GRAY" />
              ))}
            </div>
          )}
        </div>
      </div>

      <article className="prose prose-lg dark:prose-invert max-w-none">
        <MDXRemote source={content} components={components} />
      </article>
    </div>
  );
};

export default BlogPost;
