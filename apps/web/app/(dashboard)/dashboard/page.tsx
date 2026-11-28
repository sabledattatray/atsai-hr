'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../../../context/auth-context';
import { apiRequest } from '../../../lib/api-client';
import { HRDashboardStats } from '@nexora/types';
import {
  Users,
  UserCheck,
  Clock,
  AlertTriangle,
  Building,
  ShieldCheck,
  ChevronRight,
  Plus,
  Loader2,
  CheckCircle2,
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<HRDashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        setIsLoading(true);
        const res = await apiRequest<HRDashboardStats>('/employees/stats');
        setStats(res);
      } catch (err) {
        console.error('Failed to load HR stats:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-950/80 to-slate-900 border border-indigo-800/40 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
        <div>
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
            Enterprise HRMS Active
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Welcome back, {user?.firstName}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Tenant: <strong className="text-slate-200">{user?.tenantName || 'Platform Super Admin'}</strong> ({user?.tenantSlug || 'system'})
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/employees/new"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold shadow-md shadow-indigo-600/30 transition flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Employee</span>
          </Link>
          <div className="flex items-center space-x-2 bg-emerald-950/60 border border-emerald-800/80 px-3.5 py-2 rounded-lg text-emerald-300 text-xs font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Core HR Operational</span>
          </div>
        </div>
      </div>

      {/* Headcount Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-slate-400">Total Workforce</p>
            <h3 className="text-3xl font-extrabold text-white mt-2">
              {isLoading ? '...' : stats?.totalEmployees ?? 0}
            </h3>
            <p className="text-[11px] text-slate-500 mt-1">Active headcount in tenant</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-950/70 border border-indigo-800/50 flex items-center justify-center text-indigo-400">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-emerald-400">Confirmed Active</p>
            <h3 className="text-3xl font-extrabold text-white mt-2">
              {isLoading ? '...' : stats?.activeCount ?? 0}
            </h3>
            <p className="text-[11px] text-slate-500 mt-1">Confirmed staff members</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-950/70 border border-emerald-800/50 flex items-center justify-center text-emerald-400">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-amber-400">In Probation</p>
            <h3 className="text-3xl font-extrabold text-white mt-2">
              {isLoading ? '...' : stats?.probationCount ?? 0}
            </h3>
            <p className="text-[11px] text-slate-500 mt-1">Under probation review</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-950/70 border border-amber-800/50 flex items-center justify-center text-amber-400">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-orange-400">Notice Period</p>
            <h3 className="text-3xl font-extrabold text-white mt-2">
              {isLoading ? '...' : stats?.noticeCount ?? 0}
            </h3>
            <p className="text-[11px] text-slate-500 mt-1">Active resignation notice</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-orange-950/70 border border-orange-800/50 flex items-center justify-center text-orange-400">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Grid: Department Distribution & Recent Joiners */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Breakdown */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-white">Department Headcount</h3>
            <Link href="/organization" className="text-xs text-indigo-400 hover:text-indigo-300">
              Manage Org
            </Link>
          </div>

          <div className="space-y-3">
            {stats?.departmentBreakdown?.map((dept) => (
              <div key={dept.departmentName} className="p-3 rounded-xl bg-slate-950 border border-slate-800/70 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span className="text-sm font-medium text-slate-200">{dept.departmentName}</span>
                </div>
                <span className="font-mono text-xs font-bold text-white bg-slate-800 px-2.5 py-0.5 rounded-full">
                  {dept.count}
                </span>
              </div>
            ))}
            {(!stats?.departmentBreakdown || stats.departmentBreakdown.length === 0) && (
              <p className="text-xs text-slate-500 italic">No departments configured yet.</p>
            )}
          </div>
        </div>

        {/* Recent Joiners Table */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-white">Recent Joiners & Onboarding</h3>
            <Link href="/employees" className="text-xs text-indigo-400 hover:text-indigo-300">
              View All Directory
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-slate-500 border-b border-slate-800">
                <tr>
                  <th className="pb-3">Employee</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Department</th>
                  <th className="pb-3">Joined Date</th>
                  <th className="pb-3 text-right">Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {stats?.recentJoiners?.map((emp) => (
                  <tr key={emp.id} className="hover:bg-slate-800/30 transition">
                    <td className="py-3 font-medium text-white">
                      {emp.firstName} {emp.lastName}
                    </td>
                    <td className="py-3 text-xs text-slate-300">{emp.designation?.name || 'Staff'}</td>
                    <td className="py-3 text-xs text-slate-400">{emp.department?.name || 'General'}</td>
                    <td className="py-3 text-xs text-slate-500">
                      {new Date(emp.joiningDate).toLocaleDateString()}
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        href={`/employees/${emp.id}`}
                        className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                      >
                        Details →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Build Order Roadmap */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-base font-semibold text-white mb-4">PRD Build Order Progress</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-emerald-900/60">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Phase 1 • Done</span>
            <h4 className="text-sm font-semibold text-white mt-1">Foundation & Architecture</h4>
            <p className="text-[11px] text-slate-400 mt-1">Monorepo, NestJS, Prisma, Auth rotation, Tenant isolation, Docker</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-emerald-900/60">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Phase 2 • Done</span>
            <h4 className="text-sm font-semibold text-white mt-1">Core HR & Organisation</h4>
            <p className="text-[11px] text-slate-400 mt-1">Departments, Designations, Employee Master, Statutory PAN/UAN, Self-Service</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">Phase 3 • Next</span>
            <h4 className="text-sm font-semibold text-white mt-1">Recruitment + Onboarding</h4>
            <p className="text-[11px] text-slate-400 mt-1">Careers portal, ATS, interview scheduling, offer letters & onboarding workflows</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/60 opacity-60">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Phase 4 • Queued</span>
            <h4 className="text-sm font-semibold text-white mt-1">Workforce Operations</h4>
            <p className="text-[11px] text-slate-400 mt-1">Attendance check-in/out, Leave management, Shifts & Indian Payroll</p>
          </div>
        </div>
      </div>
    </div>
  );
}
