import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Workforce & Field Operations',
  description:
    'Real-time technician dispatch radar, live GPS workforce vectors, SLA monitoring, and automated overtime tracking.',
  keywords: ['field service workforce management', 'technician dispatch software', 'GPS shift tracking', 'SLA monitoring'],
  alternates: { canonical: '/field-service' },
};

export default function FieldServiceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
