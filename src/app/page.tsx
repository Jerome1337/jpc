import type { FC } from 'react';
import type { Metadata } from 'next';

import Hero from '@/src/sections/Hero';
import Services from '@/src/sections/Services';
import Works from '@/src/sections/Works';
import Competences from '@/src/sections/Competences';
import Contact from '@/src/sections/Contact';
import { JsonLd } from '@/src/components/JsonLd';
import { homeJsonLd, openGraph } from '@/src/data/site';

const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { ...openGraph, url: '/' },
};

const Home: FC = () => (
  <>
    <JsonLd data={homeJsonLd} />
    <Hero />
    <Services />
    <Works />
    <Competences />
    <Contact />
  </>
);

export default Home;
export { metadata };
