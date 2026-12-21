import { Metadata } from 'next';
import { getCategoryInfo } from '@/data/services';
import { generatePageMetadata } from '@/lib/seo';
import { HairRestorationContent } from './HairRestorationContent';

const category = getCategoryInfo('hair-restoration')!;

export const metadata: Metadata = generatePageMetadata(
  category.metaTitle,
  category.metaDescription
);

export default function HairRestorationPage() {
  return <HairRestorationContent />;
}
