import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND } from '@atsai/config';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact ATS AI Technologies Inc. for enterprise demos, support, and partnerships.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0B132B] text-slate-100">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <Link href="/" className="text-xs font-mono text-[#60A5FA] hover:underline">
          ← Back to {BRAND.name}
        </Link>
        <h1 className="mt-6 text-4xl font-black text-white">Contact {BRAND.name}</h1>
        <p className="mt-4 text-slate-300 leading-relaxed">
          Reach out to {BRAND.legalName} for enterprise onboarding, technical support, or
          partnership inquiries.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-3">
            <h2 className="text-lg font-bold text-white">Direct Contact</h2>
            <p className="text-sm text-slate-300">
              General Inquiries:{' '}
              <a href={`mailto:${BRAND.contactEmail}`} className="text-[#60A5FA] hover:underline">
                {BRAND.contactEmail}
              </a>
            </p>
            <p className="text-sm text-slate-300">
              Technical Support:{' '}
              <a href={`mailto:${BRAND.supportEmail}`} className="text-[#60A5FA] hover:underline">
                {BRAND.supportEmail}
              </a>
            </p>
            <p className="text-sm text-slate-300">
              Careers:{' '}
              <a href={`mailto:${BRAND.careersEmail}`} className="text-[#60A5FA] hover:underline">
                {BRAND.careersEmail}
              </a>
            </p>
            <p className="text-sm text-slate-300">
              Telephone:{' '}
              <a href="tel:+14158904200" className="text-[#60A5FA] hover:underline">
                +1 (415) 890-4200
              </a>
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-3">
            <h2 className="text-lg font-bold text-white">Official Profiles</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a href={BRAND.social.github} target="_blank" rel="noreferrer" className="text-[#60A5FA] hover:underline">
                  GitHub
                </a>
              </li>
              <li>
                <a href={BRAND.social.linkedin} target="_blank" rel="noreferrer" className="text-[#60A5FA] hover:underline">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={BRAND.social.twitter} target="_blank" rel="noreferrer" className="text-[#60A5FA] hover:underline">
                  X (Twitter)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-wrap gap-6 text-xs font-mono text-slate-400">
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}
