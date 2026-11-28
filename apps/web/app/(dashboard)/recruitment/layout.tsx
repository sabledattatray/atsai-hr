import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI-Powered ATS & Recruitment',
  description:
    'AI candidate scoring, automated resume parsing, structured interview scheduling, and offer letter management.',
  keywords: ['AI ATS', 'applicant tracking system', 'AI resume parsing', 'candidate scoring', 'hiring pipeline'],
  alternates: { canonical: '/recruitment' },
};

export default function RecruitmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
