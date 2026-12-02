import type { FC } from 'react';
import type { Metadata } from 'next';

import Link from 'next/link';

import Tag from '@/src/components/Tag';
import Title from '@/src/components/Title';
import { JsonLd } from '@/src/components/JsonLd';
import { intro, offers, reactFreelancePath, reactProjects, stack } from '@/src/data/reactFreelance';
import { calendlyUrl, openGraph, personId, siteName, siteUrl } from '@/src/data/site';

const metadata: Metadata = {
  title: 'Développeur React et Next.js freelance à Lille',
  description: 'Développeur React et Next.js freelance à Lille, 9 ans d\'expérience. J\'ai travaillé pour Boulanger et '
    + 'Kiabi et je développe mes propres SaaS en TypeScript.',
  alternates: { canonical: reactFreelancePath },
  openGraph: { ...openGraph, url: reactFreelancePath },
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  'name': 'Développement React et Next.js freelance',
  'serviceType': 'Développement web',
  'url': `${siteUrl}${reactFreelancePath}`,
  'areaServed': { '@type': 'City', 'name': 'Lille' },
  'provider': { '@type': 'Person', '@id': personId, 'name': siteName, 'url': siteUrl },
};

const ReactFreelancePage: FC = () => (
  <div className="max-w-5xl mx-auto py-12">
    <JsonLd data={serviceJsonLd} />
    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance text-gray-900 dark:text-white mb-6">
      Développeur React et Next.js freelance à Lille
    </h1>
    <p className="text-xl text-pretty text-gray-600 dark:text-gray-400 mb-24">
      {intro}
    </p>

    <section className="mb-24">
      <Title title="Ce que je peux faire pour vous" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {offers.map(({ title, text }) => (
          <div
            key={title}
            className="bg-white dark:bg-gray-800 p-8 rounded-2xl border border-gray-200 dark:border-gray-700"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              {title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>

    <section className="mb-24">
      <Title title="Projets React et Next.js" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reactProjects.map(({ name, text, articlePath }) => (
          <article key={name} className="rounded-4xl bg-gray-100 dark:bg-gray-800 p-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
              {name}
            </h3>
            <p className="text-gray-700 dark:text-gray-400 font-light my-4">
              {text}
            </p>
            {articlePath && (
              <Link
                href={articlePath}
                className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500"
              >
                {`Lire l'article sur ${name}`}
              </Link>
            )}
          </article>
        ))}
      </div>
    </section>

    <section className="mb-24">
      <Title title="Stack" />
      <div className="flex flex-wrap justify-center gap-2">
        {stack.map((name) => (
          <Tag key={name} content={name} />
        ))}
      </div>
    </section>

    <section className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-3xl p-8 text-center">
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
        Parlons de votre projet
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        On commence par un appel de 20 minutes pour voir si je peux vous aider.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white hover:bg-indigo-500
            dark:bg-indigo-500 dark:hover:bg-indigo-400 transition-colors"
        >
          Réserver un appel de 20 minutes
        </a>
        <Link
          href="/#contact"
          className="text-base font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500"
        >
          Me contacter
        </Link>
      </div>
    </section>
  </div>
);

export default ReactFreelancePage;
export { metadata };
