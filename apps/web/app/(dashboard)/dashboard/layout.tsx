import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Workforce Command Center',
  description:
    'Unified ATS AI dashboard for live HR operations, recruitment velocity, shift coverage, and workforce analytics.',
  keywords: ['HRMS dashboard', 'workforce command center', 'ATS analytics', 'HR operations'],
  alternates: { canonical: '/dashboard' },
};

export default function DashboardPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
