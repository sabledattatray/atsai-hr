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
    <div className="space-y-6 w-full">
      {/* 1. Chamfered Hero Operations Banner (Exact match with reference image) */}
      <div className="relative rounded-2xl bg-[#0c2325] border border-[#234749] text-white overflow-hidden fsm-hero-banner shadow-sm">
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

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight font-hero leading-tight">
              Good morning,<br />
              <span className="text-[#bef264]">{user?.firstName || 'Avery'}.</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              The field is moving. Here is the signal that matters before the next dispatch decision.
            </p>
          </div>

          {/* Right Widget: Network Pulse with Top-Right Chamfer */}
          <div className="w-full lg:w-80 bg-[#102f32]/95 border border-[#2a5052] rounded-xl p-5 space-y-3 fsm-pulse-widget backdrop-blur-sm shadow-md">
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>Network Pulse / 09:42</span>
            </div>

            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-extrabold text-white tracking-tight font-hero">94.8%</span>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed font-light">
              SLA compliance is one point below target. North zone is carrying the pressure.
            </p>

            <div className="flex items-center space-x-2.5 pt-1">
              <button
                onClick={() => window.print()}
                className="flex-1 py-1.5 px-3 bg-[#183d3f] hover:bg-[#204e50] text-slate-200 text-xs font-semibold rounded-lg border border-[#2e595b] transition flex items-center justify-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5 text-emerald-300" />
                <span>Export</span>
              </button>

              <Link
                href="/employees/new"
                className="flex-1 py-1.5 px-3 bg-[#bef264] hover:bg-[#a3e635] text-slate-950 text-xs font-bold rounded-lg transition flex items-center justify-center space-x-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Create job</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 5-Column KPI Cards (Ultra-Premium SmartHR FSM Design with Proper Padding & Margins) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 xl:gap-5">
        {/* Card 1: Active Jobs */}
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-5 xl:p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#197D74]/40 transition-all duration-200 group">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono font-medium text-[#657774] dark:text-[#9BB3AD] tracking-tight">Active Jobs</span>
            <span className="text-xs font-mono font-bold text-[#C84D38] dark:text-[#F87171] tracking-tight">-12.4%</span>
          </div>
          <div className="space-y-1 mb-4">
            <div className="text-2xl sm:text-[28px] xl:text-3xl font-extrabold text-[#112625] dark:text-[#E6F0ED] tracking-tight font-hero leading-tight">128</div>
            <p className="text-[11.5px] text-[#556F6C] dark:text-[#9CB4AE] font-mono tracking-tight">38 working · 64 moving</p>
          </div>
          <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1.5 rounded-full overflow-hidden mt-auto">
            <div className="bg-[#197D74] h-full rounded-full transition-all duration-300" style={{ width: '45%' }} />
          </div>
        </div>

        {/* Card 2: Field Technicians */}
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-5 xl:p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#197D74]/40 transition-all duration-200 group">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono font-medium text-[#657774] dark:text-[#9BB3AD] tracking-tight">Field Technicians</span>
            <span className="text-xs font-mono font-bold text-[#197D74] dark:text-[#BEF264] tracking-tight">+5.2%</span>
          </div>
          <div className="space-y-1 mb-4">
            <div className="text-2xl sm:text-[28px] xl:text-3xl font-extrabold text-[#112625] dark:text-[#E6F0ED] tracking-tight font-hero leading-tight">86 / 112</div>
            <p className="text-[11.5px] text-[#556F6C] dark:text-[#9CB4AE] font-mono tracking-tight">76.8% utilization</p>
          </div>
          <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1.5 rounded-full overflow-hidden mt-auto">
            <div className="bg-[#D9A52C] h-full rounded-full transition-all duration-300" style={{ width: '76.8%' }} />
          </div>
        </div>

        {/* Card 3: SLA Compliance */}
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-5 xl:p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#197D74]/40 transition-all duration-200 group">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono font-medium text-[#657774] dark:text-[#9BB3AD] tracking-tight">SLA Compliance</span>
            <span className="text-xs font-mono font-bold text-[#C84D38] dark:text-[#F87171] tracking-tight">-2.8%</span>
          </div>
          <div className="space-y-1 mb-4">
            <div className="text-2xl sm:text-[28px] xl:text-3xl font-extrabold text-[#112625] dark:text-[#E6F0ED] tracking-tight font-hero leading-tight">94.8%</div>
            <p className="text-[11.5px] text-[#556F6C] dark:text-[#9CB4AE] font-mono tracking-tight">7 jobs at risk</p>
          </div>
          <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1.5 rounded-full overflow-hidden mt-auto">
            <div className="bg-[#197D74] h-full rounded-full transition-all duration-300" style={{ width: '94.8%' }} />
          </div>
        </div>

        {/* Card 4: Workforce Attendance */}
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-5 xl:p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#197D74]/40 transition-all duration-200 group">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono font-medium text-[#657774] dark:text-[#9BB3AD] tracking-tight">Workforce Attendance</span>
            <span className="text-xs font-mono font-bold text-[#197D74] dark:text-[#BEF264] tracking-tight">+1.6%</span>
          </div>
          <div className="space-y-1 mb-4">
            <div className="text-2xl sm:text-[28px] xl:text-3xl font-extrabold text-[#112625] dark:text-[#E6F0ED] tracking-tight font-hero leading-tight">92.6%</div>
            <p className="text-[11.5px] text-[#556F6C] dark:text-[#9CB4AE] font-mono tracking-tight">231 present · 12 absent</p>
          </div>
          <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1.5 rounded-full overflow-hidden mt-auto">
            <div className="bg-[#197D74] h-full rounded-full transition-all duration-300" style={{ width: '92.6%' }} />
          </div>
        </div>

        {/* Card 5: Service Revenue */}
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-5 xl:p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#197D74]/40 transition-all duration-200 group">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono font-medium text-[#657774] dark:text-[#9BB3AD] tracking-tight">Service Revenue</span>
            <span className="text-xs font-mono font-bold text-[#197D74] dark:text-[#BEF264] tracking-tight">+13.4%</span>
          </div>
          <div className="space-y-1 mb-4">
            <div className="text-2xl sm:text-[28px] xl:text-3xl font-extrabold text-[#112625] dark:text-[#E6F0ED] tracking-tight font-hero leading-tight">$248.6K</div>
            <p className="text-[11.5px] text-[#556F6C] dark:text-[#9CB4AE] font-mono tracking-tight">$31.4K pending · MTD</p>
          </div>
          <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1.5 rounded-full overflow-hidden mt-auto">
            <div className="bg-[#197D74] h-full rounded-full transition-all duration-300" style={{ width: '85%' }} />
          </div>
        </div>
      </div>

      {/* 3. Charts & Analytics Section (Exact match with reference image) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Card (62% width): Service Operations Overview */}
        <div className="lg:col-span-7 bg-[#fbfaf5] dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div>
              <p className="text-[11px] font-medium text-[#71817e] dark:text-[#9cb4ae] font-mono uppercase tracking-wide">
                Throughput / Service Health
              </p>
              <h3 className="text-base font-bold text-[#16292e] dark:text-[#e6f0ed] tracking-tight font-hero">
                Service Operations Overview
              </h3>
            </div>

            {/* Filter Tabs */}
            <div className="inline-flex rounded-xl border border-[#d6ded7] dark:border-[#233e3b] p-0.5 bg-[#f2f0e8] dark:bg-[#111e1f] text-xs font-semibold self-start sm:self-auto">
              {(['7 Days', '30 Days', '3 Months', '12 Months'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setActiveRange(range)}
                  className={`px-3 py-1 rounded-lg transition ${
                    activeRange === range
                      ? 'bg-white dark:bg-[#1a2f30] text-[#16292e] dark:text-white shadow-xs font-bold'
                      : 'text-[#71817e] hover:text-[#16292e] dark:hover:text-white'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center space-x-4 text-xs font-medium">
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-[#1f786f]" />
              <span className="text-[#16292e] dark:text-[#e6f0ed] text-[11px]">Completed jobs</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-[#d9a52c]" />
              <span className="text-[#71817e] dark:text-[#9cb4ae] text-[11px]">New requests</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-[#a1c8b9]" />
              <span className="text-[#71817e] dark:text-[#9cb4ae] text-[11px]">Active jobs</span>
            </span>
          </div>

          {/* SVG Smooth Curves Multi-Line Chart */}
          <div className="relative h-56 w-full pt-4">
            <svg viewBox="0 0 500 160" className="w-full h-full overflow-visible" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="30" x2="500" y2="30" stroke="#e3e9e2" strokeDasharray="3 3" />
              <line x1="0" y1="75" x2="500" y2="75" stroke="#e3e9e2" strokeDasharray="3 3" />
              <line x1="0" y1="120" x2="500" y2="120" stroke="#e3e9e2" strokeDasharray="3 3" />

              {/* Dotted Lower Line (Active jobs) */}
              <path
                d="M 0 150 C 70 148, 120 140, 180 142 C 240 145, 300 135, 360 130 C 420 125, 460 115, 500 110"
                fill="none"
                stroke="#a1c8b9"
                strokeWidth="2"
                strokeDasharray="2 3"
              />

              {/* Dashed Amber Curve (New requests) */}
              <path
                d="M 0 140 C 70 135, 120 120, 180 122 C 240 125, 300 110, 360 105 C 420 100, 460 88, 500 85"
                fill="none"
                stroke="#d9a52c"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              {/* Solid Teal Upper Curve (Completed jobs) */}
              <path
                d="M 0 130 C 70 125, 120 95, 180 100 C 240 105, 300 65, 360 60 C 420 55, 460 30, 500 25"
                fill="none"
                stroke="#1f786f"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Tooltip on curve */}
              <g transform="translate(360, 60)">
                <circle r="4" fill="#bef264" stroke="#1f786f" strokeWidth="2" />
                <rect x="-35" y="-28" width="70" height="20" rx="4" fill="#102f32" />
                <text x="0" y="-14" fill="#bef264" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  82 jobs +14%
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Right Card (38% width): Workforce Overview Donut Chart */}
        <div className="lg:col-span-5 bg-[#fbfaf5] dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-[#71817e] dark:text-[#9cb4ae] font-mono uppercase tracking-wide">
                People / Capacity
              </p>
              <h3 className="text-base font-bold text-[#16292e] dark:text-[#e6f0ed] tracking-tight font-hero">
                Workforce Overview
              </h3>
            </div>
            <Link
              href="/attendance"
              className="text-xs text-[#1f786f] dark:text-[#bef264] font-semibold hover:underline flex items-center space-x-1"
            >
              <span>View Roster</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Donut Chart & Breakdown */}
          <div className="flex items-center justify-around py-1">
            {/* SVG Donut */}
            <div className="relative w-32 h-32 flex-shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                {/* Background Ring */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#e3e9e2" strokeWidth="3.8" />
                {/* Field Staff 48% */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#1f786f"
                  strokeWidth="3.8"
                  strokeDasharray="48 52"
                  strokeDashoffset="0"
                />
                {/* Office 42% */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#d9a52c"
                  strokeWidth="3.8"
                  strokeDasharray="42 58"
                  strokeDashoffset="-48"
                />
                {/* Remote 10% */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="none"
                  stroke="#a1c8b9"
                  strokeWidth="3.8"
                  strokeDasharray="10 90"
                  strokeDashoffset="-90"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-[#16292e] dark:text-white font-hero">248</span>
                <span className="text-[10px] text-[#71817e] font-mono">Employees</span>
              </div>
            </div>

            {/* Category Bars */}
            <div className="space-y-2.5 flex-1 pl-4 text-xs">
              <div>
                <div className="flex justify-between text-[#16292e] dark:text-[#e6f0ed] font-medium mb-1">
                  <span>Field staff</span>
                  <span className="font-mono text-[#71817e] dark:text-[#9cb4ae]">119 · 48%</span>
                </div>
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#1f786f] h-full rounded-full" style={{ width: '48%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#16292e] dark:text-[#e6f0ed] font-medium mb-1">
                  <span>Office</span>
                  <span className="font-mono text-[#71817e] dark:text-[#9cb4ae]">104 · 42%</span>
                </div>
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#d9a52c] h-full rounded-full" style={{ width: '42%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#16292e] dark:text-[#e6f0ed] font-medium mb-1">
                  <span>Remote</span>
                  <span className="font-mono text-[#71817e] dark:text-[#9cb4ae]">25 · 10%</span>
                </div>
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#a1c8b9] h-full rounded-full" style={{ width: '10%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Shift Coverage Section */}
          <div className="pt-3 border-t border-[#d6ded7] dark:border-[#233e3b] space-y-1.5">
            <span className="text-[11px] font-mono text-[#71817e] dark:text-[#9cb4ae] font-semibold">Shift Coverage</span>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#496668] dark:text-[#9cb4ae]">Morning 06:00-14:00</span>
              <span className="font-mono font-bold text-[#1f786f] dark:text-[#bef264]">92%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#496668] dark:text-[#9cb4ae]">General 09:00-18:00</span>
              <span className="font-mono font-bold text-[#1f786f] dark:text-[#bef264]">96%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
