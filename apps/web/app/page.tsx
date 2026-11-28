import Link from 'next/link';
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Laptop,
  Activity,
  DollarSign,
  Briefcase,
  Award,
  ExternalLink,
  Globe,
  Mail,
  Phone,
  Lock,
  Cpu,
  Layers,
  Zap,
} from 'lucide-react';
import { BRAND } from '@atsai/config';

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

const PILLARS = [
  {
    step: '01',
    title: 'AI-Powered ATS & Recruitment',
    description:
      'Intelligent candidate scoring, resume parsing, interview scheduling, and automated offer letter dispatch.',
    href: '/recruitment',
    icon: Briefcase,
    tag: 'Talent Acquisition',
  },
  {
    step: '02',
    title: 'End-to-End Onboarding Radar',
    description:
      '6-stage parcel-delivery tracking from interview to Day 1 induction, with Jamf MDM laptop dispatch telemetry.',
    href: '/recruitment/onboarding',
    icon: Laptop,
    tag: 'Day-1 Readiness',
  },
  {
    step: '03',
    title: 'Workforce & Field Operations',
    description:
      'Real-time shift coverage, technician dispatch radar, live GPS vectors, and automated overtime tracking.',
    href: '/field-service',
    icon: Activity,
    tag: 'Live Telemetry',
  },
  {
    step: '04',
    title: 'Automated Payroll & Statutory',
    description:
      'India-first statutory compliance (PF, ESI, TDS, PT) with configurable pay frequency and automated payslips.',
    href: '/payroll',
    icon: DollarSign,
    tag: 'Zero-Touch Runs',
  },
  {
    step: '05',
    title: 'Performance & 360° Appraisals',
    description:
      'H2 appraisal scorecards, peer feedback, OKR alignment, and transparent promotional ladders.',
    href: '/performance',
    icon: Award,
    tag: 'Growth & OKRs',
  },
  {
    step: '06',
    title: 'Multi-Tenant Enterprise Security',
    description:
      '19 granular RBAC roles, tenant schema isolation, audit logging, and encrypted sessions with rotation.',
    href: '/settings/roles',
    icon: ShieldCheck,
    tag: 'SOC2-Ready RBAC',
  },
];

