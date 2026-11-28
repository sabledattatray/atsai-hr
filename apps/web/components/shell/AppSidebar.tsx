'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SessionUser } from '@nexora/types';
import {
  LayoutDashboard,
  Users,
  Building2,
  BadgeCheck,
  CalendarCheck,
  Calendar,
  Clock,
  Sun,
  Timer,
  DollarSign,
  Layers,
  Cpu,
  FileText,
  Percent,
  Receipt,
  CreditCard,
  Briefcase,
  UserPlus,
  FileSpreadsheet,
  MessagesSquare,
  GitBranch,
  Award,
  BarChart3,
  Target,
  Sparkles,
  MessageSquareCode,
  GraduationCap,
  Workflow,
  MapPin,
  ShieldCheck,
  FolderOpen,
  Laptop,
  LineChart,
  FileCheck,
  PieChart,
  TrendingUp,
  Contact2,
  UserCog,
  KeyRound,
  History,
  Settings,
  ChevronDown,
  ChevronRight,
  LogOut,
  Radio,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

interface AppSidebarProps {
  user: SessionUser;
  onLogout: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  timeString: string;
}

export const navGroups = [
  {
    group: 'MAIN',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    group: 'HR MANAGEMENT',
    items: [
      { label: 'HR Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Employees', href: '/employees', icon: Users },
      { label: 'Departments', href: '/organization?tab=departments', icon: Building2 },
      { label: 'Designations', href: '/organization?tab=designations', icon: BadgeCheck },
      { label: 'Attendance', href: '/attendance', icon: CalendarCheck },
      { label: 'Leave Management', href: '/attendance#leave', icon: Calendar },
      { label: 'Shift Management', href: '/organization#shifts', icon: Clock },
      { label: 'Holidays', href: '/organization#holidays', icon: Sun },
      { label: 'Timesheets', href: '/attendance#timesheets', icon: Timer },
    ],
  },
  {
    group: 'PAYROLL',
    items: [
      { label: 'Payroll Dashboard', href: '/payroll', icon: DollarSign },
      { label: 'Salary Structure', href: '/payroll#structure', icon: Layers },
      { label: 'Payroll Processing', href: '/payroll#processing', icon: Cpu },
      { label: 'Payslips', href: '/payroll#payslips', icon: FileText },
      { label: 'Tax & Deductions', href: '/payroll#tax', icon: Percent },
      { label: 'Reimbursements', href: '/payroll#reimbursements', icon: Receipt },
      { label: 'Expenses', href: '/payroll#expenses', icon: CreditCard },
    ],
  },
  {
    group: 'RECRUITMENT',
    items: [
      { label: 'Job Openings', href: '/recruitment', icon: Briefcase },
      { label: 'Candidates', href: '/recruitment#candidates', icon: UserPlus },
      { label: 'Applications', href: '/recruitment#applications', icon: FileSpreadsheet },
      { label: 'Interviews', href: '/recruitment#interviews', icon: MessagesSquare },
      { label: 'Recruitment Pipeline', href: '/recruitment#pipeline', icon: GitBranch },
      { label: 'Offer Management', href: '/recruitment#offers', icon: Award },
    ],
  },
  {
    group: 'PERFORMANCE',
    items: [
      { label: 'Performance Dashboard', href: '/performance', icon: BarChart3 },
      { label: 'Goals & Objectives', href: '/performance#goals', icon: Target },
      { label: 'Appraisals', href: '/performance#appraisals', icon: Sparkles },
      { label: 'Reviews', href: '/performance#reviews', icon: MessageSquareCode },
      { label: 'Training & Development', href: '/performance#training', icon: GraduationCap },
    ],
  },
  {
    group: 'ORGANIZATION',
    items: [
      { label: 'Organization Chart', href: '/organization', icon: Workflow },
      { label: 'Branches & Locations', href: '/organization#branches', icon: MapPin },
      { label: 'Company Policies', href: '/organization#policies', icon: ShieldCheck },
      { label: 'Documents', href: '/organization#documents', icon: FolderOpen },
      { label: 'Assets', href: '/organization#assets', icon: Laptop },
    ],
  },
  {
    group: 'REPORTS & ANALYTICS',
    items: [
      { label: 'HR Analytics', href: '/reports', icon: LineChart },
      { label: 'Attendance Reports', href: '/reports#attendance', icon: FileCheck },
      { label: 'Payroll Reports', href: '/reports#payroll', icon: PieChart },
      { label: 'Recruitment Reports', href: '/reports#recruitment', icon: TrendingUp },
      { label: 'Employee Reports', href: '/reports#employee', icon: Contact2 },
    ],
  },
  {
    group: 'ADMINISTRATION',
    items: [
      { label: 'User Management', href: '/admin/users', icon: UserCog },
      { label: 'Roles & Permissions', href: '/admin/roles', icon: KeyRound },
      { label: 'Audit Logs', href: '/admin/audit', icon: History },
      { label: 'System Settings', href: '/admin/settings', icon: Settings },
    ],
  },
];

export function AppSidebar({
  user,
  onLogout,
  collapsed,
  onToggleCollapse,
  timeString,
}: AppSidebarProps) {
  const pathname = usePathname();
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (group: string) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [group]: !prev[group],
    }));
  };

  return (
    <aside
      className={`flex-shrink-0 bg-[#103332] text-slate-200 border-r border-[#204946] flex flex-col justify-between h-screen sticky top-0 z-40 transition-all duration-200 select-none ${
        collapsed ? 'w-[76px]' : 'w-[250px]'
      }`}
    >
      {/* Top Header & Navigation Container */}
      <div className="overflow-y-auto px-3.5 py-4 space-y-5 flex-1">
        {/* Brand / Logo Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#1f4845]">
          <div className="flex items-center space-x-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#197D74] to-[#C7E86B] flex items-center justify-center text-slate-950 font-black shadow-md flex-shrink-0">
              <Radio className="w-4 h-4 text-slate-950 stroke-[2.5]" />
            </div>
            {!collapsed && (
              <div className="leading-tight">
                <span className="font-extrabold text-[15px] tracking-tight text-white flex items-center space-x-1.5 font-hero">
                  <span>NEXORA</span>
                  <span className="text-[10px] font-bold text-[#C7E86B] px-1 py-0.2 rounded bg-emerald-950/80 border border-emerald-500/40">
                    HRMS
                  </span>
                </span>
                <p className="text-[10px] text-[#708681] font-mono">Enterprise FSM</p>
              </div>
            )}
          </div>

          <button
            onClick={onToggleCollapse}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1 rounded-md text-[#708681] hover:text-white hover:bg-[#194844] transition"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Live Status Strip */}
        {!collapsed && (
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#0c2423] border border-[#1b4341] text-[11px] font-mono text-[#C7E86B]">
            <span className="flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7E86B] animate-pulse" />
              <span className="font-semibold text-emerald-200">HR Operations Live</span>
            </span>
            <span className="text-[#91A29B] text-[10px]">{timeString}</span>
          </div>
        )}

        {/* Navigation Groups */}
        <nav className="space-y-4 pt-1">
          {navGroups.map((sec) => {
            const isGroupCollapsed = collapsedGroups[sec.group];
            return (
              <div key={sec.group} className="space-y-1">
                {!collapsed && (
                  <button
                    onClick={() => toggleGroup(sec.group)}
                    className="w-full flex items-center justify-between px-2 text-[10px] font-bold uppercase tracking-wider text-[#708681] hover:text-slate-200 transition py-1"
                  >
                    <span>{sec.group}</span>
                    {isGroupCollapsed ? (
                      <ChevronRight className="w-3 h-3 text-[#91A29B]" />
                    ) : (
                      <ChevronDown className="w-3 h-3 text-[#91A29B]" />
                    )}
                  </button>
                )}

                {(!isGroupCollapsed || collapsed) && (
                  <div className="space-y-0.5">
                    {sec.items.map((item) => {
                      const Icon = item.icon;
                      const isActive =
                        pathname === item.href ||
                        (item.href !== '/dashboard' && pathname.startsWith(item.href.split('#')[0].split('?')[0]) && item.href !== '/');
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          title={collapsed ? item.label : undefined}
                          className={`flex items-center ${
                            collapsed ? 'justify-center px-2 py-2' : 'space-x-2.5 px-2.5 py-1.5'
                          } rounded-lg text-xs font-medium transition-all ${
                            isActive
                              ? 'bg-[#197D74] text-white shadow-sm font-semibold'
                              : 'text-slate-300 hover:text-white hover:bg-[#194844]'
                          }`}
                        >
                          <Icon
                            className={`w-3.5 h-3.5 flex-shrink-0 ${
                              isActive ? 'text-[#C7E86B]' : 'text-[#91A29B]'
                            }`}
                          />
                          {!collapsed && <span className="truncate">{item.label}</span>}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* User Profile Footer Card */}
      <div className="p-2.5 border-t border-[#1f4845] bg-[#0c2423]">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'}`}>
          <div className="flex items-center space-x-2 overflow-hidden">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 to-emerald-400 text-slate-950 font-bold flex items-center justify-center text-xs flex-shrink-0">
              {user.firstName?.[0] || 'A'}
            </div>
            {!collapsed && (
              <div className="overflow-hidden leading-tight">
                <p className="text-xs font-bold text-white truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-[10px] text-[#708681] truncate">Admin · HQ Bangalore</p>
              </div>
            )}
          </div>
          {!collapsed && (
            <button
              onClick={onLogout}
              title="Sign Out"
              className="p-1.5 rounded-md text-[#91A29B] hover:text-rose-400 hover:bg-[#194844] transition"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
