import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Performance & 360° Appraisals',
  description:
    'Continuous performance management, H2 appraisal scorecards, peer 360 feedback, and OKR alignment.',
  keywords: ['performance management software', '360 degree appraisal', 'OKR tracking', 'employee review system'],
  alternates: { canonical: '/performance' },
};

export default function PerformanceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
