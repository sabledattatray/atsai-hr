import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Automated Payroll & Statutory Compliance',
  description:
    'India-first automated payroll processing with PF, ESI, TDS, PT statutory compliance and digital payslips.',
  keywords: ['automated payroll software', 'India statutory payroll', 'PF ESI TDS compliance', 'payslip generator'],
  alternates: { canonical: '/payroll' },
};

export default function PayrollLayout({ children }: { children: React.ReactNode }) {
  return children;
}
