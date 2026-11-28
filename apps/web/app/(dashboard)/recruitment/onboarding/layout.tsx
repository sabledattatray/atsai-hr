import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '6-Stage Onboarding Radar',
  description:
    'End-to-end employee onboarding tracking from offer acceptance to Day 1 induction and Jamf MDM laptop dispatch.',
  keywords: ['employee onboarding software', 'onboarding radar', 'Day 1 induction', 'IT MDM provisioning'],
  alternates: { canonical: '/recruitment/onboarding' },
};

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
