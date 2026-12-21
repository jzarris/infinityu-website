import { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/seo';
import { ServicesPageContent } from './ServicesPageContent';

export const metadata: Metadata = generatePageMetadata(
  'Our Services',
  'Explore our full range of aesthetic treatments including injectables, hair restoration, laser treatments, HiFu, radio frequency, body contouring, and hormone & wellness at InfinityU Med Spa in Huntington Beach.'
);

export default function ServicesPage() {
  return <ServicesPageContent />;
}
