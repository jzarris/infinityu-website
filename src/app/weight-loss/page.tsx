import { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/seo';
import { WeightLossContent } from './WeightLossContent';

export const metadata: Metadata = generatePageMetadata(
  'Medical Weight Loss Program in Huntington Beach',
  'Physician-supervised medical weight loss program at InfinityU Med Spa. Personalized plans, medical support, and sustainable results in Huntington Beach, CA.'
);

export default function WeightLossPage() {
  return <WeightLossContent />;
}
