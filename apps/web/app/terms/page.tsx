import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND } from '@atsai/config';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service governing access to ATS AI (atsai.pro).',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0B132B] text-slate-100">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <Link href="/" className="text-xs font-mono text-[#60A5FA] hover:underline">
          ← Back to {BRAND.name}
        </Link>
        <h1 className="mt-6 text-4xl font-black text-white">Terms of Service</h1>
        <p className="mt-2 text-xs font-mono text-slate-400">Effective Date: November 28, 2026</p>
        <div className="mt-8 space-y-6 text-sm text-slate-300 leading-relaxed">
          <p>
            By accessing or using {BRAND.name} ({BRAND.primaryDomain}), operated by {BRAND.legalName},
            you agree to be bound by these Terms of Service and all applicable laws and regulations.
          </p>
          <section>
            <h2 className="text-lg font-bold text-white mb-2">1. Platform Usage & Multi-Tenant Access</h2>
            <p>
              Enterprise tenants are responsible for managing user access, RBAC role assignments,
              and safeguarding authentication credentials within their organization workspace.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white mb-2">2. Automated Agents & Acceptable Use</h2>
            <p>
              Automated search and indexing agents may access public pages in accordance with our{' '}
              <Link href="/robots.txt" className="text-[#60A5FA] hover:underline">robots.txt</Link>{' '}
              Content-Signal directives. Model training on proprietary platform content is prohibited.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white mb-2">3. Contact</h2>
            <p>
              For legal notices, contact{' '}
              <a href={`mailto:${BRAND.contactEmail}`} className="text-[#60A5FA] hover:underline">
                {BRAND.contactEmail}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
