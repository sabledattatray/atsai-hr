'use client';

import React from 'react';
import { ShieldCheck, Plus, Key, Lock, Check } from 'lucide-react';
import { StatCard } from '../../../../components/ui/StatCard';
import { StatusBadge } from '../../../../components/ui/StatusBadge';

const ROLES = [
  { id: 'ROL-01', name: 'Super Administrator', usersCount: 2, desc: 'Full multi-tenant system privileges, audit access, and database maintenance.' },
  { id: 'ROL-02', name: 'Company Admin / HR Director', usersCount: 4, desc: 'Complete organization setup, payroll execution, and salary band management.' },
  { id: 'ROL-03', name: 'Reporting Manager', usersCount: 24, desc: 'Approve team leave, performance reviews, shift rosters, and expense vouchers.' },
  { id: 'ROL-04', name: 'Field Service Lead', usersCount: 12, desc: 'Dispatch routes, fleet vehicle allocations, and technician inventory trunk stock.' },
  { id: 'ROL-05', name: 'Standard Employee', usersCount: 206, desc: 'Self-service portal: punch-in, apply leave, view payslips, submit claims.' },
];

export default function RolesPage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">Settings / Roles & Permissions</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Role-Based Access Control (RBAC)
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Configure permission matrices, fine-grained access policies, and user privilege tiers.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Create Custom Role</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Configured Roles" value="8" description="System & custom organization roles" progressPercent={80} progressColor="bg-[#2563EB]" />
        <StatCard label="Assigned Users" value="248" description="Active workforce mapped to RBAC" progressPercent={100} progressColor="bg-[#2563EB]" />
        <StatCard label="Permissions" value="64" description="Granular module API scopes" progressPercent={95} progressColor="bg-[#438FA6]" />
      </div>

      <div className="space-y-3">
        {ROLES.map((r) => (
          <div key={r.id} className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2.5">
                <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
                <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">{r.name}</h3>
                <span className="text-[10px] font-mono bg-[#EFF6FF] text-[#2563EB] px-2 py-0.5 rounded font-bold">{r.usersCount} users</span>
              </div>
              <p className="text-xs text-[#708681]">{r.desc}</p>
            </div>
            <button className="text-xs text-[#2563EB] font-bold hover:underline self-start sm:self-auto">Configure Permissions →</button>
          </div>
        ))}
      </div>
    </div>
  );
}
