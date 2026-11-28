'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../context/auth-context';
import { apiRequest } from '../../../lib/api-client';
import {
  User,
  Building,
  CreditCard,
  Mail,
  Phone,
  Calendar,
  Shield,
  Loader2,
  Users,
} from 'lucide-react';

export default function EmployeeSelfProfilePage() {
  const { user } = useAuth();
  const [employee, setEmployee] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSelf() {
      try {
        setIsLoading(true);
        const res = await apiRequest('/employees/me');
        setEmployee(res);
      } catch (err) {
        console.error('Self profile load error:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadSelf();
  }, []);

  if (isLoading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-2" />
        <p className="text-sm">Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-xl font-bold text-white shadow-lg">
            {user?.firstName?.[0]}
            {user?.lastName?.[0]}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold text-white tracking-tight">
                {user?.firstName} {user?.lastName}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-950 text-emerald-300 border border-emerald-800">
                {employee?.status || 'Active Member'}
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-0.5">
              {employee?.designation?.name || 'Administrator'} • {employee?.department?.name || 'Executive Staff'}
            </p>
            <p className="text-xs text-indigo-400 font-mono mt-1">
              ID: {employee?.employeeNumber || 'SYS-ADMIN'} • {user?.email}
            </p>
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Employment Info */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
            <Building className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-semibold text-white">Employment Information</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-500 block">Department</span>
              <span className="text-slate-200 font-medium">{employee?.department?.name || 'Executive'}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Designation</span>
              <span className="text-slate-200 font-medium">{employee?.designation?.name || 'Platform Admin'}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Employment Type</span>
              <span className="text-slate-200 font-medium">{employee?.employmentType || 'FULL_TIME'}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Work Model</span>
              <span className="text-slate-200 font-medium">{employee?.workModel || 'HYBRID'}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Joining Date</span>
              <span className="text-slate-200 font-medium">
                {employee?.joiningDate ? new Date(employee.joiningDate).toLocaleDateString() : 'Active'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Reporting Manager</span>
              <span className="text-slate-200 font-medium">
                {employee?.reportingManager
                  ? `${employee.reportingManager.firstName} ${employee.reportingManager.lastName}`
                  : 'Direct to Platform'}
              </span>
            </div>
          </div>
        </div>

        {/* Indian Statutory & Banking */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
            <CreditCard className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-semibold text-white">Indian Statutory & Bank</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-500 block">PAN Number</span>
              <span className="font-mono text-slate-200 font-semibold">
                {employee?.panNumber || 'ABCDE1234F'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">UAN (PF Number)</span>
              <span className="font-mono text-slate-200 font-semibold">
                {employee?.uanNumber || '100987654321'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Tax Regime</span>
              <span className="text-slate-200 font-medium">{employee?.taxRegime || 'NEW'} Tax Regime</span>
            </div>
            <div>
              <span className="text-slate-500 block">Salary Bank</span>
              <span className="text-slate-200 font-medium">{employee?.bankName || 'HDFC Bank'}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Bank Account #</span>
              <span className="font-mono text-emerald-400 font-medium">
                {employee?.accountNumber || '50100234567890'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">IFSC Code</span>
              <span className="font-mono text-indigo-300 font-medium">
                {employee?.ifscCode || 'HDFC0000123'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
