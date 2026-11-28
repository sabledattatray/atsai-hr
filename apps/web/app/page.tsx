import Link from 'next/link';
import {
  ShieldCheck,
  Building2,
  Users2,
  FileText,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Laptop,
  Activity,
  Layers,
  Clock,
  DollarSign,
  Briefcase,
  Award,
  ExternalLink,
} from 'lucide-react';
import { BRAND, DOMAINS } from '@atsai/config';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${BRAND.primaryDomain}/#organization`,
      name: BRAND.name,
      legalName: BRAND.legalName,
      url: BRAND.primaryDomain,
      email: BRAND.contactEmail,
      telephone: '+1-415-890-4200',
      description: BRAND.description,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: BRAND.supportEmail,
          telephone: '+1-415-890-4200',
          availableLanguage: ['English'],
        },
      ],
      sameAs: [BRAND.social.github, BRAND.social.linkedin, BRAND.social.twitter],
    },
    {
      '@type': 'WebSite',
      '@id': `${BRAND.primaryDomain}/#website`,
      url: BRAND.primaryDomain,
      name: BRAND.name,
      description: BRAND.description,
      publisher: { '@id': `${BRAND.primaryDomain}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${BRAND.primaryDomain}/#software`,
      name: BRAND.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: BRAND.primaryDomain,
      description: BRAND.description,
      publisher: { '@id': `${BRAND.primaryDomain}/#organization` },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${BRAND.primaryDomain}/#webpage`,
      url: BRAND.primaryDomain,
      name: `${BRAND.name} — ${BRAND.tagline}`,
      description: BRAND.description,
      isPartOf: { '@id': `${BRAND.primaryDomain}/#website` },
      about: { '@id': `${BRAND.primaryDomain}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B132B] text-slate-100 flex flex-col justify-between selection:bg-[#2563EB] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Top Header Navigation */}
      <header className="border-b border-slate-800/80 bg-[#0F172A]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1D4ED8] to-[#2563EB] flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-[#2563EB]/25 border border-[#3B82F6]/40 transition group-hover:scale-105">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center space-x-1.5">
                <span className="font-black text-2xl tracking-tight text-white font-hero">
                  ATS
                </span>
                <span className="px-1.5 py-0.5 rounded-md bg-[#2563EB] text-[10px] font-bold text-white tracking-widest font-mono shadow-xs">
                  AI
                </span>
              </div>
              <p className="text-[10px] font-mono text-slate-400 tracking-wider uppercase">
                {BRAND.tagline}
              </p>
            </div>
          </Link>

          {/* Center Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <Link href="#features" className="hover:text-white transition">Platform Overview</Link>
            <Link href="/recruitment" className="hover:text-white transition">ATS & Talent</Link>
            <Link href="/recruitment/onboarding" className="hover:text-white transition">Onboarding Radar</Link>
            <Link href="/payroll" className="hover:text-white transition">Payroll & Compliance</Link>
            <Link href="#solutions" className="hover:text-white transition">Multi-Subdomains</Link>
          </nav>

          {/* Right Action CTAs */}
          <div className="flex items-center space-x-3">
            <Link
              href="/login"
              className="text-xs font-semibold text-slate-300 hover:text-white transition px-4 py-2 rounded-lg hover:bg-slate-800"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="text-xs font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2.5 rounded-xl shadow-md shadow-[#2563EB]/30 transition flex items-center space-x-1.5"
            >
              <span>Launch App</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-20 text-center flex flex-col items-center">
        {/* Top Intelligence Pill */}
        <div className="inline-flex items-center space-x-2 bg-[#1E293B] border border-[#2563EB]/40 px-4 py-1.5 rounded-full text-slate-200 text-xs font-mono mb-8 shadow-sm">
          <span className="flex h-2 w-2 rounded-full bg-[#60A5FA] animate-pulse" />
          <span>Next-Generation AI Human Capital Management</span>
          <span className="text-slate-400">·</span>
          <span className="text-[#60A5FA]">v1.0 Enterprise</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-black tracking-tight text-white max-w-5xl leading-tight font-hero">
          Your Entire Workforce.<br />
          <span className="bg-gradient-to-r from-white via-[#93C5FD] to-[#2563EB] bg-clip-text text-transparent">
            One Intelligent Platform.
          </span>
        </h1>

        {/* Supporting Copy */}
        <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl font-light leading-relaxed">
          From discovering exceptional talent to managing your entire workforce, ATS AI brings recruitment, HR operations, payroll, performance, and workforce intelligence together in one powerful platform.
        </p>

        {/* Dual Primary Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold shadow-xl shadow-[#2563EB]/30 transition flex items-center justify-center space-x-2"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/register"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#1E293B] hover:bg-[#334155] border border-slate-700 text-slate-200 font-semibold transition flex items-center justify-center space-x-2"
          >
            <span>Book a Demo</span>
            <ExternalLink className="w-4 h-4 text-slate-400" />
          </Link>
        </div>

        {/* Multi-Subdomain Architecture Navigation Map */}
        <div id="solutions" className="mt-16 w-full max-w-4xl p-5 rounded-2xl bg-[#0F172A] border border-slate-800 text-left">
          <p className="text-xs font-mono uppercase tracking-wider text-[#60A5FA] mb-3">
            Official Multi-Subdomain Cloud Architecture (atsai.pro)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#1E293B] border border-slate-800">
              <span className="font-mono text-slate-400 text-[10px] block">EMPLOYER PORTAL</span>
              <span className="font-bold text-white block mt-0.5">app.atsai.pro</span>
              <p className="text-[11px] text-slate-400 mt-1">HRMS, Roster & Payroll</p>
            </div>
            <div className="p-3 rounded-xl bg-[#1E293B] border border-slate-800">
              <span className="font-mono text-slate-400 text-[10px] block">CANDIDATE PORTAL</span>
              <span className="font-bold text-white block mt-0.5">careers.atsai.pro</span>
              <p className="text-[11px] text-slate-400 mt-1">Job Applications & Offers</p>
            </div>
            <div className="p-3 rounded-xl bg-[#1E293B] border border-slate-800">
              <span className="font-mono text-slate-400 text-[10px] block">BACKEND API</span>
              <span className="font-bold text-white block mt-0.5">api.atsai.pro</span>
              <p className="text-[11px] text-slate-400 mt-1">NestJS & PostgreSQL</p>
            </div>
            <div className="p-3 rounded-xl bg-[#1E293B] border border-slate-800">
              <span className="font-mono text-slate-400 text-[10px] block">SUPER ADMIN</span>
              <span className="font-bold text-white block mt-0.5">admin.atsai.pro</span>
              <p className="text-[11px] text-slate-400 mt-1">Multi-Tenant Governance</p>
            </div>
          </div>
        </div>

        {/* 6 Feature Pillars Grid */}
        <div id="features" className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-left w-full">
          {/* Card 1 */}
          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-[#2563EB]/60 transition shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#1E293B] text-[#60A5FA] flex items-center justify-center mb-4">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-hero">AI-Powered ATS & Recruitment</h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              Intelligent candidate scoring, resume parsing, interview scheduling, and automated offer letter dispatch.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-[#2563EB]/60 transition shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#1E293B] text-[#60A5FA] flex items-center justify-center mb-4">
              <Laptop className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-hero">End-to-End Onboarding Radar</h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              6-stage parcel-delivery tracking from interview to Day 1 induction, with Jamf MDM laptop dispatch telemetry.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-[#2563EB]/60 transition shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#1E293B] text-[#60A5FA] flex items-center justify-center mb-4">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-hero">Workforce & Field Operations</h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              Real-time shift coverage, technician dispatch radar, live GPS vectors, and automated overtime tracking.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-[#2563EB]/60 transition shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#1E293B] text-[#60A5FA] flex items-center justify-center mb-4">
              <DollarSign className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-hero">Automated Payroll & Statutory</h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              India-first statutory compliance (PF, ESI, TDS, PT) with configurable pay frequency and automated payslips.
            </p>
          </div>

          {/* Card 5 */}
          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-[#2563EB]/60 transition shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#1E293B] text-[#60A5FA] flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-hero">Performance & 360° Appraisals</h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              H2 appraisal scorecards, peer feedback, OKR alignment, and transparent promotional ladders.
            </p>
          </div>

          {/* Card 6 */}
          <div className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-[#2563EB]/60 transition shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#1E293B] text-[#60A5FA] flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-hero">Multi-Tenant Enterprise Security</h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              19 granular RBAC roles, tenant schema isolation, audit logging, and encrypted sessions with rotation.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#070D1E] py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-white font-hero">ATS AI</span>
            <span>·</span>
            <span>{BRAND.tagline}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-mono">
            <Link href="/about" className="hover:text-white transition">About</Link>
            <Link href="/contact" className="hover:text-white transition">Contact</Link>
            <Link href="/terms" className="hover:text-white transition">Terms</Link>
            <Link href="/privacy" className="hover:text-white transition">Privacy</Link>
            <Link href="/dashboard" className="hover:text-white transition">Application Portal</Link>
            <Link href="/recruitment" className="hover:text-white transition">Careers</Link>
            <a href={`mailto:${BRAND.contactEmail}`} className="hover:text-white transition">
              {BRAND.contactEmail}
            </a>
            <a href="tel:+14158904200" className="hover:text-white transition">
              +1 (415) 890-4200
            </a>
          </div>

          <p className="text-[11px]">
            © 2026 {BRAND.legalName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
