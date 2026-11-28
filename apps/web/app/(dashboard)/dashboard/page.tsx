'use client';

import React from 'react';
import { useAuth } from '../../../context/auth-context';
import {
  ShieldCheck,
  Server,
  Database,
  Building,
  KeyRound,
  CheckCircle2,
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-950/70 to-slate-900 border border-indigo-800/40 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
            Workspace Active
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Welcome back, {user?.firstName}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Tenant: <strong className="text-slate-200">{user?.tenantName || 'Platform Super Admin'}</strong> ({user?.tenantSlug || 'system'})
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-emerald-950/60 border border-emerald-800/80 px-3.5 py-1.5 rounded-full text-emerald-300 text-xs font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Foundation & Multi-Tenancy Active</span>
        </div>
      </div>

      {/* Architecture Verification Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-indigo-950 text-indigo-400 flex items-center justify-center mb-4">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-white">Multi-Tenant Isolation</h3>
          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
            Automatic tenant scoping via middleware & Prisma query extensions. Isolated for <strong className="text-slate-200">{user?.tenantSlug}</strong>.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
            <span className="text-slate-500">Tenant ID</span>
            <span className="font-mono text-[11px] text-indigo-300 truncate max-w-[140px]">
              {user?.tenantId || 'GLOBAL'}
            </span>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-indigo-950 text-indigo-400 flex items-center justify-center mb-4">
            <KeyRound className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-white">RBAC Permissions</h3>
          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
            Role assigned: <span className="text-indigo-300 font-semibold">{user?.roles.join(', ')}</span> with argon2id authentication.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
            <span className="text-slate-500">SuperAdmin Privilege</span>
            <span className="text-slate-200 font-medium">{user?.isSuperAdmin ? 'True' : 'False'}</span>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-indigo-950 text-indigo-400 flex items-center justify-center mb-4">
            <Database className="w-5 h-5" />
          </div>
          <h3 className="text-base font-semibold text-white">Database & Audit Trail</h3>
          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
            Relational PostgreSQL schema with automated audit logging for every privileged action.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
            <span className="text-slate-500">ORM</span>
            <span className="text-emerald-400 font-medium">Prisma v6</span>
          </div>
        </div>
      </div>

      {/* Phase Roadmap Progress */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <h3 className="text-base font-semibold text-white mb-4">Product Build Order Progress</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-emerald-900/40">
            <div className="flex items-center space-x-3">
              <span className="w-6 h-6 rounded-full bg-emerald-900/60 text-emerald-400 flex items-center justify-center text-xs font-bold">1</span>
              <div>
                <span className="text-sm font-medium text-white block">Phase 1: Architecture & Foundation</span>
                <span className="text-xs text-slate-400">Auth, Multi-Tenant Database, RBAC, Monorepo & Docker</span>
              </div>
            </div>
            <span className="text-xs bg-emerald-950 text-emerald-400 border border-emerald-800 px-2.5 py-1 rounded-full font-medium">
              Completed
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800/60">
            <div className="flex items-center space-x-3">
              <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center text-xs font-bold">2</span>
              <div>
                <span className="text-sm font-medium text-slate-300 block">Phase 2: Core HR + Organisation</span>
                <span className="text-xs text-slate-500">Employee records, organisation setup, dashboards & user portals</span>
              </div>
            </div>
            <span className="text-xs bg-slate-800 text-slate-400 px-2.5 py-1 rounded-full font-medium">
              Next Up
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800/60">
            <div className="flex items-center space-x-3">
              <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center text-xs font-bold">3</span>
              <div>
                <span className="text-sm font-medium text-slate-300 block">Phase 3: Recruitment + Onboarding</span>
                <span className="text-xs text-slate-500">Careers portal, ATS, interviews, offers & onboarding</span>
              </div>
            </div>
            <span className="text-xs bg-slate-800 text-slate-500 px-2.5 py-1 rounded-full font-medium">
              Queued
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
