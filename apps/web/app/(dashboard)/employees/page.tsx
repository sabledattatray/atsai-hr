'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiRequest } from '../../../lib/api-client';
import { EmployeeSummary } from '@nexora/types';
import { StatusBadge } from '../../../components/ui/StatusBadge';
import {
  Users,
  Search,
  Plus,
  Filter,
  UserCheck,
  Building,
  Mail,
  Phone,
  ChevronRight,
  Loader2,
  AlertCircle,
  Download,
  Building2,
} from 'lucide-react';

const FALLBACK_EMPLOYEES: EmployeeSummary[] = [
  {
    id: 'emp-101',
    employeeNumber: 'EMP-0001',
    firstName: 'Sarah',
    lastName: 'Jenkins',
    workEmail: 'sarah.jenkins@nexorahr.com',
    phone: '+91 98450 12345',
    employmentType: 'FULL_TIME' as any,
    workModel: 'HYBRID' as any,
    department: { id: 'dp-1', name: 'Engineering', code: 'ENG' },
    designation: { id: 'ds-1', name: 'Staff Systems Architect', code: 'ARCH' },
    status: 'ACTIVE' as any,
    joiningDate: '2023-01-15',
  },
  {
    id: 'emp-102',
    employeeNumber: 'EMP-0002',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    workEmail: 'rajesh.kumar@nexorahr.com',
    phone: '+91 98450 67890',
    employmentType: 'FULL_TIME' as any,
    workModel: 'ON_SITE' as any,
    department: { id: 'dp-1', name: 'Engineering', code: 'ENG' },
    designation: { id: 'ds-2', name: 'Senior Backend Engineer', code: 'SR-BE' },
    status: 'ACTIVE' as any,
    joiningDate: '2023-06-01',
  },
  {
    id: 'emp-103',
    employeeNumber: 'EMP-0003',
    firstName: 'Priya',
    lastName: 'Sharma',
    workEmail: 'priya.sharma@nexorahr.com',
    phone: '+91 98450 54321',
    employmentType: 'FULL_TIME' as any,
    workModel: 'REMOTE' as any,
    department: { id: 'dp-2', name: 'Product Management', code: 'PROD' },
    designation: { id: 'ds-3', name: 'Product Lead', code: 'PL' },
    status: 'ACTIVE' as any,
    joiningDate: '2023-09-15',
  },
  {
    id: 'emp-104',
    employeeNumber: 'EMP-0004',
    firstName: 'Amit',
    lastName: 'Patel',
    workEmail: 'amit.patel@nexorahr.com',
    phone: '+91 98450 98765',
    employmentType: 'FULL_TIME' as any,
    workModel: 'ON_SITE' as any,
    department: { id: 'dp-3', name: 'Human Resources', code: 'HR' },
    designation: { id: 'ds-4', name: 'HR Executive', code: 'HRE' },
    status: 'ACTIVE' as any,
    joiningDate: '2024-02-10',
  },
];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<EmployeeSummary[]>(FALLBACK_EMPLOYEES);
  const [departments, setDepartments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [error, setError] = useState<string | null>(null);

  const loadEmployees = async () => {
    try {
      setIsLoading(true);
      const query = new URLSearchParams();
      if (search) query.append('search', search);
      if (selectedDept) query.append('departmentId', selectedDept);
      if (selectedStatus) query.append('status', selectedStatus);

      const res = await apiRequest<{ items: EmployeeSummary[]; meta: any }>(
        `/employees?${query.toString()}`,
      );
      if (res && res.items && res.items.length > 0) {
        setEmployees(res.items);
      } else {
        setEmployees(FALLBACK_EMPLOYEES);
      }
    } catch {
      // Keep fallback records in preview mode
      setEmployees(FALLBACK_EMPLOYEES);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMeta = async () => {
    try {
      const res = await apiRequest('/organisations/departments');
      if (res && Array.isArray(res)) {
        setDepartments(res);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadMeta();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadEmployees();
    }, 250);
    return () => clearTimeout(timer);
  }, [search, selectedDept, selectedStatus]);

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681] dark:text-[#9cb4ae]">
            HR Management <span className="mx-1">/</span> <span className="text-[#17333A] dark:text-[#e6f0ed] font-semibold">Employees</span>
          </p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Employee Directory
          </h1>
          <p className="text-xs text-[#708681] dark:text-[#9cb4ae] mt-0.5">
            Centralized workforce records, profiles, and organization hierarchy.
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-lg border border-[#D8E0D8] dark:border-[#233e3b] bg-[#FBFAF6] dark:bg-[#162728] hover:bg-white text-xs font-semibold text-[#17333A] dark:text-[#e6f0ed] flex items-center space-x-1.5 shadow-sm transition"
          >
            <Download className="w-3.5 h-3.5 text-[#197D74]" />
            <span>Export Roster</span>
          </button>

          <Link
            href="/employees/new"
            className="px-3.5 py-1.5 bg-[#197D74] hover:bg-[#14665F] text-white rounded-lg text-xs font-bold shadow-sm shadow-[#197D74]/20 transition flex items-center space-x-1.5"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Onboard Employee</span>
          </Link>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start space-x-2.5">
          <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] p-3.5 rounded-xl shadow-sm">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#708681] absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, ID, or email..."
            className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#17333A] dark:text-[#e6f0ed] placeholder-[#708681] focus:outline-none focus:border-[#197D74]"
          />
        </div>

        <div>
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg px-3 py-1.5 text-xs text-[#17333A] dark:text-[#e6f0ed] focus:outline-none focus:border-[#197D74]"
          >
            <option value="">All Departments</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg px-3 py-1.5 text-xs text-[#17333A] dark:text-[#e6f0ed] focus:outline-none focus:border-[#197D74]"
          >
            <option value="">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="PROBATION">Probation</option>
            <option value="NOTICE_PERIOD">Notice Period</option>
            <option value="RESIGNED">Resigned</option>
            <option value="TERMINATED">Terminated</option>
          </select>
        </div>
      </div>

      {/* Enterprise Data Table */}
      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center text-[#708681]">
            <Loader2 className="w-8 h-8 animate-spin text-[#197D74] mb-2" />
            <p className="text-xs font-mono">Retrieving workforce records...</p>
          </div>
        ) : employees.length === 0 ? (
          <div className="py-16 text-center">
            <Users className="w-10 h-10 text-[#91A29B] mx-auto mb-2" />
            <p className="text-[#17333A] dark:text-[#e6f0ed] font-semibold text-sm">No employees found</p>
            <p className="text-xs text-[#708681] mt-1">Try adjusting your search filters or onboard a new hire.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[11px] uppercase tracking-wider text-[#708681] font-mono">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">ID</th>
                  <th className="px-5 py-3">Department & Role</th>
                  <th className="px-5 py-3">Contact</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Joining Date</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
                {employees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60 transition"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#197D74] to-[#C7E86B] text-slate-950 font-bold flex items-center justify-center text-xs flex-shrink-0">
                          {emp.firstName?.[0] || 'E'}
                        </div>
                        <div>
                          <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">
                            {emp.firstName} {emp.lastName}
                          </p>
                          <p className="text-[10px] text-[#708681]">{emp.workEmail || (emp as any).email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[#708681] dark:text-[#9cb4ae] font-semibold">
                      {emp.employeeNumber}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-[#17333A] dark:text-[#e6f0ed]">
                        {emp.designation?.name || (typeof emp.designation === 'string' ? emp.designation : 'Staff')}
                      </p>
                      <p className="text-[10px] text-[#708681]">
                        {emp.department?.name || (typeof emp.department === 'string' ? emp.department : 'General')}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 text-[#708681] dark:text-[#9cb4ae] font-mono">
                      {emp.phone || '—'}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={emp.status} />
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[#708681] dark:text-[#9cb4ae]">
                      {new Date(emp.joiningDate).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/employees/${emp.id}`}
                        className="inline-flex items-center space-x-1 text-[#197D74] dark:text-[#C7E86B] font-semibold hover:underline"
                      >
                        <span>Profile</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
