'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../../../context/auth-context';
import {
  Download,
  Plus,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Clock,
  Users,
  Activity,
  Layers,
  CheckCircle2,
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeRange, setActiveRange] = useState<'7 Days' | '30 Days' | '3 Months' | '12 Months'>('7 Days');

  return (
    <div className="space-y-6">
      {/* 1. Chamfered Hero Banner (Exact match from reference image) */}
      <div className="relative rounded-2xl bg-[#0c2325] border border-[#234749] text-white overflow-hidden fsm-chamfer-banner shadow-sm">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 fsm-grid-pattern opacity-60 pointer-events-none" />

        <div className="relative p-6 sm:p-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          {/* Left Title & Status */}
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-[#183d3f] border border-[#2e595b] text-[11px] font-mono text-[#bef264]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#bef264] animate-pulse" />
                <span>Live Operations</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#183d3f]/60 text-slate-300 text-[11px] font-mono">
                85 Zones Active
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Good morning, <span className="text-[#bef264]">{user?.firstName || 'Avery'}.</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              The field is moving. Here is the signal that matters before the next dispatch decision.
            </p>
          </div>

          {/* Right Widget: Network Pulse */}
          <div className="w-full lg:w-80 bg-[#102f32]/90 border border-[#2a5052] rounded-xl p-4 space-y-3 backdrop-blur-sm">
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>Network Pulse / 09:42</span>
            </div>

            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-extrabold text-white tracking-tight">94.8%</span>
            </div>

            <p className="text-[11px] text-slate-300 leading-normal">
              SLA compliance is one point below target. North zone is carrying the pressure.
            </p>

            <div className="flex items-center space-x-2 pt-1">
              <button className="flex-1 py-1.5 px-3 rounded-lg bg-[#183d3f] hover:bg-[#204e50] text-xs font-semibold text-white flex items-center justify-center space-x-1.5 border border-[#2e595b] transition">
                <Download className="w-3.5 h-3.5" />
                <span>Export</span>
              </button>
              <Link
                href="/employees/new"
                className="flex-1 py-1.5 px-3 rounded-lg bg-[#bef264] hover:bg-[#a3e635] text-xs font-bold text-slate-950 flex items-center justify-center space-x-1.5 shadow-sm transition"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
                <span>Create job</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Row of 5 KPI Summary Cards (Exact match from reference image) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1 */}
        <div className="bg-[#fbfaf5] border border-[#d6ded7] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-[#64777c]">
            <span>Active Jobs</span>
            <span className="text-[11px] font-mono text-slate-500 font-semibold">-12.4%</span>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-[#16292e]">128</span>
            <p className="text-[11px] text-[#71817e] mt-0.5">38 working • 64 moving</p>
          </div>
          <div className="w-full bg-[#e3e9e2] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#1f786f] h-full rounded-full" style={{ width: '62%' }} />
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-[#fbfaf5] border border-[#d6ded7] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-[#64777c]">
            <span>Field Technicians</span>
            <span className="text-[11px] font-mono text-emerald-600 font-semibold">+5.2%</span>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-[#16292e]">86 / 112</span>
            <p className="text-[11px] text-[#71817e] mt-0.5">76.8% utilization</p>
          </div>
          <div className="w-full bg-[#e3e9e2] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#d97706] h-full rounded-full" style={{ width: '76.8%' }} />
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-[#fbfaf5] border border-[#d6ded7] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-[#64777c]">
            <span>SLA Compliance</span>
            <span className="text-[11px] font-mono text-slate-500 font-semibold">-2.8%</span>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-[#16292e]">94.8%</span>
            <p className="text-[11px] text-[#71817e] mt-0.5">7 jobs at risk</p>
          </div>
          <div className="w-full bg-[#e3e9e2] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#0f766e] h-full rounded-full" style={{ width: '94.8%' }} />
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-[#fbfaf5] border border-[#d6ded7] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-[#64777c]">
            <span>Workforce Attendance</span>
            <span className="text-[11px] font-mono text-emerald-600 font-semibold">+1.6%</span>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-[#16292e]">92.6%</span>
            <p className="text-[11px] text-[#71817e] mt-0.5">231 present • 12 absent</p>
          </div>
          <div className="w-full bg-[#e3e9e2] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#10b981] h-full rounded-full" style={{ width: '92.6%' }} />
          </div>
        </div>

        {/* Card 5 */}
        <div className="bg-[#fbfaf5] border border-[#d6ded7] rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-[#64777c]">
            <span>Service Revenue</span>
            <span className="text-[11px] font-mono text-emerald-600 font-semibold">+13.4%</span>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-[#16292e]">$248.6K</span>
            <p className="text-[11px] text-[#71817e] mt-0.5">$31.4K pending • MTD</p>
          </div>
          <div className="w-full bg-[#e3e9e2] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#f59e0b] h-full rounded-full" style={{ width: '84%' }} />
          </div>
        </div>
      </div>

      {/* 3. Main Operational Charts: Service Operations (2/3) & Workforce Overview (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Service Operations Overview Multi-Line Chart (Exact Match) */}
        <div className="lg:col-span-2 bg-[#fbfaf5] border border-[#d6ded7] rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4">
              <div>
                <p className="text-[11px] font-mono text-[#64777c]">Throughput / Service Health</p>
                <h3 className="text-base font-bold text-[#16292e] mt-0.5">Service Operations Overview</h3>
              </div>

              {/* Time Range Pills */}
              <div className="inline-flex rounded-xl bg-[#f2f0e8] p-1 border border-[#d6ded7] text-xs">
                {(['7 Days', '30 Days', '3 Months', '12 Months'] as const).map((range) => (
                  <button
                    key={range}
                    onClick={() => setActiveRange(range)}
                    className={`px-3 py-1 rounded-lg font-medium transition ${
                      activeRange === range
                        ? 'bg-white text-[#16292e] font-bold shadow-sm'
                        : 'text-[#64777c] hover:text-[#16292e]'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            {/* Legends */}
            <div className="flex items-center space-x-4 text-xs text-[#64777c] pt-1">
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1f786f]" />
                <span>Completed jobs</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#d97706]" />
                <span>New requests</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                <span>Active jobs</span>
              </span>
            </div>

            {/* SVG Multi-Line Chart with smooth curves & peak marker */}
            <div className="mt-8 h-64 w-full relative">
              <svg viewBox="0 0 600 220" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1f786f" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#1f786f" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal reference lines */}
                <line x1="0" y1="20" x2="600" y2="20" stroke="#e3e9e2" strokeDasharray="3 3" />
                <line x1="0" y1="80" x2="600" y2="80" stroke="#e3e9e2" strokeDasharray="3 3" />
                <line x1="0" y1="140" x2="600" y2="140" stroke="#e3e9e2" strokeDasharray="3 3" />
                <line x1="0" y1="200" x2="600" y2="200" stroke="#d6ded7" />

                {/* Shaded Area under main curve */}
                <path
                  d="M 20 180 C 120 160, 180 190, 260 170 C 340 150, 400 110, 480 90 C 530 80, 570 95, 600 85 L 600 200 L 20 200 Z"
                  fill="url(#tealGrad)"
                />

                {/* Main Curve: Completed jobs */}
                <path
                  d="M 20 180 C 120 160, 180 190, 260 170 C 340 150, 400 110, 480 90 C 530 80, 570 95, 600 85"
                  fill="none"
                  stroke="#1f786f"
                  strokeWidth="2.5"
                />

                {/* Second Curve: New requests */}
                <path
                  d="M 20 195 C 120 185, 180 180, 260 185 C 340 175, 400 160, 480 140 C 530 135, 570 145, 600 140"
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Third Curve: Active jobs */}
                <path
                  d="M 20 150 C 120 135, 180 160, 260 140 C 340 120, 400 80, 480 60 C 530 50, 570 65, 600 55"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                />

                {/* Tooltip on the active point (82 jobs +14%) */}
                <circle cx="480" cy="90" r="4.5" fill="#1f786f" stroke="#ffffff" strokeWidth="2" />
                <rect x="445" y="55" width="70" height="24" rx="6" fill="#102f32" />
                <text x="480" y="71" textAnchor="middle" fill="#bef264" fontSize="10" fontWeight="bold">
                  82 jobs +14%
                </text>
              </svg>
            </div>
          </div>

          {/* Bottom X-Axis dates */}
          <div className="flex justify-between text-[11px] font-mono text-[#71817e] pt-4 border-t border-[#e3e9e2]">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>

        {/* Right: People / Capacity Workforce Overview Donut Chart */}
        <div className="bg-[#fbfaf5] border border-[#d6ded7] rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3">
              <div>
                <p className="text-[11px] font-mono text-[#64777c]">People / Capacity</p>
                <h3 className="text-base font-bold text-[#16292e] mt-0.5">Workforce Overview</h3>
              </div>
              <Link
                href="/employees"
                className="text-xs font-semibold text-[#1f786f] hover:text-[#175e57] flex items-center space-x-1"
              >
                <span>View Roster</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Donut Chart & Category Breakdown */}
            <div className="flex items-center space-x-5 py-4">
              {/* Donut Chart Ring */}
              <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  {/* Background Circle */}
                  <path
                    className="text-[#e3e9e2]"
                    strokeWidth="4.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Field Staff (48%) */}
                  <path
                    className="text-[#1f786f]"
                    strokeDasharray="48, 100"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Office (42%) */}
                  <path
                    className="text-[#d97706]"
                    strokeDasharray="42, 100"
                    strokeDashoffset="-48"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-xl font-extrabold text-[#16292e] block leading-none">248</span>
                  <span className="text-[10px] text-[#71817e] block mt-0.5">Employees</span>
                </div>
              </div>

              {/* Category bars */}
              <div className="flex-1 space-y-3 text-xs">
                <div>
                  <div className="flex justify-between text-[#16292e] font-semibold mb-1">
                    <span>Field staff</span>
                    <span>119 • 48%</span>
                  </div>
                  <div className="w-full bg-[#e3e9e2] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#1f786f] h-full rounded-full" style={{ width: '48%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[#16292e] font-semibold mb-1">
                    <span>Office</span>
                    <span>104 • 42%</span>
                  </div>
                  <div className="w-full bg-[#e3e9e2] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#d97706] h-full rounded-full" style={{ width: '42%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[#16292e] font-semibold mb-1">
                    <span>Remote</span>
                    <span>25 • 10%</span>
                  </div>
                  <div className="w-full bg-[#e3e9e2] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#64748b] h-full rounded-full" style={{ width: '10%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Shift Coverage Section */}
            <div className="pt-4 border-t border-[#e3e9e2] space-y-2">
              <span className="text-[11px] font-mono text-[#64777c] block uppercase">Shift Coverage</span>
              <div className="flex justify-between items-center text-xs font-semibold text-[#16292e]">
                <span>Morning 06:00 - 14:00</span>
                <span className="text-emerald-700 font-mono">92%</span>
              </div>
              <div className="flex justify-between items-center text-xs font-semibold text-[#16292e]">
                <span>General 09:00 - 18:00</span>
                <span className="text-emerald-700 font-mono">96%</span>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/attendance"
              className="w-full py-2.5 px-3 bg-[#e7eee7] hover:bg-[#dbeee5] text-[#1f786f] rounded-xl text-xs font-bold text-center block transition"
            >
              Open Live Attendance Register →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
