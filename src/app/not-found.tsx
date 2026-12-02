import type { FC } from 'react';
import type { Metadata } from 'next';

import NotFound from '@/src/components/NotFound';

const metadata: Metadata = {
  title: 'Page introuvable',
};

const NotFoundPage: FC = () => <NotFound />;

export default NotFoundPage;
export { metadata };
