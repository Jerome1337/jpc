type Offer = {
  title: string
  text: string
};

type ReactProject = {
  name: string
  text: string
  articlePath?: string
};

const reactFreelancePath = '/developpeur-react-nextjs-freelance-lille';

const intro = 'Je suis Jérôme Pogeant, développeur web full stack freelance basé à Lille, avec 9 ans d\'expérience. '
  + 'Je construis des applications React et Next.js en TypeScript, avec Node.js côté serveur. '
  + 'J\'ai travaillé pour Boulanger et Kiabi, et je développe mes propres produits SaaS.';

const offers: Offer[] = [
  {
    title: 'Créer une application Next.js',
    text: 'Je prends en charge tout le projet : rendu serveur pour le référencement, paiements Stripe et mise en '
      + 'production. C\'est ainsi que j\'ai construit Lomely.',
  },
  {
    title: 'Moderniser une application React',
    text: 'Je reprends une base React existante et je la migre par étapes vers Next.js et le rendu serveur, sans '
      + 'interrompre le service.',
  },
  {
    title: 'Renforcer votre équipe',
    text: 'Je rejoins votre équipe le temps d\'une mission pour fixer des standards techniques et accompagner les '
      + 'développeurs.',
  },
];

const reactProjects: ReactProject[] = [
  {
    name: 'Boulanger',
    text: 'Refonte du site e-commerce en Qwik.js et React, avec une API GraphQL et du rendu serveur pour le '
      + 'référencement et le temps de chargement.',
  },
  {
    name: 'Kiabi',
    text: 'Modernisation de la plateforme e-commerce en Next.js et GraphQL, sur Google Cloud.',
  },
  {
    name: 'Qimpl',
    text: 'Plateforme SaaS de gestion locative que j\'ai cofondée, en React et Node.js avec paiements Stripe, '
      + 'incubée à EuraTechnologies.',
  },
  {
    name: 'Lomely',
    text: 'Agent immobilier IA en Next.js 16 (App Router). Claude, le modèle d\'Anthropic, note les annonces via MCP, '
      + 'et Stripe gère les paiements.',
    articlePath: '/blog/lomely-recherche-immobiliere-ia',
  },
];

const stack = ['React', 'Next.js', 'TypeScript', 'Node.js', 'GraphQL', 'PostgreSQL', 'Stripe', 'GCP', 'Docker'];

export { reactFreelancePath, intro, offers, reactProjects, stack };
