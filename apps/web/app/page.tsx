import Link from 'next/link';
import { ShieldCheck, Building2, Users2, FileText, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      {/* Top Navigation */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-indigo-500/30">
              N
            </div>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              NEXORA HR
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-300 hover:text-white transition px-4 py-2"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg shadow-md shadow-indigo-600/30 transition flex items-center space-x-1.5"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-20 text-center flex flex-col items-center">
        <div className="inline-flex items-center space-x-2 bg-indigo-950/80 border border-indigo-700/50 px-3.5 py-1.5 rounded-full text-indigo-300 text-xs font-medium mb-8">
          <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-pulse" />
          <span>Multi-Tenant Enterprise Architecture Ready</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-4xl leading-tight sm:leading-none">
          Unified Human Capital Management for Modern Enterprise
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl font-light">
          From talent acquisition to payroll, attendance, compliance, and exit management.
          NEXORA HR brings every step of the employee lifecycle into one high-performance platform.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link
            href="/register"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-600/30 transition flex items-center justify-center space-x-2"
          >
            <span>Create Workspace</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-slate-700 hover:border-slate-500 text-slate-200 font-medium transition flex items-center justify-center"
          >
            Sign In to Organization
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left w-full">
          <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/60 hover:border-indigo-500/50 transition">
            <div className="w-12 h-12 rounded-lg bg-indigo-900/60 text-indigo-400 flex items-center justify-center mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white">Multi-Tenant Isolation</h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Strict database-level and query-level multi-tenancy ensures data confidentiality across all organizational entities.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/60 hover:border-indigo-500/50 transition">
            <div className="w-12 h-12 rounded-lg bg-indigo-900/60 text-indigo-400 flex items-center justify-center mb-5">
              <Users2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white">Granular RBAC System</h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              19 specialized roles and module-level permission enforcement from SuperAdmin to Employee self-service.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/60 hover:border-indigo-500/50 transition">
            <div className="w-12 h-12 rounded-lg bg-indigo-900/60 text-indigo-400 flex items-center justify-center mb-5">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white">Indian Statutory & Global Scale</h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Built for Indian statutory standards (PF, ESI, TDS, PT) with flexible multi-currency and timezone internationalization.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-xs text-slate-500">
        <p>© 2026 NEXORA HR. Enterprise Human Capital Management Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
