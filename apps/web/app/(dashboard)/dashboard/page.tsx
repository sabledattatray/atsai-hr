'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../../../context/auth-context';
import { StatCard } from '../../../components/ui/StatCard';
import { StatusBadge } from '../../../components/ui/StatusBadge';
import {
  Download,
  UserPlus,
  Users,
  CalendarCheck,
  Calendar,
  Briefcase,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Cake,
  Award,
  Video,
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeRange, setActiveRange] = useState<'7 Days' | '30 Days' | '3 Months' | '12 Months'>('7 Days');

  // Interactive sample state for quick leave approval
  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: 'LR-101',
      employee: 'Sarah Jenkins',
      role: 'Staff Systems Architect',
      type: 'Casual Leave',
      dates: '02 Dec - 04 Dec (3 days)',
      reason: 'Family event',
      status: 'pending',
    },
    {
      id: 'LR-102',
      employee: 'Rajesh Kumar',
      role: 'Senior Backend Engineer',
      type: 'Sick Leave',
      dates: '30 Nov (1 day)',
      reason: 'Medical appointment',
      status: 'pending',
    },
    {
      id: 'LR-103',
      employee: 'Priya Sharma',
      role: 'Product Lead',
      type: 'Earned Leave',
      dates: '08 Dec - 12 Dec (5 days)',
      reason: 'Annual vacation',
      status: 'pending',
    },
  ]);

  const handleLeaveAction = (id: string, action: 'approved' | 'rejected') => {
    setLeaveRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: action } : req)),
    );
  };

  return (
    <div className="space-y-6">
      {/* 1. SECTION 7: DASHBOARD HERO SECTION */}
      <div className="relative rounded-2xl bg-[#203B38] text-white overflow-hidden fsm-chamfer-banner shadow-md border border-[#2e595b]">
        {/* Subtle grid pattern & glow */}
        <div className="absolute inset-0 fsm-grid-pattern opacity-70 pointer-events-none" />
        <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-[#197D74]/20 blur-3xl pointer-events-none" />

        <div className="relative p-6 sm:p-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          {/* Left Greeting & Subtitle */}
          <div className="space-y-3 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-[#132827] border border-[#2b5451] text-[11px] font-mono text-[#C7E86B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C7E86B] animate-pulse" />
                <span>HR Operations Live</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#132827]/80 text-emerald-100 text-[11px] font-mono">
                Workforce Active
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#132827]/50 text-slate-300 text-[11px] font-mono">
                28 Nov 2026
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight font-hero leading-tight">
              Good morning,<br />
              <span className="text-[#C7E86B]">Welcome back.</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
              Your workforce overview is ready. Here is what is happening across your organization today.
            </p>
          </div>

          {/* Right HR Intelligence Panel & Actions */}
          <div className="w-full lg:w-84 bg-[#142927]/90 border border-[#2b5451] rounded-xl p-4.5 space-y-3.5 backdrop-blur-sm shadow-inner">
            <div className="flex items-center justify-between text-[11px] text-slate-300 font-mono">
              <span className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-[#C7E86B]" />
                <span className="font-semibold text-white">Workforce Intelligence</span>
              </span>
              <span className="text-[#A1C8B9]">09:42 IST</span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-[#0e1d1c] p-2.5 rounded-lg border border-[#1b3d3b]">
                <p className="text-[10px] text-[#A1C8B9] font-mono uppercase">Attendance Compliance</p>
                <p className="text-xl font-bold text-white font-hero">94.8%</p>
                <span className="text-[10px] text-[#C7E86B] font-mono">+1.2% vs target</span>
              </div>
              <div className="bg-[#0e1d1c] p-2.5 rounded-lg border border-[#1b3d3b]">
                <p className="text-[10px] text-[#A1C8B9] font-mono uppercase">Pending Approvals</p>
                <p className="text-xl font-bold text-[#D9A52C] font-hero">7 Items</p>
                <span className="text-[10px] text-slate-300 font-mono">3 leaves, 4 expenses</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2 pt-1">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2 px-3 bg-[#1d3d3a] hover:bg-[#27534f] text-slate-200 text-xs font-semibold rounded-lg border border-[#33635f] transition flex items-center justify-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5 text-[#A1C8B9]" />
                <span>Export Report</span>
              </button>

              <Link
                href="/employees/new"
                className="flex-1 py-2 px-3 bg-[#C7E86B] hover:bg-[#b8dd5a] text-slate-950 text-xs font-bold rounded-lg transition flex items-center justify-center space-x-1.5 shadow-sm"
              >
                <UserPlus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Add Employee</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SECTION 8: 5 HRMS KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
        <StatCard
          label="Total Employees"
          value="248"
          description="Active workforce"
          comparison="+4.2%"
          isPositive={true}
          progressPercent={88}
          progressColor="bg-[#197D74]"
          icon={Users}
          href="/employees"
        />
        <StatCard
          label="Present Today"
          value="231"
          description="92.6% attendance rate"
          comparison="+1.8%"
          isPositive={true}
          progressPercent={92.6}
          progressColor="bg-[#19836F]"
          icon={CalendarCheck}
          href="/attendance"
        />
        <StatCard
          label="On Leave"
          value="12"
          description="Approved leave today"
          comparison="-2.1%"
          isPositive={false}
          progressPercent={15}
          progressColor="bg-[#D9A52C]"
          icon={Calendar}
          href="/attendance#leave"
        />
        <StatCard
          label="Open Positions"
          value="18"
          description="Active requisitions"
          comparison="+3.5%"
          isPositive={true}
          progressPercent={65}
          progressColor="bg-[#438FA6]"
          icon={Briefcase}
          href="/recruitment"
        />
        <StatCard
          label="Payroll Status"
          value="94%"
          description="Processing completion"
          comparison="+6.2%"
          isPositive={true}
          progressPercent={94}
          progressColor="bg-[#C7E86B]"
          icon={DollarSign}
          href="/payroll"
        />
      </div>

      {/* 3. SECTION 9: MAIN ANALYTICS DASHBOARD (60% / 40%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 60% Card: Workforce Analytics */}
        <div className="lg:col-span-7 bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div>
              <p className="text-[11px] font-bold text-[#708681] dark:text-[#9cb4ae] uppercase tracking-wider font-mono">
                Workforce Analytics
              </p>
              <h3 className="text-base font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">
                Workforce Growth & Movements
              </h3>
            </div>

            {/* Period Selector Tabs */}
            <div className="inline-flex rounded-lg border border-[#D8E0D8] dark:border-[#233e3b] p-0.5 bg-[#F3F2EA] dark:bg-[#111e1f] text-xs font-semibold self-start sm:self-auto">
              {(['7 Days', '30 Days', '3 Months', '12 Months'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setActiveRange(range)}
                  className={`px-2.5 py-1 rounded-md transition ${
                    activeRange === range
                      ? 'bg-[#197D74] text-white shadow-xs font-bold'
                      : 'text-[#708681] hover:text-[#17333A] dark:hover:text-white'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Metric Legend Pills */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#197D74]" />
              <span className="text-[#17333A] dark:text-[#e6f0ed] font-bold">Total Employees (248)</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D9A52C]" />
              <span className="text-[#708681] dark:text-[#9cb4ae]">New Joiners (+14)</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#A1C8B9]" />
              <span className="text-[#708681] dark:text-[#9cb4ae]">Exits (-3)</span>
            </span>
          </div>

          {/* SVG Smooth Curve Area Chart */}
          <div className="relative h-56 w-full pt-4">
            <svg viewBox="0 0 500 160" className="w-full h-full overflow-visible" preserveAspectRatio="none">
              <defs>
                <linearGradient id="workforceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#197D74" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#197D74" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1="30" x2="500" y2="30" stroke="#E5F1ED" strokeDasharray="3 3" />
              <line x1="0" y1="75" x2="500" y2="75" stroke="#E5F1ED" strokeDasharray="3 3" />
              <line x1="0" y1="120" x2="500" y2="120" stroke="#E5F1ED" strokeDasharray="3 3" />

              {/* Total Employees Area & Curve (Primary Teal) */}
              <path
                d="M 0 130 C 70 125, 120 100, 180 105 C 240 110, 300 70, 360 65 C 420 60, 460 35, 500 30 L 500 150 L 0 150 Z"
                fill="url(#workforceGradient)"
              />
              <path
                d="M 0 130 C 70 125, 120 100, 180 105 C 240 110, 300 70, 360 65 C 420 60, 460 35, 500 30"
                fill="none"
                stroke="#197D74"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* New Joiners Line (Amber) */}
              <path
                d="M 0 145 C 80 140, 140 130, 200 132 C 260 135, 320 120, 380 115 C 430 110, 470 95, 500 90"
                fill="none"
                stroke="#D9A52C"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              {/* Tooltip on Milestone */}
              <g transform="translate(360, 65)">
                <circle r="4" fill="#C7E86B" stroke="#197D74" strokeWidth="2" />
                <rect x="-35" y="-28" width="70" height="20" rx="4" fill="#103332" />
                <text x="0" y="-14" fill="#C7E86B" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  248 active
                </text>
              </g>
            </svg>

            {/* X Axis Labels */}
            <div className="flex justify-between text-[10px] text-[#708681] dark:text-[#9cb4ae] font-mono pt-1">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </div>

        {/* Right 40% Card: Workforce Distribution */}
        <div className="lg:col-span-5 bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold text-[#708681] dark:text-[#9cb4ae] uppercase tracking-wider font-mono">
                Workforce Distribution
              </p>
              <h3 className="text-base font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">
                Work Model Breakdown
              </h3>
            </div>
            <Link
              href="/employees"
              className="text-xs text-[#197D74] dark:text-[#C7E86B] font-semibold hover:underline flex items-center space-x-1"
            >
              <span>View Roster</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          {/* Donut Chart & Breakdown */}
          <div className="flex items-center justify-around py-2">
            {/* SVG Donut */}
            <div className="relative w-32 h-32 flex-shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                {/* Background Ring */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#E5F1ED" strokeWidth="3.8" />
                {/* Office 42% */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#197D74"
                  strokeWidth="3.8"
                  strokeDasharray="42 58"
                  strokeDashoffset="0"
                />
                {/* Field 30% */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#D9A52C"
                  strokeWidth="3.8"
                  strokeDasharray="30 70"
                  strokeDashoffset="-42"
                />
                {/* Hybrid 18% */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#A1C8B9"
                  strokeWidth="3.8"
                  strokeDasharray="18 82"
                  strokeDashoffset="-72"
                />
                {/* Remote 10% */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#438FA6"
                  strokeWidth="3.8"
                  strokeDasharray="10 90"
                  strokeDashoffset="-90"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-black text-[#17333A] dark:text-white font-hero">248</span>
                <span className="text-[10px] text-[#708681] uppercase font-mono font-bold">Total Staff</span>
              </div>
            </div>

            {/* Category Progress Legend */}
            <div className="space-y-2 flex-1 pl-4 text-xs">
              <div>
                <div className="flex justify-between text-[#17333A] dark:text-[#e6f0ed] font-medium mb-0.5">
                  <span className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#197D74]" />
                    <span>Office Staff</span>
                  </span>
                  <span className="font-mono font-bold">104 (42%)</span>
                </div>
                <div className="w-full bg-[#E5F1ED] dark:bg-[#1f3a38] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#197D74] h-full rounded-full" style={{ width: '42%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#17333A] dark:text-[#e6f0ed] font-medium mb-0.5">
                  <span className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#D9A52C]" />
                    <span>Field Operations</span>
                  </span>
                  <span className="font-mono font-bold">74 (30%)</span>
                </div>
                <div className="w-full bg-[#E5F1ED] dark:bg-[#1f3a38] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#D9A52C] h-full rounded-full" style={{ width: '30%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#17333A] dark:text-[#e6f0ed] font-medium mb-0.5">
                  <span className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#A1C8B9]" />
                    <span>Hybrid Model</span>
                  </span>
                  <span className="font-mono font-bold">45 (18%)</span>
                </div>
                <div className="w-full bg-[#E5F1ED] dark:bg-[#1f3a38] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#A1C8B9] h-full rounded-full" style={{ width: '18%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#17333A] dark:text-[#e6f0ed] font-medium mb-0.5">
                  <span className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#438FA6]" />
                    <span>Fully Remote</span>
                  </span>
                  <span className="font-mono font-bold">25 (10%)</span>
                </div>
                <div className="w-full bg-[#E5F1ED] dark:bg-[#1f3a38] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#438FA6] h-full rounded-full" style={{ width: '10%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Shift Coverage Strip */}
          <div className="pt-2 border-t border-[#D8E0D8] dark:border-[#233e3b] flex items-center justify-between text-xs font-mono">
            <div>
              <span className="text-[#708681]">Morning Shift (06:00-14:00): </span>
              <span className="font-bold text-[#19836F]">92%</span>
            </div>
            <div>
              <span className="text-[#708681]">General Shift (09:00-18:00): </span>
              <span className="font-bold text-[#19836F]">96%</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. SECTION 10: SECONDARY DASHBOARD SECTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left (7 cols): Leave Approvals & Recruitment Pipeline */}
        <div className="lg:col-span-7 space-y-5">
          {/* Leave Approvals Action Card */}
          <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-5 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold text-[#708681] dark:text-[#9cb4ae] uppercase tracking-wider font-mono">
                  Pending Approvals
                </p>
                <h4 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">
                  Leave Management Requests
                </h4>
              </div>
              <Link
                href="/attendance#leave"
                className="text-xs text-[#197D74] dark:text-[#C7E86B] font-semibold hover:underline"
              >
                View all ({leaveRequests.length})
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono">
                    <th className="pb-2 font-medium">Employee</th>
                    <th className="pb-2 font-medium">Type</th>
                    <th className="pb-2 font-medium">Duration</th>
                    <th className="pb-2 font-medium">Status</th>
                    <th className="pb-2 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
                  {leaveRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                      <td className="py-2.5">
                        <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{req.employee}</p>
                        <p className="text-[10px] text-[#708681]">{req.role}</p>
                      </td>
                      <td className="py-2.5 text-[#17333A] dark:text-[#e6f0ed]">{req.type}</td>
                      <td className="py-2.5 text-[#708681] dark:text-[#9cb4ae] font-mono">{req.dates}</td>
                      <td className="py-2.5">
                        <StatusBadge status={req.status} />
                      </td>
                      <td className="py-2.5 text-right space-x-1.5">
                        {req.status === 'pending' ? (
                          <>
                            <button
                              onClick={() => handleLeaveAction(req.id, 'approved')}
                              className="px-2 py-1 bg-[#19836F] hover:bg-[#14665F] text-white rounded text-[11px] font-semibold transition"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleLeaveAction(req.id, 'rejected')}
                              className="px-2 py-1 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded text-[11px] font-semibold transition"
                            >
                              Reject
                            </button>
                          </>
                        ) : (
                          <span className="text-[11px] font-mono text-[#708681]">Action recorded</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recruitment Pipeline Widget */}
          <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold text-[#708681] dark:text-[#9cb4ae] uppercase tracking-wider font-mono">
                  ATS Talent Acquisition
                </p>
                <h4 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">
                  Recruitment Pipeline Funnel
                </h4>
              </div>
              <Link
                href="/recruitment"
                className="text-xs text-[#197D74] dark:text-[#C7E86B] font-semibold hover:underline"
              >
                Open ATS Board →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1 text-center">
              <div className="bg-[#F3F2EA] dark:bg-[#1a2f30] p-2.5 rounded-lg border border-[#D8E0D8] dark:border-[#233e3b]">
                <p className="text-[10px] text-[#708681] uppercase font-mono">Applied</p>
                <p className="text-lg font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">142</p>
              </div>
              <div className="bg-[#F3F2EA] dark:bg-[#1a2f30] p-2.5 rounded-lg border border-[#D8E0D8] dark:border-[#233e3b]">
                <p className="text-[10px] text-[#708681] uppercase font-mono">Screening</p>
                <p className="text-lg font-bold text-[#438FA6] font-hero">56</p>
              </div>
              <div className="bg-[#F3F2EA] dark:bg-[#1a2f30] p-2.5 rounded-lg border border-[#D8E0D8] dark:border-[#233e3b]">
                <p className="text-[10px] text-[#708681] uppercase font-mono">Interview</p>
                <p className="text-lg font-bold text-[#D9A52C] font-hero">28</p>
              </div>
              <div className="bg-[#F3F2EA] dark:bg-[#1a2f30] p-2.5 rounded-lg border border-[#D8E0D8] dark:border-[#233e3b]">
                <p className="text-[10px] text-[#708681] uppercase font-mono">Offered</p>
                <p className="text-lg font-bold text-[#A1C8B9] font-hero">6</p>
              </div>
              <div className="bg-[#F3F2EA] dark:bg-[#1a2f30] p-2.5 rounded-lg border border-[#D8E0D8] dark:border-[#233e3b]">
                <p className="text-[10px] text-[#708681] uppercase font-mono">Hired</p>
                <p className="text-lg font-bold text-[#19836F] font-hero">14</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right (5 cols): Activity Timeline & Upcoming Milestones */}
        <div className="lg:col-span-5 space-y-5">
          {/* Recent Activity Timeline */}
          <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-5 shadow-sm space-y-3.5">
            <p className="text-[11px] font-bold text-[#708681] dark:text-[#9cb4ae] uppercase tracking-wider font-mono">
              Live Audit Stream
            </p>
            <h4 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">
              Recent Organizational Activity
            </h4>

            <div className="space-y-3 pt-1 text-xs">
              <div className="flex items-start space-x-2.5">
                <span className="w-2 h-2 rounded-full bg-[#19836F] mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-[#17333A] dark:text-[#e6f0ed]">
                    Elena Rostova onboarded
                  </p>
                  <p className="text-[11px] text-[#708681]">Added as Lead UX Researcher in Design dept.</p>
                  <span className="text-[10px] text-[#91A29B] font-mono">15m ago</span>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <span className="w-2 h-2 rounded-full bg-[#D9A52C] mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-[#17333A] dark:text-[#e6f0ed]">
                    Monthly Payroll Run (94%)
                  </p>
                  <p className="text-[11px] text-[#708681]">Processed statutory deductions and salaries.</p>
                  <span className="text-[10px] text-[#91A29B] font-mono">2h ago</span>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <span className="w-2 h-2 rounded-full bg-[#438FA6] mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-[#17333A] dark:text-[#e6f0ed]">
                    Interview scheduled
                  </p>
                  <p className="text-[11px] text-[#708681]">Final round for Senior DevOps candidate.</p>
                  <span className="text-[10px] text-[#91A29B] font-mono">4h ago</span>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Events & Anniversaries */}
          <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-5 shadow-sm space-y-3">
            <p className="text-[11px] font-bold text-[#708681] dark:text-[#9cb4ae] uppercase tracking-wider font-mono">
              Workforce Moments
            </p>
            <h4 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">
              Upcoming Events & Anniversaries
            </h4>

            <div className="space-y-2 pt-1 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#F3F2EA] dark:bg-[#1a2f30]">
                <div className="flex items-center space-x-2">
                  <Cake className="w-4 h-4 text-rose-500" />
                  <div>
                    <p className="font-semibold text-[#17333A] dark:text-[#e6f0ed]">Amit Patel</p>
                    <p className="text-[10px] text-[#708681]">Birthday · 01 Dec</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded font-bold">
                  In 3 days
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#F3F2EA] dark:bg-[#1a2f30]">
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-[#D9A52C]" />
                  <div>
                    <p className="font-semibold text-[#17333A] dark:text-[#e6f0ed]">Sarah Jenkins</p>
                    <p className="text-[10px] text-[#708681]">3rd Work Anniversary</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-bold">
                  05 Dec
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
