import type { Metadata } from 'next';
import ExosomeContent from './ExosomeContent';

export const metadata: Metadata = {
  title: 'Exosome Hair Restoration | InfinityU Med Spa Huntington Beach',
  description:
    'Exosome hair restoration at InfinityU — up to 100× more growth factors than PRP. The most potent non-surgical option for density restoration. Serving Huntington Beach, CA.',
};

export default function ExosomeHairRestorationPage() {
  return <ExosomeContent />;
}
