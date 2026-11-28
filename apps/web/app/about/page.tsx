import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND } from '@atsai/config';

export const metadata: Metadata = {
  title: 'About ATS AI',
  description:
    'Learn about ATS AI Technologies Inc., our AI-powered talent acquisition and human capital management platform at atsai.pro.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0B132B] text-slate-100">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <Link href="/" className="text-xs font-mono text-[#60A5FA] hover:underline">
          ← Back to {BRAND.name}
        </Link>
        <h1 className="mt-6 text-4xl font-black text-white">About {BRAND.name}</h1>
        <p className="mt-4 text-slate-300 leading-relaxed">
          {BRAND.legalName} builds {BRAND.name} ({BRAND.primaryDomain}), an enterprise-ready,
          AI-powered Applicant Tracking System and Human Capital Management (HCM) cloud platform.
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800">
            <h2 className="text-lg font-bold text-white">Our Mission</h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              {BRAND.tagline} We unify AI recruitment, onboarding telemetry, attendance, payroll
              compliance, performance reviews, and field workforce operations into a single
              multi-tenant platform.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800">
            <h2 className="text-lg font-bold text-white">Enterprise Architecture</h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Designed for high-security enterprise teams with 19 granular RBAC roles, tenant
              isolation, audit logging, and automated statutory compliance.
            </p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-wrap gap-6 text-xs font-mono text-slate-400">
          <Link href="/contact" className="hover:text-white">Contact</Link>
          <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}
