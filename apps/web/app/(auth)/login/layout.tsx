import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your ATS AI enterprise HR, recruitment, and workforce command center.',
  keywords: ['ATS AI login', 'HRMS portal sign in', 'enterprise talent portal login'],
  alternates: { canonical: '/login' },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
