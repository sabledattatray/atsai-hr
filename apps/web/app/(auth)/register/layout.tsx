import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book a Demo & Register',
  description:
    'Create your ATS AI enterprise tenant workspace for AI recruitment, onboarding radar, and automated payroll.',
  keywords: ['ATS AI demo', 'HRMS free trial', 'enterprise ATS registration'],
  alternates: { canonical: '/register' },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
