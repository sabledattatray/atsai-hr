'use client';

import React, { useState } from 'react';
import { Calendar, Plus, CheckCircle2, Clock, XCircle, Download, Search, AlertCircle } from 'lucide-react';
import { StatusBadge } from '../../../components/ui/StatusBadge';
import { StatCard } from '../../../components/ui/StatCard';

const SAMPLE_LEAVES = [
  { id: 'LV-101', employee: 'Sarah Jenkins', role: 'Staff Systems Architect', type: 'Casual Leave', from: '02 Dec 2026', to: '04 Dec 2026', days: 3, status: 'approved', reason: 'Family commitment' },
  { id: 'LV-102', employee: 'Rajesh Kumar', role: 'Senior Backend Engineer', type: 'Sick Leave', from: '30 Nov 2026', to: '30 Nov 2026', days: 1, status: 'pending', reason: 'Medical consultation' },
  { id: 'LV-103', employee: 'Priya Sharma', role: 'Product Lead', type: 'Earned Leave', from: '08 Dec 2026', to: '12 Dec 2026', days: 5, status: 'pending', reason: 'Annual vacation' },
  { id: 'LV-104', employee: 'Amit Patel', role: 'HR Executive', type: 'Work From Home', from: '28 Nov 2026', to: '29 Nov 2026', days: 2, status: 'approved', reason: 'Home broadband setup' },
];

export default function LeavePage() {
  const [leaves, setLeaves] = useState(SAMPLE_LEAVES);
  const [search, setSearch] = useState('');

  const handleAction = (id: string, action: 'approved' | 'rejected') => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status: action } : l));
  };

  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">HR Management / Leave</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Leave & Time-Off Management
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Track employee leave balances, holiday calendars, and pending manager approvals.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Apply Leave</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Pending Requests" value="2" description="Awaiting manager sign-off" progressPercent={50} progressColor="bg-[#D9A52C]" />
        <StatCard label="Approved Today" value="12" description="Employees on planned leave" progressPercent={85} progressColor="bg-[#2563EB]" />
        <StatCard label="Leave Allowance" value="24" description="Average annual quota days" progressPercent={70} progressColor="bg-[#2563EB]" />
        <StatCard label="Upcoming Holidays" value="2" description="In next 30 days" progressPercent={30} progressColor="bg-[#438FA6]" />
      </div>

      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#D8E0D8] dark:border-[#233e3b]">
          <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">Recent Leave Applications</h3>
          <div className="relative w-64">
            <Search className="w-3.5 h-3.5 text-[#708681] absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter applications..."
              className="w-full bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#17333A] dark:text-[#e6f0ed] focus:outline-none focus:border-[#2563EB]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Employee</th>
                <th className="px-4 py-3">Leave Type</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Reason</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {leaves.map((l) => (
                <tr key={l.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{l.employee}</p>
                    <p className="text-[10px] text-[#708681]">{l.role}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[#17333A] dark:text-[#e6f0ed] font-medium">{l.type}</td>
                  <td className="px-4 py-3.5 font-mono text-[#708681]">{l.from} - {l.to} ({l.days}d)</td>
                  <td className="px-4 py-3.5 text-[#708681]">{l.reason}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={l.status} /></td>
                  <td className="px-4 py-3.5 text-right space-x-1.5">
                    {l.status === 'pending' ? (
                      <>
                        <button onClick={() => handleAction(l.id, 'approved')} className="px-2 py-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded text-[11px] font-semibold transition">Approve</button>
                        <button onClick={() => handleAction(l.id, 'rejected')} className="px-2 py-1 bg-rose-100 text-rose-700 rounded text-[11px] font-semibold transition">Reject</button>
                      </>
                    ) : (
                      <span className="text-[11px] font-mono text-[#708681]">Processed</span>
                    )}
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
