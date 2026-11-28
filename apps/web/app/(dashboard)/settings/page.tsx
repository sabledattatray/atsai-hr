'use client';

import React from 'react';
import Link from 'next/link';
import { Settings, ShieldCheck, GitMerge, Bell, Globe, Sliders, CheckCircle2 } from 'lucide-react';

const SETTINGS_SECTIONS = [
  { href: '/settings', title: 'General Settings', desc: 'Company profile, fiscal year, timezone, and branding logo.', icon: Settings },
  { href: '/settings/roles', title: 'Roles & Permissions', desc: 'Granular RBAC role policies and module access matrices.', icon: ShieldCheck },
  { href: '/settings/workflow', title: 'Workflow Automations', desc: 'Multi-level approval chains for leave, expenses, and requisitions.', icon: GitMerge },
  { href: '/settings', title: 'Notification Alerts', desc: 'Email digests, SMS gateways, and in-app bell notification settings.', icon: Bell },
  { href: '/settings', title: 'Localization & Currency', desc: 'Multi-currency formatting (INR, USD, EUR) and regional date styles.', icon: Globe },
  { href: '/settings', title: 'System Diagnostics', desc: 'Audit logs, Neon PostgreSQL connections, Redis queue status.', icon: Sliders },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6 w-full">
      <div>
        <p className="text-xs font-mono text-[#708681]">Settings / Configuration</p>
        <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
          Platform Administration & Settings
        </h1>
        <p className="text-xs text-[#708681] mt-0.5">
          Configure global multi-tenant organization policies, security settings, and integration APIs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SETTINGS_SECTIONS.map((sec) => {
          const Icon = sec.icon;
          return (
            <Link
              key={sec.title}
              href={sec.href}
              className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-5 shadow-sm space-y-3 hover:border-[#2563EB] transition group"
            >
              <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] dark:bg-[#1f3a38] text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero group-hover:text-[#2563EB] transition">{sec.title}</h3>
              <p className="text-xs text-[#708681] leading-relaxed">{sec.desc}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
