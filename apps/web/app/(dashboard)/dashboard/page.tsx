'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '../../../context/auth-context';
import {
  Download,
  Plus,
  ExternalLink,
  Clock,
  Users,
  Activity,
  CheckCircle2,
  AlertTriangle,
  RotateCw,
  Search,
  Filter,
  Grid,
  List,
  Sparkles,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Truck,
  Wrench,
  Package,
  Star,
  Heart,
  Calendar,
  ChevronDown,
  Check,
  MapPin,
  Flame,
  ShieldAlert,
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeRange, setActiveRange] = useState<'7 Days' | '30 Days' | '3 Months' | '12 Months'>('7 Days');
  const [dispatchFilter, setDispatchFilter] = useState<'All' | 'On Job' | 'Travelling' | 'Available'>('All');
  const [searchDispatch, setSearchDispatch] = useState('');
  const [greeting, setGreeting] = useState<string>('Good morning');
  const [currentTime, setCurrentTime] = useState<string>('09:42');

  useEffect(() => {
    const computeGreeting = () => {
      const hour = new Date().getHours();
      if (hour >= 4 && hour < 12) {
        return 'Good morning';
      } else if (hour >= 12 && hour < 17) {
        return 'Good afternoon';
      } else if (hour >= 17 && hour < 22) {
        return 'Good evening';
      } else {
        return 'Good night';
      }
    };

    const updateClockAndGreeting = () => {
      const now = new Date();
      setGreeting(computeGreeting());
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
    };

    updateClockAndGreeting();
    const interval = setInterval(updateClockAndGreeting, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 w-full pb-10">
      {/* 1. Chamfered Hero Operations Banner */}
      <div className="relative rounded-2xl bg-[#0B132B] border border-[#1E3A8A] text-white overflow-hidden fsm-hero-banner shadow-sm">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 fsm-grid-pattern opacity-60 pointer-events-none" />

        <div className="relative p-6 sm:p-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          {/* Left Title & Status */}
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-[#1E293B] border border-[#2563EB] text-[11px] font-mono text-[#60A5FA]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] animate-pulse" />
                <span>Live Operations</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#1E293B]/60 text-slate-300 text-[11px] font-mono">
                85 Zones Active
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight font-hero leading-tight text-white">
              {greeting},<br />
              <span className="text-white">{user?.firstName || 'Avery'}.</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              The field is moving. Here is the signal that matters before the next dispatch decision.
            </p>
          </div>

          {/* Right Widget: Network Pulse with Top-Right Chamfer */}
          <div className="w-full lg:w-80 bg-[#1E293B]/95 border border-[#1E3A8A] rounded-xl p-5 space-y-3 fsm-pulse-widget backdrop-blur-sm shadow-md">
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>Network Pulse / {currentTime}</span>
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
                className="flex-1 py-1.5 px-3 bg-[#1E293B] hover:bg-[#203650] text-slate-200 text-xs font-semibold rounded-lg border border-[#2563EB] transition flex items-center justify-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5 text-blue-300" />
                <span>Export</span>
              </button>

              <Link
                href="/employees/new"
                className="flex-1 py-1.5 px-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-lg transition flex items-center justify-center space-x-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Create job</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 5-Column KPI Cards (Pixel-Perfect with Zoomed Snippet media_1795862142012_11fef509.png) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 xl:gap-4">
        {/* Card 1: Active Jobs */}
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-xl p-4 sm:p-5 pb-3 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11.5px] font-mono font-medium text-[#657774] dark:text-[#9BB3AD] tracking-tight">Active Jobs</span>
            <span className="text-xs font-mono font-bold text-[#DC2626] dark:text-[#F87171] tracking-tight">-12.4%</span>
          </div>
          <div className="space-y-0.5 mb-2.5">
            <div className="text-2xl sm:text-[26px] xl:text-[28px] font-black text-[#112625] dark:text-[#E6F0ED] tracking-tight font-hero leading-tight">128</div>
            <p className="text-[11px] text-[#556F6C] dark:text-[#9CB4AE] font-mono tracking-tight">38 working · 64 moving</p>
          </div>
          <div className="w-full bg-[#E5ECE5]/60 dark:bg-[#1F3A38]/60 h-[3px] rounded-full overflow-hidden mt-auto">
            <div className="bg-[#2563EB] h-full rounded-full transition-all duration-300" style={{ width: '45%' }} />
          </div>
        </div>

        {/* Card 2: Field Technicians */}
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-xl p-4 sm:p-5 pb-3 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11.5px] font-mono font-medium text-[#657774] dark:text-[#9BB3AD] tracking-tight">Field Technicians</span>
            <span className="text-xs font-mono font-bold text-[#2563EB] dark:text-[#60A5FA] tracking-tight">+5.2%</span>
          </div>
          <div className="space-y-0.5 mb-2.5">
            <div className="text-2xl sm:text-[26px] xl:text-[28px] font-black text-[#112625] dark:text-[#E6F0ED] tracking-tight font-hero leading-tight">86 / 112</div>
            <p className="text-[11px] text-[#556F6C] dark:text-[#9CB4AE] font-mono tracking-tight">76.8% utilization</p>
          </div>
          <div className="w-full bg-[#E5ECE5]/60 dark:bg-[#1F3A38]/60 h-[3px] rounded-full overflow-hidden mt-auto">
            <div className="bg-[#D9A52C] h-full rounded-full transition-all duration-300" style={{ width: '76.8%' }} />
          </div>
        </div>

        {/* Card 3: SLA Compliance */}
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-xl p-4 sm:p-5 pb-3 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11.5px] font-mono font-medium text-[#657774] dark:text-[#9BB3AD] tracking-tight">SLA Compliance</span>
            <span className="text-xs font-mono font-bold text-[#DC2626] dark:text-[#F87171] tracking-tight">-2.8%</span>
          </div>
          <div className="space-y-0.5 mb-2.5">
            <div className="text-2xl sm:text-[26px] xl:text-[28px] font-black text-[#112625] dark:text-[#E6F0ED] tracking-tight font-hero leading-tight">94.8%</div>
            <p className="text-[11px] text-[#556F6C] dark:text-[#9CB4AE] font-mono tracking-tight">7 jobs at risk</p>
          </div>
          <div className="w-full bg-[#E5ECE5]/60 dark:bg-[#1F3A38]/60 h-[3px] rounded-full overflow-hidden mt-auto">
            <div className="bg-[#2563EB] h-full rounded-full transition-all duration-300" style={{ width: '94.8%' }} />
          </div>
        </div>

        {/* Card 4: Workforce Attendance */}
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-xl p-4 sm:p-5 pb-3 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11.5px] font-mono font-medium text-[#657774] dark:text-[#9BB3AD] tracking-tight">Workforce Attendance</span>
            <span className="text-xs font-mono font-bold text-[#2563EB] dark:text-[#60A5FA] tracking-tight">+1.6%</span>
          </div>
          <div className="space-y-0.5 mb-2.5">
            <div className="text-2xl sm:text-[26px] xl:text-[28px] font-black text-[#112625] dark:text-[#E6F0ED] tracking-tight font-hero leading-tight">92.6%</div>
            <p className="text-[11px] text-[#556F6C] dark:text-[#9CB4AE] font-mono tracking-tight">231 present · 12 absent</p>
          </div>
          <div className="w-full bg-[#E5ECE5]/60 dark:bg-[#1F3A38]/60 h-[3px] rounded-full overflow-hidden mt-auto">
            <div className="bg-[#2563EB] h-full rounded-full transition-all duration-300" style={{ width: '92.6%' }} />
          </div>
        </div>

        {/* Card 5: Service Revenue */}
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-xl p-4 sm:p-5 pb-3 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11.5px] font-mono font-medium text-[#657774] dark:text-[#9BB3AD] tracking-tight">Service Revenue</span>
            <span className="text-xs font-mono font-bold text-[#2563EB] dark:text-[#60A5FA] tracking-tight">+13.4%</span>
          </div>
          <div className="space-y-0.5 mb-2.5">
            <div className="text-2xl sm:text-[26px] xl:text-[28px] font-black text-[#112625] dark:text-[#E6F0ED] tracking-tight font-hero leading-tight">$248.6K</div>
            <p className="text-[11px] text-[#556F6C] dark:text-[#9CB4AE] font-mono tracking-tight">$31.4K pending · MTD</p>
          </div>
          <div className="w-full bg-[#E5ECE5]/60 dark:bg-[#1F3A38]/60 h-[3px] rounded-full overflow-hidden mt-auto">
            <div className="bg-[#2563EB] h-full rounded-full transition-all duration-300" style={{ width: '85%' }} />
          </div>
        </div>
      </div>

      {/* 3. Charts & Analytics Section (Screenshot 1) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Card (62% width): Service Operations Overview */}
        <div className="lg:col-span-7 bg-[#fbfaf5] dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div>
              <p className="text-[11px] font-medium text-[#71817e] dark:text-[#9cb4ae] font-mono tracking-wide">
                Throughput / Service Health
              </p>
              <h3 className="text-base font-bold text-[#16292e] dark:text-[#e6f0ed] tracking-tight font-hero">
                Service Operations Overview
              </h3>
            </div>

            {/* Filter Tabs - Flat bordered group */}
            <div className="inline-flex rounded-lg border border-[#d6ded7] dark:border-[#233e3b] p-0.5 bg-[#f2f0e8] dark:bg-[#111e1f] text-xs font-semibold self-start sm:self-auto">
              {(['7 Days', '30 Days', '3 Months', '12 Months'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setActiveRange(range)}
                  className={`px-3 py-1 rounded-md text-xs transition ${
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
              <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
              <span className="text-[#16292e] dark:text-[#e6f0ed] text-[11px]">Completed jobs</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-[#d9a52c]" />
              <span className="text-[#71817e] dark:text-[#9cb4ae] text-[11px]">New requests</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-[#93C5FD]" />
              <span className="text-[#71817e] dark:text-[#9cb4ae] text-[11px]">Active jobs</span>
            </span>
          </div>

          {/* SVG Smooth Curves Multi-Line Chart with Weekdays */}
          <div className="relative h-56 w-full pt-4">
            <svg viewBox="0 0 500 160" className="w-full h-full overflow-visible" preserveAspectRatio="none">
              {/* Horizontal Grid Lines */}
              <line x1="0" y1="30" x2="500" y2="30" stroke="#e3e9e2" strokeDasharray="3 3" />
              <line x1="0" y1="75" x2="500" y2="75" stroke="#e3e9e2" strokeDasharray="3 3" />
              <line x1="0" y1="120" x2="500" y2="120" stroke="#e3e9e2" strokeDasharray="3 3" />

              {/* Dotted Lower Line (Active jobs) */}
              <path
                d="M 0 150 C 70 148, 120 140, 180 142 C 240 145, 300 135, 360 130 C 420 125, 460 115, 500 110"
                fill="none"
                stroke="#93C5FD"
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

              {/* Solid Royal Blue Upper Curve (Completed jobs) */}
              <path
                d="M 0 130 C 70 125, 120 95, 180 100 C 240 105, 300 65, 360 60 C 420 55, 460 30, 500 25"
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Tooltip on curve */}
              <g transform="translate(360, 60)">
                <rect x="-40" y="-28" width="80" height="20" rx="4" fill="#1E293B" />
                <text x="0" y="-14" fill="#60A5FA" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  82 jobs · +14%
                </text>
              </g>
            </svg>
          </div>

          {/* Weekday Labels (Mon - Sun) */}
          <div className="flex justify-between text-[11px] font-mono text-[#71817e] dark:text-[#9cb4ae] px-1 pt-1 border-t border-[#e3e9e2] dark:border-[#233e3b]">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>

          {/* Bottom KPI Row inside Service Operations Card */}
          <div className="grid grid-cols-4 gap-2 pt-3 border-t border-[#e3e9e2] dark:border-[#233e3b] text-center">
            <div>
              <p className="text-[11px] font-mono text-[#71817e]">Completed</p>
              <p className="text-base font-extrabold text-[#16292e] dark:text-white font-hero">684</p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-[#71817e]">Requests</p>
              <p className="text-base font-extrabold text-[#16292e] dark:text-white font-hero">218</p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-[#71817e]">Avg. Cycle</p>
              <p className="text-base font-extrabold text-[#16292e] dark:text-white font-hero">2h 18m</p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-[#71817e]">Escalated</p>
              <p className="text-base font-extrabold text-[#c84d38] font-hero">07</p>
            </div>
          </div>
        </div>

        {/* Right Card (38% width): Workforce Overview Donut Chart */}
        <div className="lg:col-span-5 bg-[#fbfaf5] dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-[#71817e] dark:text-[#9cb4ae] font-mono tracking-wide">
                People / Capacity
              </p>
              <h3 className="text-base font-bold text-[#16292e] dark:text-[#e6f0ed] tracking-tight font-hero">
                Workforce Overview
              </h3>
            </div>
            <Link
              href="/attendance"
              className="text-xs text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline flex items-center space-x-1"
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
                  stroke="#2563EB"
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
                  stroke="#93C5FD"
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
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                  <div className="bg-[#2563EB] h-full rounded-full" style={{ width: '48%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#16292e] dark:text-[#e6f0ed] font-medium mb-1">
                  <span>Office</span>
                  <span className="font-mono text-[#71817e] dark:text-[#9cb4ae]">104 · 42%</span>
                </div>
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                  <div className="bg-[#d9a52c] h-full rounded-full" style={{ width: '42%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#16292e] dark:text-[#e6f0ed] font-medium mb-1">
                  <span>Remote</span>
                  <span className="font-mono text-[#71817e] dark:text-[#9cb4ae]">25 · 10%</span>
                </div>
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                  <div className="bg-[#93C5FD] h-full rounded-full" style={{ width: '10%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Shift Coverage Section (Morning, Afternoon, Night) */}
          <div className="pt-3 border-t border-[#d6ded7] dark:border-[#233e3b] space-y-2 text-xs">
            <span className="text-[11px] font-mono text-[#71817e] dark:text-[#9cb4ae] font-semibold">Shift Coverage</span>
            <div className="space-y-1">
              <div className="flex justify-between text-[#496668] dark:text-[#9cb4ae]">
                <span>Morning · 06:00-14:00</span>
                <span className="font-mono font-bold text-[#2563EB] dark:text-[#60A5FA]">92%</span>
              </div>
              <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                <div className="bg-[#2563EB] h-full rounded-full" style={{ width: '92%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[#496668] dark:text-[#9cb4ae]">
                <span>Afternoon · 14:00-22:00</span>
                <span className="font-mono font-bold text-[#d9a52c]">84%</span>
              </div>
              <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                <div className="bg-[#d9a52c] h-full rounded-full" style={{ width: '84%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[#496668] dark:text-[#9cb4ae]">
                <span>Night · 22:00-06:00</span>
                <span className="font-mono font-bold text-[#71817e]">61%</span>
              </div>
              <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                <div className="bg-[#93C5FD] h-full rounded-full" style={{ width: '61%' }} />
              </div>
            </div>
          </div>

          {/* Bottom Workforce Stats */}
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#d6ded7] dark:border-[#233e3b] text-center">
            <div>
              <p className="text-[11px] font-mono text-[#71817e]">Present</p>
              <p className="text-base font-extrabold text-[#16292e] dark:text-white font-hero">231</p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-[#71817e]">On Leave</p>
              <p className="text-base font-extrabold text-[#16292e] dark:text-white font-hero">07</p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-[#71817e]">New Joiners</p>
              <p className="text-base font-extrabold text-[#16292e] dark:text-white font-hero">04</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Live Field Operations & Dispatch Queue Row (Screenshot 2) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Live Field Operations Map / Radar View */}
        <div className="lg:col-span-8 bg-[#fbfaf5] dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div>
              <p className="text-[11px] font-medium text-[#71817e] dark:text-[#9cb4ae] font-mono tracking-wide">
                Live Dispatch / 14 Active Zones
              </p>
              <h3 className="text-base font-bold text-[#16292e] dark:text-[#e6f0ed] tracking-tight font-hero">
                Live Field Operations
              </h3>
            </div>
            <Link
              href="/field-service"
              className="text-xs text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline flex items-center space-x-1"
            >
              <span>Open Dispatch</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Controls: Tabs & Search */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="inline-flex rounded-lg border border-[#d6ded7] dark:border-[#233e3b] p-0.5 bg-[#f2f0e8] dark:bg-[#111e1f] text-xs font-semibold">
              {(['All', 'On Job', 'Travelling', 'Available'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setDispatchFilter(filter)}
                  className={`px-3 py-1 rounded-md transition ${
                    dispatchFilter === filter
                      ? 'bg-white dark:bg-[#1a2f30] text-[#16292e] dark:text-white shadow-xs font-bold'
                      : 'text-[#71817e] hover:text-[#16292e] dark:hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-48">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search people"
                  value={searchDispatch}
                  onChange={(e) => setSearchDispatch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-[#111e1f] border border-[#d6ded7] dark:border-[#233e3b] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                />
              </div>
              <button className="p-1.5 rounded-lg border border-[#2563EB] bg-[#EFF6FF] dark:bg-[#1E3A8A]/30 text-[#2563EB] dark:text-[#60A5FA]" title="Map View">
                <MapPin className="w-3.5 h-3.5" />
              </button>
              <button className="p-1.5 rounded-lg border border-[#d6ded7] dark:border-[#233e3b] bg-white dark:bg-[#111e1f] text-slate-500 hover:text-slate-800" title="List View">
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Radar Map Canvas with Real Avatars */}
          <div className="relative h-64 sm:h-72 w-full rounded-xl overflow-hidden bg-[#e4ede8] dark:bg-[#0c1f20] border border-[#cfddd6] dark:border-[#1d3839]">
            {/* Grid Backdrop */}
            <div className="absolute inset-0 fsm-grid-pattern opacity-40" />

            {/* Concentric Radar Circles */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-96 h-96 rounded-full border border-[#2563EB]/20 border-dashed" />
              <div className="absolute w-64 h-64 rounded-full border border-[#2563EB]/30" />
              <div className="absolute w-36 h-36 rounded-full border border-[#2563EB]/40 bg-[#2563EB]/5" />
            </div>

            {/* Connecting Dispatch Vectors */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <line x1="22%" y1="65%" x2="45%" y2="52%" stroke="#c84d38" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="45%" y1="52%" x2="72%" y2="35%" stroke="#2563EB" strokeWidth="1.5" />
              <line x1="45%" y1="52%" x2="82%" y2="60%" stroke="#d9a52c" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="45%" y1="52%" x2="52%" y2="28%" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="2 3" />
            </svg>

            {/* Badge top-left */}
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-sm text-[10px] font-mono text-slate-600 dark:text-slate-300 border border-[#d6ded7] dark:border-[#233e3b]">
              Live · 05 Units
            </div>

            {/* Badge bottom-right */}
            <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-sm text-[10px] font-mono text-slate-600 dark:text-slate-300 border border-[#d6ded7] dark:border-[#233e3b]">
              North zone · 08:42
            </div>

            {/* Technician Pin 1: Adam King */}
            <div className="absolute top-[60%] left-[20%] group cursor-pointer">
              <div className="w-8 h-8 rounded-full border-2 border-white shadow-md relative overflow-hidden bg-amber-500">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=faces" alt="Adam King" className="w-full h-full object-cover" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#2563EB] ring-2 ring-white" />
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-0.5 rounded bg-slate-900 text-white text-[10px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow">
                Adam King · WO-10482
              </div>
            </div>

            {/* Technician Pin 2: Peyton Scott */}
            <div className="absolute top-[48%] left-[44%] group cursor-pointer">
              <div className="w-8 h-8 rounded-full border-2 border-white shadow-md relative overflow-hidden bg-[#2563EB]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=faces" alt="Peyton Scott" className="w-full h-full object-cover" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#2563EB] ring-2 ring-white" />
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-0.5 rounded bg-slate-900 text-white text-[10px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow">
                Peyton Scott · In Route
              </div>
            </div>

            {/* Technician Pin 3: Michael D */}
            <div className="absolute top-[32%] left-[70%] group cursor-pointer">
              <div className="w-8 h-8 rounded-full border-2 border-white shadow-md relative overflow-hidden bg-emerald-600">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&crop=faces" alt="Michael D" className="w-full h-full object-cover" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-white" />
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-0.5 rounded bg-slate-900 text-white text-[10px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow">
                Michael D · On Site
              </div>
            </div>

            {/* Technician Pin 4: Ryan King */}
            <div className="absolute top-[56%] left-[80%] group cursor-pointer">
              <div className="w-8 h-8 rounded-full border-2 border-white shadow-md relative overflow-hidden bg-indigo-600">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=96&h=96&fit=crop&crop=faces" alt="Ryan King" className="w-full h-full object-cover" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#2563EB] ring-2 ring-white" />
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-0.5 rounded bg-slate-900 text-white text-[10px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow">
                Ryan King · Standby
              </div>
            </div>

            {/* Technician Pin 5: Sofia N */}
            <div className="absolute top-[26%] left-[51%] group cursor-pointer">
              <div className="w-8 h-8 rounded-full border-2 border-white shadow-md relative overflow-hidden bg-pink-600">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=96&h=96&fit=crop&crop=faces" alt="Sofia N" className="w-full h-full object-cover" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#2563EB] ring-2 ring-white" />
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-0.5 rounded bg-slate-900 text-white text-[10px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow">
                Sofia N · Assigned
              </div>
            </div>
          </div>
        </div>

        {/* Right: Dispatch Queue (Dark Header with Vertical Timeline Track) */}
        <div className="lg:col-span-4 bg-[#fbfaf5] dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div>
            {/* Dark Top Header */}
            <div className="bg-[#0F172A] text-white p-4 sm:p-5 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-mono text-blue-300 tracking-wide">
                  Dispatch Queue · Tuesday, 24 Sep
                </p>
                <h3 className="text-base font-bold font-hero tracking-tight">Today's Jobs</h3>
              </div>
              <button className="p-1 rounded bg-[#1E293B] border border-[#2563EB] text-slate-300">
                <Grid className="w-4 h-4" />
              </button>
            </div>

            {/* Queue List Items with Vertical Timeline Track */}
            <div className="p-4 sm:p-5 space-y-4 relative">
              {/* Timeline Track Line */}
              <div className="absolute left-[38px] top-6 bottom-6 w-[1.5px] bg-slate-200 dark:bg-slate-700 pointer-events-none" />

              {/* Job 1 */}
              <div className="flex items-start justify-between gap-3 relative">
                <div className="flex items-start space-x-2.5">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#2563EB] ring-4 ring-[#fbfaf5] dark:ring-[#162728] relative z-10" />
                    <span className="text-[11px] font-mono text-[#71817e] pt-0.5">09:00</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#16292e] dark:text-white">AC Maintenance</p>
                    <p className="text-[11px] text-[#71817e] font-mono">ABC Industries · Adam King</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] text-[10px] font-mono font-bold">
                  Completed
                </span>
              </div>

              {/* Job 2 */}
              <div className="flex items-start justify-between gap-3 relative">
                <div className="flex items-start space-x-2.5">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#d9a52c] ring-4 ring-[#fbfaf5] dark:ring-[#162728] relative z-10" />
                    <span className="text-[11px] font-mono text-[#71817e] pt-0.5">10:30</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#16292e] dark:text-white">Network Installation</p>
                    <p className="text-[11px] text-[#71817e] font-mono">Tech Solutions · Peyton Scott</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#d9a52c]/10 text-[#d9a52c] text-[10px] font-mono font-bold">
                  In Progress
                </span>
              </div>

              {/* Job 3 */}
              <div className="flex items-start justify-between gap-3 relative">
                <div className="flex items-start space-x-2.5">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-slate-400 ring-4 ring-[#fbfaf5] dark:ring-[#162728] relative z-10" />
                    <span className="text-[11px] font-mono text-[#71817e] pt-0.5">12:00</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#16292e] dark:text-white">Equipment Inspection</p>
                    <p className="text-[11px] text-[#71817e] font-mono">Global Corp · Michael D</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-mono font-bold">
                  Scheduled
                </span>
              </div>

              {/* Job 4 */}
              <div className="flex items-start justify-between gap-3 relative">
                <div className="flex items-start space-x-2.5">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#c84d38] ring-4 ring-[#fbfaf5] dark:ring-[#162728] relative z-10" />
                    <span className="text-[11px] font-mono text-[#71817e] pt-0.5">14:30</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#16292e] dark:text-white">Emergency Repair</p>
                    <p className="text-[11px] text-[#71817e] font-mono">Metro Services · Ryan King</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#c84d38]/10 text-[#c84d38] text-[10px] font-mono font-bold">
                  High Priority
                </span>
              </div>
            </div>
          </div>

          {/* Footer Link */}
          <div className="p-3 bg-[#f2f0e8] dark:bg-[#111e1f] border-t border-[#e3e9e2] dark:border-[#233e3b] text-center">
            <Link
              href="/field-service"
              className="text-xs text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline inline-flex items-center space-x-1"
            >
              <span>View Full Calendar</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 5. Performance (Top Technicians) & SLA Attention Row (Screenshot 3) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Top Technicians (Ranked List with Full-width Cards & Photo Avatars) */}
        <div className="lg:col-span-7 bg-[#fbfaf5] dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-[#71817e] dark:text-[#9cb4ae] font-mono tracking-wide">
                Service Quality / Field Output
              </p>
              <h3 className="text-base font-bold text-[#16292e] dark:text-[#e6f0ed] tracking-tight font-hero">
                Top Technicians
              </h3>
            </div>
            <Link
              href="/employees"
              className="text-xs text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="space-y-2.5">
            {[
              { rank: 1, name: 'Adam King', jobs: 42, rating: 4.9, score: '94%', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=faces' },
              { rank: 2, name: 'Peyton Scott', jobs: 38, rating: 4.8, score: '91%', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=faces' },
              { rank: 3, name: 'Michael D', jobs: 36, rating: 4.7, score: '89%', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&crop=faces' },
              { rank: 4, name: 'Ryan King', jobs: 31, rating: 4.6, score: '86%', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=96&h=96&fit=crop&crop=faces' },
              { rank: 5, name: 'Sofia N', jobs: 27, rating: 4.5, score: '82%', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=96&h=96&fit=crop&crop=faces' },
            ].map((tech) => (
              <div
                key={tech.name}
                className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#F7F6F0] dark:bg-[#111E1F] border border-[#E8ECE7] dark:border-[#1E3033] hover:border-[#2563EB]/30 transition"
              >
                <div className="flex items-center space-x-3">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono font-bold text-[11px] ${
                    tech.rank === 1
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                      : tech.rank === 2
                      ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                      : tech.rank === 3
                      ? 'bg-amber-800/20 text-amber-900 dark:text-amber-300'
                      : 'text-[#71817e]'
                  }`}>
                    {tech.rank}
                  </span>
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200 flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tech.avatar} alt={tech.name} className="w-full h-full object-cover" />
                  </div>
                  <p className="text-xs font-bold text-[#16292e] dark:text-white">{tech.name}</p>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="text-[11px] text-[#71817e] font-mono whitespace-nowrap">
                    {tech.jobs} jobs · ★ {tech.rating}
                  </span>
                  <div className="w-24 sm:w-32 bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                    <div className="bg-[#2563EB] h-full rounded-full" style={{ width: tech.score }} />
                  </div>
                  <span className="text-xs font-mono font-bold text-[#16292e] dark:text-white w-8 text-right">
                    {tech.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: SLA Attention Required */}
        <div className="lg:col-span-5 bg-[#fbfaf5] dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-[#71817e] dark:text-[#9cb4ae] font-mono tracking-wide">
                Needs Attention
              </p>
              <h3 className="text-base font-bold text-[#16292e] dark:text-[#e6f0ed] tracking-tight font-hero">
                SLA Attention Required
              </h3>
            </div>
            <div className="flex items-center space-x-1.5">
              <Clock className="w-4 h-4 text-[#c84d38]" />
              <span className="w-5 h-5 rounded-full bg-[#c84d38]/10 text-[#c84d38] font-mono font-bold text-xs flex items-center justify-center">
                3
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {/* Ticket 1: Critical */}
            <div className="p-3.5 rounded-xl border-l-4 border-l-[#c84d38] border border-[#d6ded7] dark:border-[#233e3b] bg-white dark:bg-[#111e1f] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-[#c84d38]" />
                  <span className="text-xs font-mono font-bold text-[#16292e] dark:text-white">WO-10482</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#c84d38]/10 text-[#c84d38] text-[10px] font-mono font-bold">
                  Critical
                </span>
              </div>
              <p className="text-xs font-semibold text-[#16292e] dark:text-slate-200">AC maintenance</p>
              <div className="space-y-1">
                <p className="text-[11px] font-mono text-[#c84d38]">SLA expires in 18 minutes</p>
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                  <div className="bg-[#c84d38] h-full rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
            </div>

            {/* Ticket 2: Warning */}
            <div className="p-3.5 rounded-xl border-l-4 border-l-[#d9a52c] border border-[#d6ded7] dark:border-[#233e3b] bg-white dark:bg-[#111e1f] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-[#d9a52c]" />
                  <span className="text-xs font-mono font-bold text-[#16292e] dark:text-white">WO-10491</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#d9a52c]/10 text-[#d9a52c] text-[10px] font-mono font-bold">
                  Warning
                </span>
              </div>
              <p className="text-xs font-semibold text-[#16292e] dark:text-slate-200">Network repair</p>
              <div className="space-y-1">
                <p className="text-[11px] font-mono text-[#d9a52c]">SLA expires in 42 minutes</p>
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                  <div className="bg-[#d9a52c] h-full rounded-full" style={{ width: '55%' }} />
                </div>
              </div>
            </div>

            {/* Ticket 3: Watch */}
            <div className="p-3.5 rounded-xl border-l-4 border-l-[#2563EB] border border-[#d6ded7] dark:border-[#233e3b] bg-white dark:bg-[#111e1f] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span className="text-xs font-mono font-bold text-[#16292e] dark:text-white">WO-10502</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-mono font-bold">
                  Watch
                </span>
              </div>
              <p className="text-xs font-semibold text-[#16292e] dark:text-slate-200">Equipment service</p>
              <div className="space-y-1">
                <p className="text-[11px] font-mono text-[#71817e]">SLA expires in 1h 12m</p>
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                  <div className="bg-[#2563EB] h-full rounded-full" style={{ width: '30%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. AI Workforce Insights — ONE Unified Single Dark Card (Screenshot 3 & 4) */}
      <div className="relative rounded-2xl bg-[#0B132B] border border-[#1E3A8A] text-white p-6 sm:p-7 shadow-sm overflow-hidden">
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 fsm-grid-pattern opacity-50 pointer-events-none" />

        <div className="relative space-y-5">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded-full bg-[#1E293B] border border-[#2563EB] flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" />
              </span>
              <span className="text-xs font-mono tracking-wider text-slate-300">
                AI Workforce Insights
              </span>
            </div>
            <div className="flex items-center space-x-2 text-[11px] font-mono">
              <span className="text-blue-300">● Updated 2 Min Ago</span>
              <span className="text-slate-400">· Confidence 92%</span>
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold font-hero tracking-tight">Today's Analysis</h2>

          {/* 4 Metric Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
            <div className="p-4 rounded-xl bg-[#1E293B]/80 border border-[#1E3A8A]">
              <span className="text-3xl font-extrabold text-[#60A5FA] font-hero">12</span>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Jobs may need additional technician capacity
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#1E293B]/80 border border-[#1E3A8A]">
              <span className="text-3xl font-extrabold text-white font-hero">3</span>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Technicians are currently under-utilized
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#1E293B]/80 border border-[#1E3A8A]">
              <span className="text-3xl font-extrabold text-[#e58b78] font-hero">5</span>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Jobs are at risk of SLA breach
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#1E293B]/80 border border-[#1E3A8A]">
              <span className="text-3xl font-extrabold text-[#60A5FA] font-hero">$4.2K</span>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Est. overtime cost if unresolved today
              </p>
            </div>
          </div>

          {/* Zone Pressure Forecast Bar */}
          <div className="pt-3 border-t border-[#1E3A8A] space-y-2">
            <span className="text-xs font-mono text-slate-400">Zone Pressure Forecast</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-slate-300">North zone</span>
                  <span className="text-[#e58b78] font-bold">High</span>
                </div>
                <div className="w-full bg-[#1E293B] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#e58b78] h-full rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-slate-300">Central zone</span>
                  <span className="text-[#d9a52c] font-bold">Moderate</span>
                </div>
                <div className="w-full bg-[#1E293B] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#d9a52c] h-full rounded-full" style={{ width: '50%' }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-slate-300">South zone</span>
                  <span className="text-[#60A5FA] font-bold">Stable</span>
                </div>
                <div className="w-full bg-[#1E293B] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#60A5FA] h-full rounded-full" style={{ width: '25%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Action inside the SAME Unified Dark Card */}
          <div className="pt-4 border-t border-[#1E3A8A] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="space-y-0.5">
              <p className="text-[11px] font-mono text-[#60A5FA] uppercase tracking-wider">
                Recommended Action
              </p>
              <p className="text-sm font-semibold text-slate-100">
                Reassign 2 nearby technicians to high-priority jobs.
              </p>
            </div>
            <Link
              href="/ai"
              className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition flex items-center space-x-1.5 shadow-sm whitespace-nowrap"
            >
              <span>Review Recommendations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 7. Recent Activity (Enclosed inside a Large Outer Card Wrapper) */}
      <div className="bg-[#fbfaf5] dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono text-[#2563EB] dark:text-[#60A5FA] font-semibold">
              Live Log ●
            </p>
            <h3 className="text-base font-bold text-[#16292e] dark:text-[#e6f0ed] tracking-tight font-hero">
              Recent Activity
            </h3>
          </div>
          <button
            onClick={() => {}}
            className="p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-white transition rounded-lg border border-[#d6ded7] dark:border-[#233e3b]"
            title="Refresh feed"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {/* Activity 1 */}
          <div className="bg-white dark:bg-[#111E1F] border border-[#DCE3DC] dark:border-[#233E3B] rounded-xl p-4 space-y-2 shadow-xs">
            <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/40 text-[#2563EB] dark:text-blue-300 flex items-center justify-center">
              <Check className="w-4 h-4" />
            </div>
            <p className="text-xs font-bold text-[#16292e] dark:text-white leading-snug">
              Adam King completed WO-10482
            </p>
            <span className="text-[10px] font-mono text-slate-400">· 2 MIN AGO</span>
          </div>

          {/* Activity 2 */}
          <div className="bg-white dark:bg-[#111E1F] border border-[#DCE3DC] dark:border-[#233E3B] rounded-xl p-4 space-y-2 shadow-xs">
            <div className="w-7 h-7 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300 flex items-center justify-center">
              <Plus className="w-4 h-4" />
            </div>
            <p className="text-xs font-bold text-[#16292e] dark:text-white leading-snug">
              New service request created by ABC Industries
            </p>
            <span className="text-[10px] font-mono text-slate-400">· 12 MIN AGO</span>
          </div>

          {/* Activity 3 */}
          <div className="bg-white dark:bg-[#111E1F] border border-[#DCE3DC] dark:border-[#233E3B] rounded-xl p-4 space-y-2 shadow-xs">
            <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/40 text-[#2563EB] dark:text-blue-300 flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <p className="text-xs font-bold text-[#16292e] dark:text-white leading-snug">
              Peyton Scott checked in at service site
            </p>
            <span className="text-[10px] font-mono text-slate-400">· 24 MIN AGO</span>
          </div>

          {/* Activity 4 */}
          <div className="bg-white dark:bg-[#111E1F] border border-[#DCE3DC] dark:border-[#233E3B] rounded-xl p-4 space-y-2 shadow-xs">
            <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <p className="text-xs font-bold text-[#16292e] dark:text-white leading-snug">
              Leave request submitted by Michael D
            </p>
            <span className="text-[10px] font-mono text-slate-400">· 35 MIN AGO</span>
          </div>

          {/* Activity 5 */}
          <div className="bg-white dark:bg-[#111E1F] border border-[#DCE3DC] dark:border-[#233E3B] rounded-xl p-4 space-y-2 shadow-xs">
            <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/40 text-[#2563EB] dark:text-blue-300 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <p className="text-xs font-bold text-[#16292e] dark:text-white leading-snug">
              Payroll approval completed
            </p>
            <span className="text-[10px] font-mono text-slate-400">· 48 MIN AGO</span>
          </div>
        </div>
      </div>

      {/* 8. Operations Footer 3-Columns: Fleet, Inventory Alerts, Customer Satisfaction (Screenshot 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Card 1: Fleet Status */}
        <div className="bg-[#fbfaf5] dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-[#71817e] dark:text-[#9cb4ae] font-mono tracking-wide">
                  Vehicles / Assignments
                </p>
                <h3 className="text-base font-bold text-[#16292e] dark:text-[#e6f0ed] tracking-tight font-hero">
                  Fleet Status
                </h3>
              </div>
              <Truck className="w-4 h-4 text-[#2563EB]" />
            </div>

            {/* 3 Separate Bordered Counter Boxes */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-xl border border-[#d6ded7] dark:border-[#233e3b] bg-white dark:bg-[#111e1f]">
                <p className="text-base font-extrabold text-[#2563EB] font-hero">21</p>
                <p className="text-[10px] font-mono text-[#71817e]">Active</p>
              </div>
              <div className="p-2.5 rounded-xl border border-[#d6ded7] dark:border-[#233e3b] bg-white dark:bg-[#111e1f]">
                <p className="text-base font-extrabold text-[#d9a52c] font-hero">4</p>
                <p className="text-[10px] font-mono text-[#71817e]">Maintenance</p>
              </div>
              <div className="p-2.5 rounded-xl border border-[#d6ded7] dark:border-[#233e3b] bg-white dark:bg-[#111e1f]">
                <p className="text-base font-extrabold text-slate-500 font-hero">3</p>
                <p className="text-[10px] font-mono text-[#71817e]">Idle</p>
              </div>
            </div>

            {/* Vehicle List with Clean Dividers */}
            <div className="divide-y divide-[#d6ded7] dark:divide-[#233e3b] pt-1">
              <div className="flex items-center justify-between py-2.5">
                <div className="flex items-center space-x-2">
                  <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300">
                    TX
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#16292e] dark:text-white font-mono">TX-09-AK-4521</p>
                    <p className="text-[11px] text-[#71817e]">Adam King · North zone</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-[#2563EB] dark:text-blue-300 text-[10px] font-mono font-bold">
                  On route
                </span>
              </div>

              <div className="flex items-center justify-between py-2.5">
                <div className="flex items-center space-x-2">
                  <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300">
                    TX
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#16292e] dark:text-white font-mono">TX-11-BF-1187</p>
                    <p className="text-[11px] text-[#71817e]">Service bay 2 · Due 4:00 PM</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-[10px] font-mono font-bold">
                  Service
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Inventory Alerts (with subtle coral border and divider rows) */}
        <div className="bg-[#fbfaf5] dark:bg-[#162728] border border-[#f3d9d4] dark:border-[#3b2723] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-[#71817e] dark:text-[#9cb4ae] font-mono tracking-wide">
                  Stock / Procurement
                </p>
                <h3 className="text-base font-bold text-[#16292e] dark:text-[#e6f0ed] tracking-tight font-hero">
                  Inventory Alerts
                </h3>
              </div>
              <span className="w-6 h-6 rounded-full bg-[#c84d38]/10 flex items-center justify-center">
                <AlertTriangle className="w-3.5 h-3.5 text-[#c84d38]" />
              </span>
            </div>

            {/* Critical Stock List with Clean Dividers */}
            <div className="divide-y divide-[#d6ded7] dark:divide-[#233e3b] pt-1">
              <div className="flex items-center justify-between py-2.5">
                <div>
                  <p className="text-xs font-bold text-[#16292e] dark:text-white">HVAC compressor unit</p>
                  <p className="text-[11px] text-[#71817e] font-mono">3 left · reorder point 10</p>
                </div>
                <span className="text-sm font-extrabold text-[#c84d38] font-mono">03</span>
              </div>

              <div className="flex items-center justify-between py-2.5">
                <div>
                  <p className="text-xs font-bold text-[#16292e] dark:text-white">Network patch cables (Cat6)</p>
                  <p className="text-[11px] text-[#71817e] font-mono">12 left · reorder point 25</p>
                </div>
                <span className="text-sm font-extrabold text-[#d9a52c] font-mono">12</span>
              </div>

              <div className="flex items-center justify-between py-2.5">
                <div>
                  <p className="text-xs font-bold text-[#16292e] dark:text-white">Safety harness kits</p>
                  <p className="text-[11px] text-[#71817e] font-mono">6 left · reorder point 15</p>
                </div>
                <span className="text-sm font-extrabold text-[#c84d38] font-mono">06</span>
              </div>
            </div>
          </div>

          <Link
            href="/inventory#po"
            className="w-full py-2.5 bg-[#b84d38] hover:bg-[#a1402e] text-white text-xs font-bold rounded-xl transition text-center shadow-sm block"
          >
            Create Purchase Order
          </Link>
        </div>

        {/* Card 3: Customer Satisfaction */}
        <div className="bg-[#fbfaf5] dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-[#71817e] dark:text-[#9cb4ae] font-mono tracking-wide">
                  Post-Service Surveys
                </p>
                <h3 className="text-base font-bold text-[#16292e] dark:text-[#e6f0ed] tracking-tight font-hero">
                  Customer Satisfaction
                </h3>
              </div>
              <span className="w-6 h-6 rounded-full bg-[#2563EB]/10 flex items-center justify-center">
                <Heart className="w-3.5 h-3.5 text-[#2563EB]" />
              </span>
            </div>

            {/* Score & Stars */}
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-extrabold text-[#16292e] dark:text-white font-hero">4.7</span>
              <span className="text-xs text-[#71817e] font-mono">/ 5.0 · 512 reviews</span>
            </div>

            {/* Star Icons */}
            <div className="flex items-center space-x-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Star Rating Breakdown */}
            <div className="space-y-2 pt-1 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between text-[#71817e]">
                  <span>5 stars</span>
                  <span className="font-mono font-bold text-[#16292e] dark:text-white">68%</span>
                </div>
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                  <div className="bg-[#2563EB] h-full rounded-full" style={{ width: '68%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[#71817e]">
                  <span>4 stars</span>
                  <span className="font-mono font-bold text-[#16292e] dark:text-white">22%</span>
                </div>
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                  <div className="bg-[#d9a52c] h-full rounded-full" style={{ width: '22%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[#71817e]">
                  <span>1-3 stars</span>
                  <span className="font-mono font-bold text-[#16292e] dark:text-white">10%</span>
                </div>
                <div className="w-full bg-[#e3e9e2] dark:bg-[#1f3a38] h-[3px] rounded-full overflow-hidden">
                  <div className="bg-[#93C5FD] h-full rounded-full" style={{ width: '10%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
