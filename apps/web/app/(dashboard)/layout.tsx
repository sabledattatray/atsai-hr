'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/auth-context';
import { AppSidebar } from '../../components/shell/AppSidebar';
import { AppHeader } from '../../components/shell/AppHeader';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [timeString, setTimeString] = useState('09:42:18');

  const currentUser = user || {
    id: 'usr-fsm-avery-01',
    firstName: 'Avery',
    lastName: 'Morgan',
    email: 'admin@demo.nexorahr.com',
    roles: ['COMPANY_ADMIN'],
    permissions: ['*'],
    isSuperAdmin: true,
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(now.toTimeString().split(' ')[0]);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Desktop Fixed Persistent Sidebar (100% Locked in place, bounded strictly to viewport) */}
      <div
        className={`hidden md:block fixed inset-y-0 left-0 z-40 h-full max-h-screen overflow-hidden transition-all duration-200 ${
          collapsed ? 'w-[76px]' : 'w-[250px]'
        }`}
      >
        <AppSidebar
          user={currentUser}
          onLogout={logout}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(!collapsed)}
          timeString={timeString}
        />
      </div>

      {/* Mobile Drawer Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative z-50 w-72 h-full shadow-2xl">
            <AppSidebar
              user={currentUser}
              onLogout={logout}
              collapsed={false}
              onToggleCollapse={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              timeString={timeString}
            />
          </div>
        </div>
      )}

      {/* Main Workspace Column: 100% Full Width edge-to-edge */}
      <div
        className={`w-full min-h-screen flex flex-col transition-all duration-200 ${
          collapsed ? 'md:pl-[76px]' : 'md:pl-[250px]'
        }`}
      >
        <AppHeader
          user={currentUser}
          onLogout={logout}
          onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        />

        <main className="flex-1 w-full p-4 sm:p-6 lg:p-8 !pb-44 space-y-6 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
