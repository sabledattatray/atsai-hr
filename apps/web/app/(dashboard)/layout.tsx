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
    <div className="min-h-screen bg-[#F3F2EA] dark:bg-[#111e1f] text-[#17333A] dark:text-[#e6f0ed] flex transition-colors">
      {/* Desktop Persistent Sidebar */}
      <div className="hidden md:block">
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
              onToggleCollapse={() => setMobileSidebarOpen(false)}
              timeString={timeString}
            />
          </div>
        </div>
      )}

      {/* Main Workspace Column */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <AppHeader
          user={currentUser}
          onLogout={logout}
          onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        />

        <main className="flex-1 p-5 sm:p-7 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
