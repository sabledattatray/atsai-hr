'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, Sparkles, X } from 'lucide-react';
import { BRAND } from '@atsai/config';

const NAV_LINKS = [
  { href: '#features', label: 'Platform' },
  { href: '/recruitment', label: 'ATS & Talent' },
  { href: '/recruitment/onboarding', label: 'Onboarding Radar' },
  { href: '/payroll', label: 'Payroll' },
  { href: '#solutions', label: 'Architecture' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function LandingHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#0B132B]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link href="/" className="flex items-center space-x-2.5 sm:space-x-3 group shrink-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#1D4ED8] via-[#2563EB] to-[#60A5FA] flex items-center justify-center font-bold text-white shadow-lg shadow-[#2563EB]/30 border border-[#60A5FA]/40 transition group-hover:scale-105">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center space-x-1.5">
              <span className="font-black text-xl sm:text-2xl tracking-tight text-white">ATS</span>
              <span className="px-1.5 py-0.5 rounded-md bg-[#2563EB] text-[10px] font-bold text-white tracking-widest font-mono shadow-xs">
                AI
              </span>
            </div>
            <p className="hidden sm:block text-[10px] font-mono text-slate-400 tracking-wider uppercase">
              {BRAND.tagline}
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-slate-300">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white transition whitespace-nowrap">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions + Mobile Toggle */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <Link
            href="/login"
            className="hidden sm:inline-flex text-xs font-semibold text-slate-300 hover:text-white transition px-3.5 py-2 rounded-lg hover:bg-slate-800/80"
          >
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="text-xs font-bold bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#3B82F6] hover:to-[#2563EB] text-white px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-lg shadow-[#2563EB]/30 border border-[#60A5FA]/30 transition flex items-center space-x-1.5 whitespace-nowrap"
          >
            <span>Launch App</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700/80 text-slate-200 hover:text-white hover:bg-slate-700/80 transition"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-800/80 bg-[#0B132B]/95 backdrop-blur-xl px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 mt-2 border-t border-slate-800/80 flex items-center gap-3">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center text-xs font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700 px-4 py-2.5 rounded-xl transition"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center text-xs font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] px-4 py-2.5 rounded-xl transition"
            >
              Launch App
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
