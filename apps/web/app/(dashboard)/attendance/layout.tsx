import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Attendance & Shift Management',
  description:
    'Automated employee attendance tracking, biometric/geo check-ins, shift rosters, and overtime calculation.',
  keywords: ['attendance tracking software', 'shift roster management', 'employee time tracking', 'HRMS attendance'],
  alternates: { canonical: '/attendance' },
};

export default function AttendanceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
