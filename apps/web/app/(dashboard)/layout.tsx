'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/auth-context';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  Clock,
  DollarSign,
  ShieldAlert,
  LogOut,
  Building,
  UserCheck,
  Loader2,
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
        <p className="text-sm">Verifying NEXORA session...</p>
      </div>
    );
  }

  const navItems = [
    { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Organization', href: '/organization', icon: Building },
    { label: 'Employees', href: '/employees', icon: Users },
    { label: 'My Self-Service', href: '/profile', icon: UserCheck },
    { label: 'Recruitment & ATS', href: '#', icon: Briefcase, badge: 'Phase 3' },
    { label: 'Attendance & Shifts', href: '#', icon: Clock, badge: 'Phase 4' },
    { label: 'Leave Management', href: '#', icon: Calendar, badge: 'Phase 4' },
    { label: 'Payroll & Statutory', href: '#', icon: DollarSign, badge: 'Phase 4' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r border-slate-800 bg-slate-900/50 flex flex-col justify-between p-4">
        <div>
          {/* Logo & Tenant Context */}
          <div className="flex items-center space-x-3 px-2 py-3 mb-6 border-b border-slate-800">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-md">
              N
            </div>
            <div className="overflow-hidden">
              <span className="font-bold text-sm tracking-tight text-white block truncate">
                {user.tenantName || 'NEXORA Platform'}
              </span>
              <span className="text-[11px] text-slate-400 font-mono block truncate">
                {user.tenantSlug ? `${user.tenantSlug}.nexorahr.com` : 'SuperAdmin Scope'}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-800/60 transition group"
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 transition" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-medium">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout */}
        <div className="pt-4 border-t border-slate-800 px-2">
          <div className="flex items-center justify-between mb-3">
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
            </div>
            <div className="flex flex-wrap gap-1">
              {user.roles.slice(0, 1).map((r) => (
                <span key={r} className="text-[9px] bg-indigo-950 text-indigo-300 border border-indigo-700/50 px-1.5 py-0.5 rounded">
                  {r}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => logout()}
            className="w-full py-2 px-3 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900 text-xs text-slate-300 hover:text-red-400 transition flex items-center justify-center space-x-2"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
