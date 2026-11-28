'use client';

import React from 'react';
import { Clock, Plus, Users, Calendar, CheckCircle2 } from 'lucide-react';
import { StatCard } from '../../../components/ui/StatCard';
import { StatusBadge } from '../../../components/ui/StatusBadge';

const SHIFTS = [
  { id: 'SH-01', name: 'Morning Operations Shift', timing: '06:00 - 14:00', totalAssigned: 119, activeNow: 110, coverage: '92.4%', lead: 'Rajesh Kumar' },
  { id: 'SH-02', name: 'General HQ Business Shift', timing: '09:00 - 18:00', totalAssigned: 104, activeNow: 98, coverage: '96.2%', lead: 'Sarah Jenkins' },
  { id: 'SH-03', name: 'Evening Dispatch Shift', timing: '14:00 - 22:00', totalAssigned: 25, activeNow: 23, coverage: '92.0%', lead: 'Amit Patel' },
];

export default function ShiftsPage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">HR Management / Shifts</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Shift Rostering & Operations
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Manage 24/7 rotational rosters, shift swaps, and on-duty workforce coverage.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Create Shift</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total On-Duty" value="231" description="Currently active on shifts" progressPercent={93} progressColor="bg-[#2563EB]" />
        <StatCard label="Shift Coverage" value="94.2%" description="Average daily fulfillment" progressPercent={94.2} progressColor="bg-[#2563EB]" />
        <StatCard label="Swap Requests" value="3" description="Pending peer handovers" progressPercent={40} progressColor="bg-[#D9A52C]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SHIFTS.map((s) => (
          <div key={s.id} className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#D8E0D8] dark:border-[#233e3b]">
              <div>
                <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">{s.name}</h3>
                <p className="text-xs font-mono text-[#2563EB] dark:text-[#60A5FA] mt-0.5">{s.timing}</p>
              </div>
              <StatusBadge status="ACTIVE" label="LIVE" />
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-[#708681]">
                <span>Total Assigned Staff:</span>
                <span className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{s.totalAssigned}</span>
              </div>
              <div className="flex justify-between text-[#708681]">
                <span>Currently Active:</span>
                <span className="font-bold text-[#2563EB]">{s.activeNow}</span>
              </div>
              <div className="flex justify-between text-[#708681]">
                <span>Shift Supervisor:</span>
                <span className="font-semibold text-[#17333A] dark:text-[#e6f0ed]">{s.lead}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#D8E0D8] dark:border-[#233e3b] flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#708681]">Coverage: {s.coverage}</span>
              <button className="text-xs text-[#2563EB] font-bold hover:underline">View Roster →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
