'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { apiRequest } from '../../../../lib/api-client';
import {
  User,
  Building,
  CreditCard,
  Calendar,
  History,
  FileText,
  Mail,
  Phone,
  ShieldCheck,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Users,
} from 'lucide-react';

export default function EmployeeDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const [employee, setEmployee] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'job' | 'statutory' | 'timeline' | 'team'>('job');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadEmployee() {
      try {
        setIsLoading(true);
        const res = await apiRequest(`/employees/${id}`);
        setEmployee(res);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    if (id) loadEmployee();
  }, [id]);

  if (isLoading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-2" />
        <p className="text-sm">Loading employee profile...</p>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="p-6 bg-red-950/60 border border-red-800 rounded-2xl text-red-200">
        <p className="font-semibold">Failed to load employee</p>
        <p className="text-xs text-red-300 mt-1">{error || 'Employee not found'}</p>
        <Link href="/employees" className="mt-4 inline-block text-xs font-medium text-white underline">
          Return to Employee Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href="/employees"
        className="inline-flex items-center space-x-1.5 text-xs text-slate-400 hover:text-white"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Employees</span>
      </Link>

      {/* Profile Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-900/60 border border-indigo-700/50 flex items-center justify-center text-xl font-bold text-indigo-300 shadow-md">
            {employee.firstName[0]}
            {employee.lastName[0]}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold text-white tracking-tight">
                {employee.firstName} {employee.lastName}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-950 text-indigo-300 border border-indigo-800">
                {employee.status}
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-0.5">
              {employee.designation?.name || 'General Staff'} • {employee.department?.name || 'Unassigned'}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2 font-mono">
              <span className="text-indigo-400 font-semibold">{employee.employeeNumber}</span>
              <span className="flex items-center space-x-1">
                <Mail className="w-3.5 h-3.5" />
                <span>{employee.workEmail}</span>
              </span>
              {employee.phone && (
                <span className="flex items-center space-x-1">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{employee.phone}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs text-slate-400 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
          <span>Joined:</span>
          <strong className="text-slate-200">
            {new Date(employee.joiningDate).toLocaleDateString()}
          </strong>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('job')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'job'
              ? 'bg-indigo-950 text-indigo-300 border border-indigo-700/60'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Job & Organisation</span>
        </button>

        <button
          onClick={() => setActiveTab('statutory')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'statutory'
              ? 'bg-indigo-950 text-indigo-300 border border-indigo-700/60'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Statutory & Banking</span>
        </button>

        <button
          onClick={() => setActiveTab('team')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'team'
              ? 'bg-indigo-950 text-indigo-300 border border-indigo-700/60'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Reporting Line ({employee.directReports?.length ?? 0} Direct)</span>
        </button>

        <button
          onClick={() => setActiveTab('timeline')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'timeline'
              ? 'bg-indigo-950 text-indigo-300 border border-indigo-700/60'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Lifecycle Timeline ({employee.timeline?.length ?? 0})</span>
        </button>
      </div>

      {/* Tab 1: Job & Org */}
      {activeTab === 'job' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Employment Parameters
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-500 block">Employment Type</span>
                <span className="text-slate-200 font-medium">{employee.employmentType}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Work Model</span>
                <span className="text-slate-200 font-medium">{employee.workModel}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Branch Office</span>
                <span className="text-slate-200 font-medium">{employee.branch?.name || 'HQ Primary'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Work City</span>
                <span className="text-slate-200 font-medium">{employee.branch?.city || 'Bangalore'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Probation Period</span>
                <span className="text-slate-200 font-medium">{employee.probationDurationDays || 90} Days</span>
              </div>
              <div>
                <span className="text-slate-500 block">Notice Period</span>
                <span className="text-slate-200 font-medium">{employee.noticePeriodDays || 30} Days</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Manager & Hierarchy
            </h3>
            {employee.reportingManager ? (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-indigo-400 font-semibold uppercase">Reports To</span>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {employee.reportingManager.firstName} {employee.reportingManager.lastName}
                  </p>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{employee.reportingManager.employeeNumber}</p>
                </div>
                <Link
                  href={`/employees/${employee.reportingManager.id}`}
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  View Profile
                </Link>
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">This employee reports directly to Platform / Board of Directors.</p>
            )}

            <div className="pt-2">
              <span className="text-slate-500 text-xs block mb-1">Direct Reports</span>
              <p className="text-xs text-slate-300">
                Managing <strong className="text-white">{employee.directReports?.length || 0}</strong> team members
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Statutory & Banking */}
      {activeTab === 'statutory' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Indian Statutory Details
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-500 block">Income Tax PAN</span>
                <span className="font-mono text-sm text-indigo-300 font-semibold">
                  {employee.panNumber || 'Not Provided'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">UAN (Universal Account Number)</span>
                <span className="font-mono text-sm text-indigo-300 font-semibold">
                  {employee.uanNumber || 'Not Provided'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Provident Fund (PF)</span>
                <span className="font-mono text-slate-300">{employee.pfNumber || 'Linked via UAN'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">ESIC Number</span>
                <span className="font-mono text-slate-300">{employee.esiNumber || 'Exempt / Not Applicable'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Tax Regime Selected</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-slate-800 text-slate-200 border border-slate-700">
                  {employee.taxRegime} Tax Regime
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Salary Bank Account
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-500 block">Bank Name</span>
                <span className="text-sm text-white font-medium">{employee.bankName || 'Not Set'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Account Holder Name</span>
                <span className="text-sm text-white font-medium">
                  {employee.accountHolderName || `${employee.firstName} ${employee.lastName}`}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Bank Account Number</span>
                <span className="font-mono text-sm text-emerald-400 font-medium">
                  {employee.accountNumber || '••••••••••••'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">IFSC Code</span>
                <span className="font-mono text-sm text-indigo-300 font-medium">
                  {employee.ifscCode || 'Not Provided'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Team & Reports */}
      {activeTab === 'team' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Direct Reportees</h3>
          {employee.directReports?.length === 0 ? (
            <p className="text-xs text-slate-500 italic">No direct reports currently assigned.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {employee.directReports?.map((report: any) => (
                <Link
                  key={report.id}
                  href={`/employees/${report.id}`}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-600/50 transition flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800 flex items-center justify-center text-xs font-bold">
                      {report.firstName[0]}
                      {report.lastName[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {report.firstName} {report.lastName}
                      </p>
                      <p className="text-xs text-slate-400">{report.designation?.name || 'Staff'}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-500">{report.employeeNumber}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Lifecycle Timeline */}
      {activeTab === 'timeline' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-white mb-6">Historical Career & Status Timeline</h3>
          <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
            {employee.timeline?.map((item: any) => (
              <div key={item.id} className="relative pl-10">
                <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full bg-indigo-500 border-2 border-slate-900 ring-2 ring-indigo-950" />
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold text-white">{item.title}</span>
                    <span className="text-[11px] text-slate-500">
                      {new Date(item.effectiveDate).toLocaleDateString()}
                    </span>
                  </div>
                  {item.remarks && <p className="text-xs text-slate-400 mt-1">{item.remarks}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
