import type { Metadata } from 'next';

import socials from '@/src/data/socials';
import technologies from '@/src/data/technologies';

const siteUrl = 'https://jeromepogeant.com';
const siteName = 'Jérôme Pogeant';
const personId = `${siteUrl}/#person`;
const calendlyUrl = 'https://calendly.com/pogeantjerome/20min';

const openGraph = {
  type: 'website',
  locale: 'fr_FR',
  siteName,
  images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Jérôme Pogeant, développeur web indépendant' }],
} satisfies Metadata['openGraph'];

const product = (name: string, url: string) => ({
  '@type': 'Organization',
  '@id': `${url}/#organization`,
  name,
  url,
  'founder': { '@id': personId },
});

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      'url': siteUrl,
      'name': siteName,
      'inLanguage': 'fr-FR',
      'publisher': { '@id': personId },
    },
    {
      '@type': 'Person',
      '@id': personId,
      'name': siteName,
      'url': siteUrl,
      'image': `${siteUrl}/profile-picture.jpg`,
      'jobTitle': 'Développeur web full stack indépendant',
      'address': { '@type': 'PostalAddress', 'addressLocality': 'Lille', 'addressCountry': 'FR' },
      'sameAs': socials.map(({ url }) => url),
      'knowsAbout': technologies.map(({ name }) => name),
    },
    product('Slidy', 'https://getslidy.com'),
    product('Lomely', 'https://lomely.fr'),
  ],
};

export { siteUrl, siteName, personId, calendlyUrl, openGraph, homeJsonLd };
