'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SessionUser } from '@nexora/types';
import {
  Search,
  Plus,
  Bell,
  Moon,
  Sun,
  ChevronDown,
  User,
  Settings,
  LogOut,
  UserPlus,
  CalendarPlus,
  Briefcase,
  Clock,
  Menu,
  CheckCircle2,
} from 'lucide-react';

interface AppHeaderProps {
  user: SessionUser;
  onLogout: () => void;
  onToggleSidebar?: () => void;
}

export function AppHeader({ user, onLogout, onToggleSidebar }: AppHeaderProps) {
  const pathname = usePathname();
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setDarkMode(true);
    }
  };

  // Derive human-friendly title and category for stacked header
  const getHeaderTitles = () => {
    if (pathname === '/dashboard') return { category: 'Dashboard', pageName: 'Overview' };
    if (pathname === '/attendance') return { category: 'HR Management', pageName: 'Attendance' };
    if (pathname === '/leave') return { category: 'HR Management', pageName: 'Leave' };
    if (pathname === '/shifts') return { category: 'HR Management', pageName: 'Shifts' };
    if (pathname === '/payroll') return { category: 'HR Management', pageName: 'Payroll' };
    if (pathname === '/expenses') return { category: 'HR Management', pageName: 'Expenses' };
    if (pathname === '/performance') return { category: 'HR Management', pageName: 'Performance' };
    if (pathname === '/documents') return { category: 'HR Management', pageName: 'Documents' };
    if (pathname === '/employees') return { category: 'HR Management', pageName: 'Employees' };
    if (pathname === '/employees/new') return { category: 'Employees', pageName: 'Onboard Employee' };
    if (pathname === '/recruitment') return { category: 'Recruitment', pageName: 'Job Openings' };
    if (pathname === '/recruitment/candidates') return { category: 'Recruitment', pageName: 'Candidates' };
    if (pathname === '/recruitment/interviews') return { category: 'Recruitment', pageName: 'Interviews' };
    if (pathname === '/recruitment/onboarding') return { category: 'Recruitment', pageName: 'Onboarding' };
    if (pathname === '/field-service') return { category: 'Field Service', pageName: 'Dispatch Orders' };
    if (pathname === '/inventory') return { category: 'Inventory', pageName: 'Warehouse Stock' };
    if (pathname === '/fleet') return { category: 'Fleet', pageName: 'Vehicles' };
    if (pathname === '/ai') return { category: 'AI & Insights', pageName: 'AI Assistant' };
    if (pathname === '/reports') return { category: 'Reports', pageName: 'Analytics' };
    if (pathname === '/settings') return { category: 'Settings', pageName: 'General Settings' };
    if (pathname === '/settings/roles') return { category: 'Settings', pageName: 'Roles & Permissions' };
    if (pathname === '/settings/workflow') return { category: 'Settings', pageName: 'Workflow' };
    return { category: 'ATS AI', pageName: 'Overview' };
  };

  const { category, pageName } = getHeaderTitles();

  return (
    <header className="h-[70px] sticky top-0 z-30 bg-white/95 dark:bg-[#0B0F19]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 sm:px-8 flex items-center justify-between transition-colors">
      {/* Left: Mobile Toggle & Page Title (Stacked Dashboard / Overview) */}
      <div className="flex items-center space-x-3">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="md:hidden p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <div className="leading-tight">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {category}
          </p>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
            {pageName}
          </h2>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3">
        {/* Search Input with ⌘K Badge */}
        <div className="relative w-52 lg:w-64 hidden sm:block">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search workspace..."
            className="w-full bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 rounded-lg pl-8 pr-10 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#2563EB]"
          />
          <span className="absolute right-2.5 top-2 text-[10px] bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 px-1 py-0.5 rounded font-mono font-semibold">
            ⌘K
          </span>
        </div>

        {/* Quick Add CTA with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setQuickAddOpen(!quickAddOpen)}
            className="px-3 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-semibold shadow-sm shadow-[#2563EB]/20 transition flex items-center space-x-1.5"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span className="hidden md:inline">Quick Add</span>
            <ChevronDown className="w-3 h-3 text-blue-200" />
          </button>

          {quickAddOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-1.5 z-50 text-xs">
              <Link
                href="/employees/new"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2.5 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70"
              >
                <UserPlus className="w-4 h-4 text-[#2563EB]" />
                <span>Onboard New Employee</span>
              </Link>
              <Link
                href="/attendance#leave"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2.5 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70"
              >
                <CalendarPlus className="w-4 h-4 text-amber-500" />
                <span>Apply Employee Leave</span>
              </Link>
              <Link
                href="/recruitment#new-job"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2.5 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70"
              >
                <Briefcase className="w-4 h-4 text-[#2563EB]" />
                <span>Create Job Requisition</span>
              </Link>
              <Link
                href="/attendance"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2.5 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70"
              >
                <Clock className="w-4 h-4 text-blue-500" />
                <span>Manual Attendance Entry</span>
              </Link>
            </div>
          )}
        </div>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/70 text-slate-500 hover:text-slate-900 dark:hover:text-white relative transition"
          >
            <Bell className="w-3.5 h-3.5" />
            <span className="w-2 h-2 rounded-full bg-red-500 absolute top-1.5 right-1.5 ring-2 ring-white dark:ring-slate-900" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl p-3 z-50 text-xs space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                <span className="font-bold text-slate-900 dark:text-white">Notifications</span>
                <span className="text-[10px] text-[#2563EB] font-medium cursor-pointer">Mark all read</span>
              </div>
              <div className="space-y-2 pt-1">
                <div className="flex items-start space-x-2.5 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Payroll Run Completed</p>
                    <p className="text-[11px] text-slate-500">94% of monthly disbursements processed.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <Clock className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">3 Attendance Exceptions</p>
                    <p className="text-[11px] text-slate-500">Pending punch regularisation approval.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle (Light / Dark) */}
        <button
          onClick={toggleDarkMode}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/70 text-slate-500 hover:text-slate-900 dark:hover:text-white transition"
        >
          {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
        </button>

        {/* User Profile Dropdown */}
        <div className="relative pl-1 border-l border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            className="flex items-center space-x-2 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center text-xs">
              {user.firstName?.[0] || 'A'}
            </div>
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 hidden md:inline">
              {user.firstName}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {userDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-1.5 z-50 text-xs">
              <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-800">
                <p className="font-bold text-slate-900 dark:text-white">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
              </div>
              <Link
                href="/profile"
                onClick={() => setUserDropdownOpen(false)}
                className="flex items-center space-x-2 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70"
              >
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>My Profile</span>
              </Link>
              <Link
                href="/organization"
                onClick={() => setUserDropdownOpen(false)}
                className="flex items-center space-x-2 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70"
              >
                <Settings className="w-3.5 h-3.5 text-slate-400" />
                <span>Company Settings</span>
              </Link>
              <button
                onClick={() => {
                  setUserDropdownOpen(false);
                  onLogout();
                }}
                className="w-full flex items-center space-x-2 px-3 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-left border-t border-slate-200 dark:border-slate-800"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
