import type { MetadataRoute } from 'next';

import { reactFreelancePath } from '@/src/data/reactFreelance';
import { siteUrl } from '@/src/data/site';
import { getPostsMeta } from '@/src/utils/blog';

const sitemap = (): MetadataRoute.Sitemap => [
  { url: siteUrl },
  { url: `${siteUrl}${reactFreelancePath}` },
  { url: `${siteUrl}/blog` },
  ...getPostsMeta().map(({ slug, updated }) => ({ url: `${siteUrl}/blog/${slug}`, lastModified: new Date(updated) })),
];

export default sitemap;
