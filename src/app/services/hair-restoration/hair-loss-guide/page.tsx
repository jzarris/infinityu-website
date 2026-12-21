import type { Metadata } from 'next';
import HairLossGuideContent from './HairLossGuideContent';

export const metadata: Metadata = {
  title: 'Hair Loss Guide | InfinityU Med Spa Huntington Beach',
  description:
    'Understand your hair loss — causes, types, and the Norwood and Ludwig scales. Learn which treatments match your pattern. InfinityU Med Spa, Huntington Beach.',
};

export default function HairLossGuidePage() {
  return <HairLossGuideContent />;
}
