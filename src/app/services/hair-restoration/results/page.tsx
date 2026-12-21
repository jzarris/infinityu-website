import type { Metadata } from 'next';
import HairResultsPageContent from './HairResultsPageContent';

export const metadata: Metadata = {
  title: 'Hair Restoration Results | InfinityU Med Spa',
  description:
    'AI-illustrated before and after examples for hair transplant, PRP therapy, exosome therapy, and eyebrow transplant at InfinityU in Huntington Beach.',
};

export default function HairResultsPage() {
  return <HairResultsPageContent />;
}
