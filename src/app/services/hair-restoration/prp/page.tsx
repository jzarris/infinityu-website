import type { Metadata } from 'next';
import PRPContent from './PRPContent';

export const metadata: Metadata = {
  title: 'PRP Hair Restoration | InfinityU Med Spa Huntington Beach',
  description:
    'PRP hair restoration at InfinityU — concentrate your own growth factors to reawaken dormant follicles. Non-surgical, no downtime. Serving Huntington Beach, CA.',
};

export default function PRPHairRestorationPage() {
  return <PRPContent />;
}
