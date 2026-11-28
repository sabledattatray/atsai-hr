'use client';

import React from 'react';
import { LineChart, FileText, Download, Users, DollarSign, Package } from 'lucide-react';
import { StatCard } from '../../../components/ui/StatCard';

const REPORT_TEMPLATES = [
  { id: 'RPT-01', title: 'Monthly Executive Workforce Headcount & Attrition', category: 'HR Reports', freq: 'Monthly', format: 'PDF & XLSX' },
  { id: 'RPT-02', title: 'Field SLA Compliance & Technician Dispatch Telemetry', category: 'Service Reports', freq: 'Weekly', format: 'PDF & CSV' },
  { id: 'RPT-03', title: 'Statutory Payroll Deductions & Indian Tax Compliance (PF/ESI)', category: 'Payroll Reports', freq: 'Monthly', format: 'XLSX' },
  { id: 'RPT-04', title: 'Warehouse Stock Reorder Triggers & Hardware Inventory', category: 'Inventory Reports', freq: 'Daily', format: 'CSV' },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">Analytics / Reports</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Enterprise Analytics & Standard Reports
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Automated scheduled export batches for statutory filings, executive board decks, and operational audits.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="HR Reports" value="14" description="Headcount, diversity & leave" progressPercent={85} progressColor="bg-[#197D74]" />
        <StatCard label="Service Reports" value="8" description="Dispatch SLAs & ticket times" progressPercent={94.8} progressColor="bg-[#19836F]" />
        <StatCard label="Payroll Reports" value="12" description="Tax slips & bank disbursement" progressPercent={94} progressColor="bg-[#C7E86B]" />
        <StatCard label="Inventory Reports" value="6" description="Trunk stock & audit logs" progressPercent={70} progressColor="bg-[#438FA6]" />
      </div>

      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm p-5 space-y-4">
        <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">Pre-Configured Export Catalog</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Report Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Frequency</th>
                <th className="px-4 py-3">Export File Format</th>
                <th className="px-4 py-3 text-right">Generate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {REPORT_TEMPLATES.map((r) => (
                <tr key={r.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{r.title}</p>
                    <p className="text-[10px] font-mono text-[#708681]">{r.id}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[#197D74] font-medium">{r.category}</td>
                  <td className="px-4 py-3.5 text-[#708681]">{r.freq}</td>
                  <td className="px-4 py-3.5 font-mono text-[#708681]">{r.format}</td>
                  <td className="px-4 py-3.5 text-right">
                    <button className="px-3 py-1 bg-[#197D74] hover:bg-[#14665F] text-white rounded text-[11px] font-semibold transition flex items-center space-x-1 ml-auto">
                      <Download className="w-3 h-3" />
                      <span>Export</span>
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
