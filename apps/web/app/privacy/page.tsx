import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND } from '@atsai/config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for ATS AI Technologies Inc. (atsai.pro).',
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0B132B] text-slate-100">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <Link href="/" className="text-xs font-mono text-[#60A5FA] hover:underline">
          ← Back to {BRAND.name}
        </Link>
        <h1 className="mt-6 text-4xl font-black text-white">Privacy Policy</h1>
        <p className="mt-2 text-xs font-mono text-slate-400">Effective Date: November 28, 2026</p>
        <div className="mt-8 space-y-6 text-sm text-slate-300 leading-relaxed">
          <p>
            {BRAND.legalName} respects your privacy and protects personal, candidate, and employee
            data processed within {BRAND.name} ({BRAND.primaryDomain}).
          </p>
          <section>
            <h2 className="text-lg font-bold text-white mb-2">1. Tenant Data Isolation</h2>
            <p>
              Customer workspaces operate with strict tenant isolation, encrypted sessions, and
              role-based access controls.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white mb-2">2. Contact</h2>
            <p>
              For privacy requests or data protection inquiries, email{' '}
              <a href={`mailto:${BRAND.supportEmail}`} className="text-[#60A5FA] hover:underline">
                {BRAND.supportEmail}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
