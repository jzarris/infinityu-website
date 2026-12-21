import type { Metadata } from 'next';
import TransplantContent from './TransplantContent';

export const metadata: Metadata = {
  title: 'Hair Transplant (FUE) | InfinityU Med Spa Huntington Beach',
  description:
    'FUE hair transplant at InfinityU — permanent results from a single procedure with no linear scar. Serving Huntington Beach, CA.',
};

export default function HairTransplantPage() {
  return <TransplantContent />;
}
