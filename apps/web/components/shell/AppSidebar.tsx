'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SessionUser } from '@nexora/types';
import {
  LayoutGrid,
  Radio,
  ChevronDown,
  ChevronRight,
  LineChart,
  Users,
  CalendarCheck,
  Calendar,
  Clock,
  DollarSign,
  Receipt,
  Award,
  FolderOpen,
  Briefcase,
  UserCheck,
  CalendarClock,
  UserPlus,
  Package,
  Warehouse,
  Boxes,
  FileSpreadsheet,
  Truck,
  ClipboardCheck,
  Wrench,
  Fuel,
  Sparkles,
  FileCheck,
  FileText,
  ClipboardList,
  Wallet,
  Settings,
  ShieldCheck,
  GitMerge,
  Bell,
  Globe,
  Sliders,
  LogIn,
  Key,
  Lock,
  Mail,
  ShieldAlert,
  ClockAlert,
  UserCog,
  LogOut,
  MapPin,
  Activity,
  Plane,
} from 'lucide-react';

interface AppSidebarProps {
  user: SessionUser;
  onLogout: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  timeString: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface NavGroup {
  group: string;
  items: NavItem[];
}

export const SIDEBAR_MENU: NavGroup[] = [
  {
    group: 'Main',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutGrid },
    ],
  },
  {
    group: 'Field Service',
    items: [
      { label: 'Jobs / Orders', href: '/field-service', icon: Activity },
      { label: 'Technicians', href: '/field-service#techs', icon: Users },
      { label: 'Dispatch Map', href: '/field-service#map', icon: MapPin },
    ],
  },
  {
    group: 'HR Management',
    items: [
      { label: 'HR Dashboard', href: '/hr-dashboard', icon: LineChart },
      { label: 'Employees', href: '/employees', icon: Users },
      { label: 'Attendance', href: '/attendance', icon: CalendarCheck },
      { label: 'Leave', href: '/leave', icon: Plane },
      { label: 'Shifts', href: '/shifts', icon: Clock },
      { label: 'Payroll', href: '/payroll', icon: DollarSign },
      { label: 'Expenses', href: '/expenses', icon: Receipt },
      { label: 'Performance', href: '/performance', icon: Award },
      { label: 'Documents', href: '/documents', icon: FolderOpen },
    ],
  },
  {
    group: 'Recruitment',
    items: [
      { label: 'Job Openings', href: '/recruitment', icon: Briefcase },
      { label: 'Candidates', href: '/recruitment/candidates', icon: UserCheck },
      { label: 'Interviews', href: '/recruitment/interviews', icon: CalendarClock },
      { label: 'Onboarding', href: '/recruitment/onboarding', icon: UserPlus },
    ],
  },
  {
    group: 'Inventory',
    items: [
      { label: 'Products / Parts', href: '/inventory', icon: Package },
      { label: 'Warehouses', href: '/inventory#warehouses', icon: Warehouse },
      { label: 'Technician Stock', href: '/inventory#stock', icon: Boxes },
      { label: 'Purchase Orders', href: '/inventory#po', icon: FileSpreadsheet },
    ],
  },
  {
    group: 'Fleet',
    items: [
      { label: 'Vehicles', href: '/fleet', icon: Truck },
      { label: 'Assignments', href: '/fleet#assignments', icon: ClipboardCheck },
      { label: 'Maintenance', href: '/fleet#maintenance', icon: Wrench },
      { label: 'Fuel', href: '/fleet#fuel', icon: Fuel },
    ],
  },
  {
    group: 'AI & Insights',
    items: [
      { label: 'AI Assistant', href: '/ai', icon: Sparkles },
      { label: 'Workforce Insights', href: '/ai#workforce', icon: LineChart },
      { label: 'Service Insights', href: '/ai#service', icon: FileCheck },
    ],
  },
  {
    group: 'Reports',
    items: [
      { label: 'HR Reports', href: '/reports', icon: Users },
      { label: 'Service Reports', href: '/reports#service', icon: ClipboardList },
      { label: 'Payroll Reports', href: '/reports#payroll', icon: Wallet },
      { label: 'Inventory Reports', href: '/reports#inventory', icon: Package },
    ],
  },
  {
    group: 'Settings',
    items: [
      { label: 'General Settings', href: '/settings', icon: Settings },
      { label: 'Roles & Permissions', href: '/settings/roles', icon: ShieldCheck },
      { label: 'Workflow', href: '/settings/workflow', icon: GitMerge },
      { label: 'Notifications', href: '/settings#notifications', icon: Bell },
      { label: 'Localization', href: '/settings#localization', icon: Globe },
      { label: 'System Settings', href: '/settings#system', icon: Sliders },
    ],
  },
  {
    group: 'Authentication',
    items: [
      { label: 'Sign In', href: '/login', icon: LogIn },
      { label: 'Sign Up', href: '/register', icon: UserPlus },
      { label: 'Forgot Password', href: '/login', icon: Key },
      { label: 'Reset Password', href: '/login', icon: Lock },
      { label: 'Email Verification', href: '/login', icon: Mail },
      { label: 'Two-Factor Authentication', href: '/login', icon: ShieldAlert },
      { label: 'Lock Screen', href: '/lock-screen', icon: Lock },
      { label: 'Session Expired', href: '/login', icon: ClockAlert },
      { label: 'Account Setup', href: '/register', icon: UserCog },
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
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({
    Inventory: true,
    Fleet: true,
    'AI & Insights': true,
    Reports: true,
    Authentication: true,
  });

  const toggleGroup = (group: string) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [group]: !prev[group],
    }));
  };

  return (
    <aside
      className={`bg-[#0B132B] text-slate-200 border-r border-[#1E293B] flex flex-col justify-between h-screen w-full select-none transition-all duration-200`}
    >
      {/* 1. TOP PINNED: Brand Header & Network Status (Fixed at top, never scrolls) */}
      <div className="px-3.5 pt-4 pb-3 flex-shrink-0 space-y-3 border-b border-[#1E293B]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#1D4ED8] to-[#2563EB] border border-[#3B82F6] flex items-center justify-center text-white flex-shrink-0 shadow-md">
              <Sparkles className="w-5 h-5 text-white stroke-[2.2]" />
            </div>
            {!collapsed && (
              <div className="leading-tight">
                <div className="font-black text-[18px] tracking-tight text-white flex items-center space-x-1.5 font-hero">
                  <span className="bg-gradient-to-r from-white via-slate-100 to-slate-200 bg-clip-text text-transparent">
                    ATS
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md bg-[#2563EB] text-[10px] font-bold text-white tracking-widest font-mono shadow-xs">
                    AI
                  </span>
                </div>
                <p className="text-[9.5px] font-mono text-slate-400 tracking-wider uppercase mt-0.5">
                  Talent & HRMS Cloud
                </p>
              </div>
            )}
          </div>

          <button
            onClick={onToggleCollapse}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-[#1E293B] transition"
          >
            <ChevronRight
              className={`w-4 h-4 transition-transform duration-200 ${
                collapsed ? '' : 'rotate-180'
              }`}
            />
          </button>
        </div>

        {/* Live Network Status Bar */}
        {!collapsed && (
          <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#070D1E] border border-[#1E293B] text-[11px] font-mono text-slate-300">
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-[#60A5FA] animate-pulse" />
              <span className="font-semibold text-slate-200">Network Stable</span>
            </span>
            <span className="text-slate-400 text-[10px]">{timeString}</span>
          </div>
        )}
      </div>

      {/* 2. MIDDLE SCROLLABLE: Navigation Sections */}
      <div className="overflow-y-auto px-3.5 py-3 space-y-4 flex-1 min-h-0">
        <nav className="space-y-4 pt-1">
          {SIDEBAR_MENU.map((sec) => {
            const isGroupCollapsed = collapsedGroups[sec.group];
            return (
              <div key={sec.group} className="space-y-1">
                {!collapsed && (
                  <button
                    onClick={() => toggleGroup(sec.group)}
                    className="w-full flex items-center justify-between px-2 text-[11px] font-medium text-[#7fa39e] hover:text-white transition py-1"
                  >
                    <span>{sec.group}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isGroupCollapsed ? '-rotate-90 text-slate-500' : 'text-[#7fa39e]'
                      }`}
                    />
                  </button>
                )}

                {(!isGroupCollapsed || collapsed) && (
                  <div className="space-y-0.5">
                    {sec.items.map((item) => {
                      const Icon = item.icon;
                      const itemBase = item.href.split('#')[0];
                      const isActive =
                        pathname === item.href ||
                        (item.href === '/employees' && pathname.startsWith('/employees/')) ||
                        (item.href === '/recruitment' && pathname === '/recruitment');

                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          title={collapsed ? item.label : undefined}
                          className={`relative flex items-center ${
                            collapsed ? 'justify-center px-2 py-2.5' : 'space-x-3 px-3 py-2'
                          } rounded-xl text-xs transition-all ${
                            isActive
                              ? 'bg-[#2563EB] text-white shadow-sm border border-[#2563EB] font-semibold'
                              : 'text-slate-300 hover:text-white hover:bg-[#1E293B]'
                          }`}
                        >
                          {/* Active Lime Left Border Pill Indicator */}
                          {isActive && !collapsed && (
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r bg-[#60A5FA]" />
                          )}

                          <Icon
                            className={`w-4 h-4 flex-shrink-0 ${
                              isActive ? 'text-[#60A5FA]' : 'text-slate-400'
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

      {/* User Profile Card */}
      <div className="p-3 border-t border-[#1E293B] bg-[#070D1E] flex-shrink-0">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'}`}>
          <div className="flex items-center space-x-2.5 overflow-hidden">
            {/* Avatar Photo / Gradient */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-rose-400 text-slate-950 font-bold flex items-center justify-center text-xs flex-shrink-0 ring-2 ring-[#2563EB]/40">
              {user.firstName?.[0] || 'A'}
            </div>
            {!collapsed && (
              <div className="overflow-hidden leading-tight">
                <p className="text-xs font-bold text-white truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-[10px] text-slate-400 font-mono truncate">Admin · HQ</p>
              </div>
            )}
          </div>
          {!collapsed && (
            <button
              onClick={onLogout}
              title="Sign Out"
              className="p-1 rounded-md text-slate-400 hover:text-rose-400 hover:bg-[#1E293B] transition"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
