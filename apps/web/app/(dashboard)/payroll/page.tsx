'use client';

import React from 'react';
import { StatCard } from '../../../components/ui/StatCard';
import { StatusBadge } from '../../../components/ui/StatusBadge';
import {
  DollarSign,
  Download,
  CreditCard,
  Percent,
  Receipt,
  FileText,
  Clock,
  CheckCircle2,
  Calendar,
} from 'lucide-react';

const PAYROLL_ITEMS = [
  {
    id: 'PR-001',
    employee: 'Sarah Jenkins',
    employeeId: 'EMP-0001',
    role: 'Staff Systems Architect',
    gross: '$12,500',
    deductions: '$1,875',
    net: '$10,625',
    status: 'APPROVED',
  },
  {
    id: 'PR-002',
    employee: 'Rajesh Kumar',
    employeeId: 'EMP-0002',
    role: 'Senior Backend Engineer',
    gross: '$9,200',
    deductions: '$1,380',
    net: '$7,820',
    status: 'APPROVED',
  },
  {
    id: 'PR-003',
    employee: 'Priya Sharma',
    employeeId: 'EMP-0003',
    role: 'Product Lead',
    gross: '$9,800',
    deductions: '$1,470',
    net: '$8,330',
    status: 'APPROVED',
  },
  {
    id: 'PR-004',
    employee: 'Amit Patel',
    employeeId: 'EMP-0004',
    role: 'HR Executive',
    gross: '$4,500',
    deductions: '$675',
    net: '$3,825',
    status: 'PENDING',
  },
];

export default function PayrollPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681] dark:text-[#9cb4ae]">
            Compensation <span className="mx-1">/</span> <span className="text-[#17333A] dark:text-[#e6f0ed] font-semibold">Payroll Processing</span>
          </p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Payroll Operations & Compensation
          </h1>
          <p className="text-xs text-[#708681] dark:text-[#9cb4ae] mt-0.5">
            Monthly salary execution, Indian statutory compliance (PF/ESI/PT/TDS), and payslips.
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] text-xs font-semibold text-[#17333A] dark:text-[#e6f0ed]">
            <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>November 2026 Cycle</span>
          </div>
          <button className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold shadow-sm shadow-[#2563EB]/20 transition flex items-center space-x-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Run Final Disbursement</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard
          label="Total Payroll"
          value="$248.6K"
          description="Gross monthly commitment"
          comparison="+3.1%"
          isPositive={true}
          progressPercent={94}
          progressColor="bg-[#2563EB]"
          icon={DollarSign}
        />
        <StatCard
          label="Processed Salaries"
          value="94%"
          description="233 of 248 disbursed"
          comparison="+6.2%"
          isPositive={true}
          progressPercent={94}
          progressColor="bg-[#2563EB]"
          icon={CheckCircle2}
        />
        <StatCard
          label="Statutory Deductions"
          value="$32.4K"
          description="PF, ESI, TDS & PT"
          comparison="+1.2%"
          isPositive={true}
          progressPercent={100}
          progressColor="bg-[#438FA6]"
          icon={Percent}
        />
        <StatCard
          label="Reimbursements"
          value="$8.2K"
          description="Approved expense claims"
          comparison="-4.5%"
          isPositive={false}
          progressPercent={70}
          progressColor="bg-[#D9A52C]"
          icon={Receipt}
        />
      </div>

      {/* Salary Register Table */}
      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm space-y-3 p-5">
        <div className="flex items-center justify-between pb-3 border-b border-[#D8E0D8] dark:border-[#233e3b]">
          <div>
            <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">
              November 2026 Salary Register
            </h3>
            <p className="text-[11px] text-[#708681]">Showing verified calculation breakdown per employee.</p>
          </div>
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-lg border border-[#D8E0D8] dark:border-[#233e3b] bg-[#FBFAF6] dark:bg-[#162728] hover:bg-white text-xs font-semibold text-[#17333A] dark:text-[#e6f0ed] flex items-center space-x-1.5 shadow-sm transition"
          >
            <Download className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Download All Payslips</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Employee</th>
                <th className="px-4 py-3">Gross Salary</th>
                <th className="px-4 py-3">Deductions</th>
                <th className="px-4 py-3">Net Payout</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Payslip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {PAYROLL_ITEMS.map((item) => (
                <tr key={item.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{item.employee}</p>
                    <p className="text-[10px] text-[#708681]">{item.role} · <span className="font-mono">{item.employeeId}</span></p>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[#17333A] dark:text-[#e6f0ed] font-bold">{item.gross}</td>
                  <td className="px-4 py-3.5 font-mono text-rose-600">{item.deductions}</td>
                  <td className="px-4 py-3.5 font-mono text-[#2563EB] dark:text-[#60A5FA] font-extrabold">{item.net}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      onClick={() => alert(`Downloading payslip for ${item.employee} (${item.id})`)}
                      className="inline-flex items-center space-x-1 text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