const SUBDOMAINS = [
  {
    label: 'EMPLOYER PORTAL',
    host: 'app.atsai.pro',
    desc: 'HRMS, Roster & Payroll',
    badge: 'Core App',
  },
  {
    label: 'CANDIDATE PORTAL',
    host: 'careers.atsai.pro',
    desc: 'Job Applications & Offers',
    badge: 'Public ATS',
  },
  {
    label: 'BACKEND API',
    host: 'api.atsai.pro',
    desc: 'NestJS & PostgreSQL',
    badge: 'REST / OpenAPI',
  },
  {
    label: 'SUPER ADMIN',
    host: 'admin.atsai.pro',
    desc: 'Multi-Tenant Governance',
    badge: 'Control Plane',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070D1E] text-slate-100 flex flex-col justify-between selection:bg-[#2563EB] selection:text-white relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Ambient Background Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full bg-[#2563EB]/20 blur-[140px]" />
        <div className="absolute top-32 left-1/4 w-[380px] h-[380px] rounded-full bg-[#60A5FA]/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Top Sticky Glass Header */}
      <header className="border-b border-slate-800/80 bg-[#0B132B]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-18 py-3.5 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1D4ED8] via-[#2563EB] to-[#60A5FA] flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-[#2563EB]/30 border border-[#60A5FA]/40 transition group-hover:scale-105">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center space-x-1.5">
                <span className="font-black text-2xl tracking-tight text-white">ATS</span>
                <span className="px-1.5 py-0.5 rounded-md bg-[#2563EB] text-[10px] font-bold text-white tracking-widest font-mono shadow-xs">
                  AI
                </span>
              </div>
              <p className="text-[10px] font-mono text-slate-400 tracking-wider uppercase">
                {BRAND.tagline}
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-7 text-sm font-medium text-slate-300">
            <Link href="#features" className="hover:text-white transition">
              Platform
            </Link>
            <Link href="/recruitment" className="hover:text-white transition">
              ATS &amp; Talent
            </Link>
            <Link href="/recruitment/onboarding" className="hover:text-white transition">
              Onboarding Radar
            </Link>
            <Link href="/payroll" className="hover:text-white transition">
              Payroll
            </Link>
            <Link href="#solutions" className="hover:text-white transition">
              Architecture
            </Link>
            <Link href="/about" className="hover:text-white transition">
              About
            </Link>
          </nav>

          <div className="flex items-center space-x-3">
            <Link
              href="/login"
              className="text-xs font-semibold text-slate-300 hover:text-white transition px-4 py-2 rounded-lg hover:bg-slate-800/80"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="text-xs font-bold bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#3B82F6] hover:to-[#2563EB] text-white px-4 py-2.5 rounded-xl shadow-lg shadow-[#2563EB]/30 border border-[#60A5FA]/30 transition flex items-center space-x-1.5"
            >
              <span>Launch App</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-24 flex flex-col items-center text-center w-full">
        {/* Top Intelligence Pill */}
        <div className="inline-flex items-center space-x-2.5 bg-[#0F172A]/90 border border-[#2563EB]/40 px-4 py-1.5 rounded-full text-slate-200 text-xs font-mono mb-8 shadow-lg shadow-[#2563EB]/10 backdrop-blur-md">
          <span className="flex h-2 w-2 rounded-full bg-[#60A5FA] animate-pulse" />
          <span>Next-Generation AI Human Capital Management</span>
          <span className="text-slate-600">|</span>
          <span className="text-[#60A5FA] font-semibold">v1.0 Enterprise</span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-black tracking-tight text-white max-w-5xl leading-[1.06]">
          Your Entire Workforce.
          <br />
          <span className="bg-gradient-to-r from-white via-[#93C5FD] to-[#3B82F6] bg-clip-text text-transparent">
            One Intelligent Platform.
          </span>
        </h1>

        {/* Supporting Copy */}
        <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl font-light leading-relaxed">
          From discovering exceptional talent to managing your entire workforce, ATS AI brings
          AI recruitment, onboarding telemetry, payroll compliance, performance, and field
          operations together in one unified enterprise cloud.
        </p>

        {/* Dual Primary Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#3B82F6] hover:to-[#2563EB] text-white font-bold shadow-2xl shadow-[#2563EB]/40 border border-[#60A5FA]/30 transition flex items-center justify-center space-x-2"
          >
            <span>Launch Command Center</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/register"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#0F172A]/90 hover:bg-[#1E293B] border border-slate-700/80 text-slate-200 font-semibold transition flex items-center justify-center space-x-2 backdrop-blur-md"
          >
            <span>Book an Enterprise Demo</span>
            <ExternalLink className="w-4 h-4 text-slate-400" />
          </Link>
        </div>

        {/* Executive Telemetry Strip */}
        <div className="mt-14 w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#0F172A]/80 border border-slate-800/90 backdrop-blur-md text-left">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
              <span>ACCESS CONTROL</span>
              <Lock className="w-3.5 h-3.5 text-[#60A5FA]" />
            </div>
            <p className="mt-2 text-2xl font-black text-white">19 Roles</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Granular multi-tenant RBAC</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#0F172A]/80 border border-slate-800/90 backdrop-blur-md text-left">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
              <span>AI PIPELINE</span>
              <Cpu className="w-3.5 h-3.5 text-[#60A5FA]" />
            </div>
            <p className="mt-2 text-2xl font-black text-white">6 Stages</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Hire-to-Day-1 MDM radar</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#0F172A]/80 border border-slate-800/90 backdrop-blur-md text-left">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
              <span>STATUTORY</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <p className="mt-2 text-2xl font-black text-white">PF · ESI · TDS</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Automated compliance engine</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#0F172A]/80 border border-slate-800/90 backdrop-blur-md text-left">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
              <span>CLOUD FABRIC</span>
              <Zap className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <p className="mt-2 text-2xl font-black text-white">99.98% SLA</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Isolated tenant schemas</p>
          </div>
        </div>

        {/* 6 Feature Pillars Grid */}
        <section id="features" className="mt-24 w-full text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#60A5FA]">
                Unified Talent &amp; Workforce Suite
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white tracking-tight">
                Six core pillars. Zero spreadsheet chaos.
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              Every module shares a single real-time employee graph—eliminating manual handoffs
              between recruiting, IT onboarding, payroll, and operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={pillar.step}
                  href={pillar.href}
                  className="group relative p-7 rounded-2xl bg-gradient-to-b from-[#0F172A] to-[#0B132B] border border-slate-800/90 hover:border-[#2563EB]/70 transition-all duration-200 shadow-lg hover:shadow-[#2563EB]/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-[#1E293B] border border-slate-700/70 text-[#60A5FA] flex items-center justify-center group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#60A5FA]/50 transition">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700/60">
                        {pillar.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#93C5FD] transition">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-800/70 flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-[#60A5FA] transition">
                    <span>MODULE {pillar.step}</span>
                    <span className="inline-flex items-center gap-1">
                      Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Multi-Subdomain Architecture Section */}
        <section
          id="solutions"
          className="mt-24 w-full p-8 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#0B132B] to-[#0F172A] border border-slate-800 text-left relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#60A5FA]">
                <Layers className="w-4 h-4" />
                <span>Official Multi-Subdomain Cloud Architecture</span>
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-black text-white">
                Built for scale across isolated subdomains
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 w-fit">
              <Globe className="w-3.5 h-3.5" />
              atsai.pro Cloud Fabric
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SUBDOMAINS.map((sub) => (
              <div
                key={sub.host}
                className="p-5 rounded-2xl bg-[#111C38]/90 border border-slate-800 hover:border-[#2563EB]/60 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-slate-400 text-[10px] tracking-wider">
                    {sub.label}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#2563EB]/15 text-[#60A5FA] border border-[#2563EB]/30">
                    {sub.badge}
                  </span>
                </div>
                <span className="font-bold text-white text-base block mt-2">{sub.host}</span>
                <p className="text-xs text-slate-400 mt-1">{sub.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pre-Footer CTA Banner */}
        <section className="mt-24 w-full p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-[#1D4ED8]/25 via-[#0F172A] to-[#2563EB]/20 border border-[#2563EB]/40 text-center relative overflow-hidden">
          <h2 className="text-3xl sm:text-4xl font-black text-white max-w-2xl mx-auto">
            Ready to modernize your entire talent lifecycle?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Deploy ATS AI for your organization in minutes—complete with AI screening,
            automated onboarding, and compliant payroll.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold shadow-xl shadow-[#2563EB]/30 transition inline-flex items-center justify-center gap-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold transition inline-flex items-center justify-center gap-2"
            >
              <span>Talk to Sales</span>
            </Link>
          </div>
        </section>
      </main>

      {/* Full Premium Multi-Column Footer */}
      <footer className="relative z-10 border-t border-slate-800/90 bg-[#050A17]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand & Direct Contact Column */}
            <div className="lg:col-span-4 space-y-4">
              <Link href="/" className="inline-flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#1D4ED8] to-[#2563EB] flex items-center justify-center text-white shadow-lg shadow-[#2563EB]/25">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-black text-xl tracking-tight text-white">ATS</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#2563EB] text-[10px] font-bold text-white font-mono">
                    AI
                  </span>
                </div>
              </Link>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                {BRAND.description}
              </p>
              <div className="pt-2 space-y-2 text-xs text-slate-300 font-mono">
                <a
                  href={`mailto:${BRAND.contactEmail}`}
                  className="flex items-center gap-2 hover:text-[#60A5FA] transition"
                >
                  <Mail className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>{BRAND.contactEmail}</span>
                </a>
                <a
                  href="tel:+14158904200"
                  className="flex items-center gap-2 hover:text-[#60A5FA] transition"
                >
                  <Phone className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>+1 (415) 890-4200</span>
                </a>
              </div>
              <div className="pt-2 flex items-center gap-4 text-xs font-mono text-slate-400">
                <a
                  href={BRAND.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  GitHub
                </a>
                <a
                  href={BRAND.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  LinkedIn
                </a>
                <a
                  href={BRAND.social.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  X / Twitter
                </a>
              </div>
            </div>

            {/* Platform Links */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                Platform
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li>
                  <Link href="/dashboard" className="hover:text-white transition">
                    Application Portal
                  </Link>
                </li>
                <li>
                  <Link href="/recruitment" className="hover:text-white transition">
                    AI Recruitment &amp; ATS
                  </Link>
                </li>
                <li>
                  <Link href="/recruitment/onboarding" className="hover:text-white transition">
                    Onboarding Radar
                  </Link>
                </li>
                <li>
                  <Link href="/payroll" className="hover:text-white transition">
                    Payroll &amp; Statutory
                  </Link>
                </li>
                <li>
                  <Link href="/performance" className="hover:text-white transition">
                    Performance &amp; OKRs
                  </Link>
                </li>
                <li>
                  <Link href="/field-service" className="hover:text-white transition">
                    Field Operations
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company & Legal */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                Company &amp; Legal
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li>
                  <Link href="/about" className="hover:text-white transition">
                    About ATS AI
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white transition">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white transition">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Agent & Developer Resources */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                Developers &amp; AI Agents
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-400 font-mono">
                <li>
                  <Link href="/llms.txt" className="hover:text-[#60A5FA] transition">
                    /llms.txt
                  </Link>
                </li>
                <li>
                  <Link
                    href="/.well-known/mcp/server-card.json"
                    className="hover:text-[#60A5FA] transition"
                  >
                    /.well-known/mcp/server-card.json
                  </Link>
                </li>
                <li>
                  <Link href="/robots.txt" className="hover:text-[#60A5FA] transition">
                    /robots.txt (Content-Signal)
                  </Link>
                </li>
                <li>
                  <Link href="/sitemap.xml" className="hover:text-[#60A5FA] transition">
                    /sitemap.xml
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Status Bar */}
          <div className="mt-14 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 {BRAND.legalName}. All rights reserved.</p>
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                All Systems Operational
              </span>
              <span className="text-slate-700">·</span>
              <span className="text-[#60A5FA]">https://atsai.pro</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
