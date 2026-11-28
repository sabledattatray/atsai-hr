'use client';

import React from 'react';
import { CalendarClock, Plus, Video, MapPin, CheckCircle2 } from 'lucide-react';
import { StatusBadge } from '../../../../components/ui/StatusBadge';
import { StatCard } from '../../../../components/ui/StatCard';

const INTERVIEWS = [
  { id: 'INT-01', candidate: 'Vikram Joshi', role: 'Senior Backend Engineer', panel: 'Rajesh Kumar (Lead BE)', time: 'Today, 16:30 IST', mode: 'Google Meet', stage: 'System Design Round' },
  { id: 'INT-02', candidate: 'Meera Nambiar', role: 'Lead UX Researcher', panel: 'Priya Sharma (Product Lead)', time: 'Tomorrow, 11:00 IST', mode: 'Google Meet', stage: 'Portfolio Presentation' },
  { id: 'INT-03', candidate: 'Ananya Verma', role: 'Staff Systems Architect', panel: 'Sarah Jenkins (CTO)', time: '01 Dec, 14:00 IST', mode: 'Bangalore HQ (Boardroom A)', stage: 'Executive Culture Round' },
];

export default function InterviewsPage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">Recruitment / Interviews</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Interview Schedules & Evaluations
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Coordinate hiring panels, calendar invites, and candidate evaluation feedback.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Schedule Interview</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Today's Rounds" value="3" description="Scheduled video & onsite interviews" progressPercent={60} progressColor="bg-[#2563EB]" />
        <StatCard label="This Week" value="18" description="Across all active engineering roles" progressPercent={75} progressColor="bg-[#D9A52C]" />
        <StatCard label="Feedback Submitted" value="95%" description="Panel submission SLA compliance" progressPercent={95} progressColor="bg-[#2563EB]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {INTERVIEWS.map((i) => (
          <div key={i.id} className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#D8E0D8] dark:border-[#233e3b]">
              <span className="text-[11px] font-mono text-[#2563EB] dark:text-[#60A5FA] font-bold">{i.stage}</span>
              <StatusBadge status="ACTIVE" label="CONFIRMED" />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">{i.candidate}</h3>
              <p className="text-xs text-[#708681]">{i.role}</p>
            </div>

            <div className="space-y-1.5 text-xs text-[#708681]">
              <div className="flex items-center space-x-2">
                <CalendarClock className="w-3.5 h-3.5 text-[#2563EB]" />
                <span className="font-mono text-[#17333A] dark:text-[#e6f0ed] font-medium">{i.time}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Video className="w-3.5 h-3.5 text-[#438FA6]" />
                <span>{i.mode}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#D8E0D8] dark:border-[#233e3b] flex items-center justify-between">
              <span className="text-[10px] text-[#708681]">Interviewer: {i.panel}</span>
              <button className="text-xs text-[#2563EB] font-bold hover:underline">Join Meeting →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
