import type { Metadata } from 'next';
import { FinancingContent } from './FinancingContent';

export const metadata: Metadata = {
  title: 'Financing | InfinityU Med Spa — Flexible Payment Plans',
  description:
    'Apply for patient financing through Cherry. Check your eligibility in seconds with no hard credit pull — then book your treatment at InfinityU Med Spa in Huntington Beach.',
};

export default function FinancingPage() {
  return <FinancingContent />;
}
