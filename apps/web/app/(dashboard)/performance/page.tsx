'use client';

import React from 'react';
import { Award, Target, Sparkles, TrendingUp, CheckCircle2, ChevronRight, User } from 'lucide-react';
import { StatCard } from '../../../components/ui/StatCard';
import { StatusBadge } from '../../../components/ui/StatusBadge';

const REVIEWS = [
  { id: 'REV-01', employee: 'Sarah Jenkins', role: 'Staff Systems Architect', cycle: 'H2 2026 Annual', rating: '4.9 / 5.0', kpiScore: '98%', status: 'approved' },
  { id: 'REV-02', employee: 'Rajesh Kumar', role: 'Senior Backend Engineer', cycle: 'H2 2026 Annual', rating: '4.7 / 5.0', kpiScore: '94%', status: 'approved' },
  { id: 'REV-03', employee: 'Priya Sharma', role: 'Product Lead', cycle: 'H2 2026 Annual', rating: '4.8 / 5.0', kpiScore: '96%', status: 'approved' },
  { id: 'REV-04', employee: 'Amit Patel', role: 'HR Executive', cycle: 'H2 2026 Annual', rating: '4.5 / 5.0', kpiScore: '90%', status: 'pending' },
];

export default function PerformancePage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">HR Management / Performance</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Performance Reviews & OKRs
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Quarterly appraisals, organizational OKR alignment, and continuous 360° feedback loops.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Launch Appraisal Cycle</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Appraisal Completion" value="92.4%" description="229 of 248 submitted" progressPercent={92.4} progressColor="bg-[#2563EB]" />
        <StatCard label="Average Org Rating" value="4.7" description="Scale of 1.0 to 5.0" progressPercent={94} progressColor="bg-[#2563EB]" />
        <StatCard label="OKRs On Track" value="88%" description="Quarterly targets met" progressPercent={88} progressColor="bg-[#438FA6]" />
        <StatCard label="High Performers" value="42" description="Rated Exceeds Expectations" progressPercent={70} progressColor="bg-[#D9A52C]" />
      </div>

      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm p-5 space-y-4">
        <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">Recent Appraisal Assessments</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Employee</th>
                <th className="px-4 py-3">Evaluation Cycle</th>
                <th className="px-4 py-3">Manager Rating</th>
                <th className="px-4 py-3">OKR Score</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {REVIEWS.map((r) => (
                <tr key={r.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{r.employee}</p>
                    <p className="text-[10px] text-[#708681]">{r.role}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[#17333A] dark:text-[#e6f0ed]">{r.cycle}</td>
                  <td className="px-4 py-3.5 font-bold text-[#2563EB] dark:text-[#60A5FA] font-mono">{r.rating}</td>
                  <td className="px-4 py-3.5 font-mono text-[#708681]">{r.kpiScore}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={r.status} /></td>
                  <td className="px-4 py-3.5 text-right">
                    <button className="text-xs text-[#2563EB] font-bold hover:underline">View Assessment →</button>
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
