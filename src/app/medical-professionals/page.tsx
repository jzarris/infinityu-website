import { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/seo';
import { MedicalProfessionalsContent } from './MedicalProfessionalsContent';

export const metadata: Metadata = generatePageMetadata(
  'Our Doctor',
  'Meet the board-certified physician at InfinityU Med Spa in Huntington Beach. Expertise in aesthetic medicine, regenerative medicine, BHRT, body contouring, and weight loss.'
);

export default function MedicalProfessionalsPage() {
  return <MedicalProfessionalsContent />;
}
