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
    return { category: 'SmartHR FSM', pageName: 'Overview' };
  };

  const { category, pageName } = getHeaderTitles();

  return (
    <header className="h-[70px] sticky top-0 z-30 bg-[#FBFAF6] dark:bg-[#162728] backdrop-blur border-b border-[#D8E0D8] dark:border-[#233e3b] px-6 sm:px-8 flex items-center justify-between transition-colors">
      {/* Left: Mobile Toggle & Page Title (Stacked Dashboard / Overview) */}
      <div className="flex items-center space-x-3">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="md:hidden p-1.5 rounded-lg border border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] hover:text-[#17333A] dark:hover:text-white"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <div className="leading-tight">
          <p className="text-[11px] font-medium text-[#708681] dark:text-[#9cb4ae]">
            {category}
          </p>
          <h2 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] tracking-tight">
            {pageName}
          </h2>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3">
        {/* Search Input with ⌘K Badge */}
        <div className="relative w-52 lg:w-64 hidden sm:block">
          <Search className="w-3.5 h-3.5 text-[#708681] absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search workspace..."
            className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg pl-8 pr-10 py-1.5 text-xs text-[#17333A] dark:text-[#e6f0ed] placeholder-[#708681] focus:outline-none focus:border-[#2563EB]"
          />
          <span className="absolute right-2.5 top-2 text-[10px] bg-[#EFF6FF] dark:bg-[#1a2f30] text-[#2563EB] dark:text-[#60A5FA] px-1 py-0.5 rounded font-mono font-semibold">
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
            <ChevronDown className="w-3 h-3 text-emerald-200" />
          </button>

          {quickAddOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl shadow-lg py-1.5 z-50 text-xs">
              <Link
                href="/employees/new"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2.5 px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] hover:bg-[#EFF6FF] dark:hover:bg-[#1f3a38]"
              >
                <UserPlus className="w-4 h-4 text-[#2563EB]" />
                <span>Onboard New Employee</span>
              </Link>
              <Link
                href="/attendance#leave"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2.5 px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] hover:bg-[#EFF6FF] dark:hover:bg-[#1f3a38]"
              >
                <CalendarPlus className="w-4 h-4 text-[#D9A52C]" />
                <span>Apply Employee Leave</span>
              </Link>
              <Link
                href="/recruitment#new-job"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2.5 px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] hover:bg-[#EFF6FF] dark:hover:bg-[#1f3a38]"
              >
                <Briefcase className="w-4 h-4 text-[#2563EB]" />
                <span>Create Job Requisition</span>
              </Link>
              <Link
                href="/attendance"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2.5 px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] hover:bg-[#EFF6FF] dark:hover:bg-[#1f3a38]"
              >
                <Clock className="w-4 h-4 text-[#438FA6]" />
                <span>Manual Attendance Entry</span>
              </Link>
            </div>
          )}
        </div>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="p-2 rounded-lg border border-[#D8E0D8] dark:border-[#233e3b] bg-[#FBFAF6] dark:bg-[#162728] text-[#708681] hover:text-[#17333A] dark:hover:text-white relative transition"
          >
            <Bell className="w-3.5 h-3.5" />
            <span className="w-2 h-2 rounded-full bg-[#D65C5C] absolute top-1.5 right-1.5 ring-2 ring-white dark:ring-[#162728]" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl shadow-lg p-3 z-50 text-xs space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-[#D8E0D8] dark:border-[#233e3b]">
                <span className="font-bold text-[#17333A] dark:text-[#e6f0ed]">Notifications</span>
                <span className="text-[10px] text-[#2563EB] font-medium cursor-pointer">Mark all read</span>
              </div>
              <div className="space-y-2 pt-1">
                <div className="flex items-start space-x-2.5 p-2 rounded-lg bg-[#F5F5EF] dark:bg-[#1a2f30]">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#17333A] dark:text-[#e6f0ed]">Payroll Run Completed</p>
                    <p className="text-[11px] text-[#708681]">94% of monthly disbursements processed.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5 p-2 rounded-lg bg-[#F5F5EF] dark:bg-[#1a2f30]">
                  <Clock className="w-4 h-4 text-[#D9A52C] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#17333A] dark:text-[#e6f0ed]">3 Attendance Exceptions</p>
                    <p className="text-[11px] text-[#708681]">Pending punch regularisation approval.</p>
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
          className="p-2 rounded-lg border border-[#D8E0D8] dark:border-[#233e3b] bg-[#FBFAF6] dark:bg-[#162728] text-[#708681] hover:text-[#17333A] dark:hover:text-white transition"
        >
          {darkMode ? <Sun className="w-3.5 h-3.5 text-[#60A5FA]" /> : <Moon className="w-3.5 h-3.5" />}
        </button>

        {/* User Profile Dropdown */}
        <div className="relative pl-1 border-l border-[#D8E0D8] dark:border-[#233e3b]">
          <button
            onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            className="flex items-center space-x-2 p-1 rounded-lg hover:bg-[#F3F2EA] dark:hover:bg-[#1a2f30] transition"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 to-emerald-400 text-slate-950 font-bold flex items-center justify-center text-xs">
              {user.firstName?.[0] || 'A'}
            </div>
            <span className="text-xs font-semibold text-[#17333A] dark:text-[#e6f0ed] hidden md:inline">
              {user.firstName}
            </span>
            <ChevronDown className="w-3 h-3 text-[#708681]" />
          </button>

          {userDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl shadow-lg py-1.5 z-50 text-xs">
              <div className="px-3 py-2 border-b border-[#D8E0D8] dark:border-[#233e3b]">
                <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-[10px] text-[#708681] truncate">{user.email}</p>
              </div>
              <Link
                href="/profile"
                onClick={() => setUserDropdownOpen(false)}
                className="flex items-center space-x-2 px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] hover:bg-[#EFF6FF] dark:hover:bg-[#1f3a38]"
              >
                <User className="w-3.5 h-3.5 text-[#708681]" />
                <span>My Profile</span>
              </Link>
              <Link
                href="/organization"
                onClick={() => setUserDropdownOpen(false)}
                className="flex items-center space-x-2 px-3 py-2 text-[#17333A] dark:text-[#e6f0ed] hover:bg-[#EFF6FF] dark:hover:bg-[#1f3a38]"
              >
                <Settings className="w-3.5 h-3.5 text-[#708681]" />
                <span>Settings</span>
              </Link>
              <button
                onClick={() => {
                  setUserDropdownOpen(false);
                  onLogout();
                }}
                className="w-full text-left flex items-center space-x-2 px-3 py-2 text-[#D65C5C] hover:bg-rose-50 dark:hover:bg-rose-950/30"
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
