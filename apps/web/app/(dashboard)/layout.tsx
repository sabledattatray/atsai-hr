'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '../../context/auth-context';
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Calendar,
  Clock,
  DollarSign,
  Receipt,
  Award,
  FolderOpen,
  Briefcase,
  UserPlus,
  MessagesSquare,
  Search,
  Bell,
  Moon,
  MessageCircle,
  Plus,
  ChevronDown,
  LogOut,
  Radio,
  Loader2,
  Building2,
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [timeString, setTimeString] = useState('09:42:18');

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(now.toTimeString().split(' ')[0]);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#102f32] flex flex-col items-center justify-center text-emerald-300">
        <Loader2 className="w-9 h-9 animate-spin text-[#bef264] mb-3" />
        <p className="text-sm font-medium tracking-wide">Initializing SmartHR FSM workspace...</p>
      </div>
    );
  }

  const navSections = [
    {
      group: 'Main',
      items: [
        { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      group: 'HR Management',
      items: [
        { label: 'HR Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { label: 'Employees', href: '/employees', icon: Users },
        { label: 'Attendance', href: '/attendance', icon: CalendarCheck },
        { label: 'Leave', href: '/attendance#leave', icon: Calendar },
        { label: 'Shifts', href: '/organization', icon: Clock },
        { label: 'Payroll', href: '#payroll', icon: DollarSign },
        { label: 'Expenses', href: '#expenses', icon: Receipt },
        { label: 'Performance', href: '#performance', icon: Award },
        { label: 'Documents', href: '/organization', icon: FolderOpen },
      ],
    },
    {
      group: 'Recruitment',
      items: [
        { label: 'Job Openings', href: '#jobs', icon: Briefcase },
        { label: 'Candidates', href: '#candidates', icon: UserPlus },
        { label: 'Interviews', href: '#interviews', icon: MessagesSquare },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f2f0e8] text-[#16292e] flex">
      {/* 268px Left Fixed Sidebar */}
      <aside className="w-[268px] flex-shrink-0 bg-[#102f32] border-r border-[#2e514e] text-slate-200 flex flex-col justify-between h-screen sticky top-0 z-40 select-none">
        <div className="overflow-y-auto px-4 py-5 space-y-6">
          {/* Logo & Brand Header */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3 px-1">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#1f786f] to-[#bef264] flex items-center justify-center text-slate-950 font-extrabold text-xl shadow-lg">
                <Radio className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-extrabold text-lg tracking-tight text-white flex items-center space-x-1.5">
                  <span>SmartHR</span>
                  <span className="text-[11px] font-bold text-[#bef264] px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40">
                    FSM
                  </span>
                </span>
              </div>
            </div>

            {/* Network Status Live Strip */}
            <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#0c2325] border border-[#234749] text-[11px] font-mono text-[#a3e635]">
              <span className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-[#bef264] animate-pulse" />
                <span className="font-semibold text-emerald-200">Network Stable</span>
              </span>
              <span className="text-slate-400">{timeString}</span>
            </div>
          </div>

          {/* Navigation Groups */}
          <nav className="space-y-6">
            {navSections.map((sec) => (
              <div key={sec.group} className="space-y-1.5">
                <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#719293]">
                  {sec.group}
                </p>
                <div className="space-y-0.5">
                  {sec.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        className={`flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-[#1f786f] text-white shadow-sm shadow-[#1f786f]/40 font-bold'
                            : 'text-slate-300 hover:text-white hover:bg-[#183d3f]'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${isActive ? 'text-[#bef264]' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom User Profile Card */}
        <div className="p-3 border-t border-[#234749] bg-[#0c2325]">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-emerald-400 text-slate-950 font-bold flex items-center justify-center text-xs flex-shrink-0">
                {user.firstName[0]}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-white truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-[10px] text-[#719293] truncate">Admin · HQ Bangalore</p>
              </div>
            </div>
            <button
              onClick={() => logout()}
              title="Sign Out"
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-[#183d3f] transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Top Header (76px) */}
        <header className="h-[76px] sticky top-0 z-30 bg-[#fbfaf5]/95 backdrop-blur border-b border-[#d6ded7] px-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#64777c]">
              Dashboard <span className="mx-1">/</span> <span className="text-[#16292e] font-semibold">Overview</span>
            </p>
            <h2 className="text-sm font-bold text-[#16292e] tracking-tight">
              {pathname === '/attendance' ? 'Attendance Register' : 'FSM Operations Portal'}
            </h2>
          </div>

          <div className="flex items-center space-x-3.5">
            {/* Search Input with ⌘K badge */}
            <div className="relative w-64 hidden sm:block">
              <Search className="w-4 h-4 text-[#71817e] absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search workspace..."
                className="w-full bg-[#f2f0e8] border border-[#d6ded7] rounded-xl pl-9 pr-12 py-1.5 text-xs text-[#16292e] placeholder-[#71817e] focus:outline-none focus:border-[#1f786f]"
              />
              <span className="absolute right-2.5 top-2 text-[10px] bg-[#e3e9e2] text-[#496668] px-1.5 py-0.5 rounded font-mono font-medium">
                ⌘K
              </span>
            </div>

            {/* + Quick Add CTA Button */}
            <button className="px-3.5 py-2 bg-[#1f786f] hover:bg-[#175e57] text-white rounded-xl text-xs font-bold shadow-sm shadow-[#1f786f]/25 transition flex items-center space-x-1.5">
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Quick Add</span>
            </button>

            {/* Notification Bell */}
            <button className="p-2 rounded-xl border border-[#d6ded7] bg-[#fbfaf5] text-[#496668] hover:text-[#16292e] relative">
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-red-500 absolute top-1.5 right-1.5 ring-2 ring-white" />
            </button>

            {/* Theme Toggle */}
            <button className="p-2 rounded-xl border border-[#d6ded7] bg-[#fbfaf5] text-[#496668] hover:text-[#16292e]">
              <Moon className="w-4 h-4" />
            </button>

            {/* Chat Icon */}
            <button className="p-2 rounded-xl border border-[#d6ded7] bg-[#fbfaf5] text-[#496668] hover:text-[#16292e]">
              <MessageCircle className="w-4 h-4" />
            </button>

            {/* User Dropdown */}
            <div className="flex items-center space-x-2 pl-2 border-l border-[#d6ded7]">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-emerald-400 text-slate-950 font-bold flex items-center justify-center text-xs">
                {user.firstName[0]}
              </div>
              <span className="text-xs font-bold text-[#16292e] hidden md:inline">
                {user.firstName}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#71817e]" />
            </div>
          </div>
        </header>

        {/* Content View Canvas */}
        <main className="flex-1 p-6 md:p-8 space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
