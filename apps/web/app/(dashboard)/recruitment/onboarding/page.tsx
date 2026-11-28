'use client';

import React from 'react';
import { UserPlus, CheckCircle2, Clock, FileText, Laptop, ShieldCheck } from 'lucide-react';
import { StatusBadge } from '../../../../components/ui/StatusBadge';
import { StatCard } from '../../../../components/ui/StatCard';

const ONBOARDING_LIST = [
  { id: 'ONB-01', employee: 'Elena Rostova', role: 'Lead UX Researcher', joinDate: '01 Dec 2026', progress: 85, tasks: '12 of 14 done', buddy: 'Sarah Jenkins', status: 'IN_PROGRESS' },
  { id: 'ONB-02', employee: 'Devon Vance', role: 'DevOps Specialist', joinDate: '05 Dec 2026', progress: 40, tasks: '6 of 14 done', buddy: 'Rajesh Kumar', status: 'PENDING_DOCS' },
  { id: 'ONB-03', employee: 'Sunita Rao', role: 'QA Automation Lead', joinDate: '15 Dec 2026', progress: 15, tasks: '2 of 14 done', buddy: 'Priya Sharma', status: 'PRE_BOARDING' },
];

export default function OnboardingPage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">Recruitment / Onboarding</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Employee Onboarding Workflows
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Automate document signing, laptop provisioning, background checks, and orientation buddies.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Active Onboardings" value="3" description="New hires joining this month" progressPercent={70} progressColor="bg-[#197D74]" />
        <StatCard label="Avg. Onboarding Time" value="4 Days" description="Zero-day productive readiness" progressPercent={90} progressColor="bg-[#19836F]" />
        <StatCard label="Asset Allocation" value="100%" description="MacBook & credentials provisioned" progressPercent={100} progressColor="bg-[#C7E86B]" />
      </div>

      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm p-5 space-y-4">
        <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">New Hire Onboarding Tracker</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">New Hire</th>
                <th className="px-4 py-3">Joining Date</th>
                <th className="px-4 py-3">Checklist Progress</th>
                <th className="px-4 py-3">Assigned Buddy</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {ONBOARDING_LIST.map((o) => (
                <tr key={o.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{o.employee}</p>
                    <p className="text-[10px] text-[#708681]">{o.role}</p>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[#708681]">{o.joinDate}</td>
                  <td className="px-4 py-3.5">
                    <div className="w-36 space-y-1">
                      <div className="flex justify-between text-[10px] font-mono">
                        <span className="text-[#17333A] dark:text-[#e6f0ed] font-bold">{o.tasks}</span>
                        <span>{o.progress}%</span>
                      </div>
                      <div className="w-full bg-[#E5F1ED] dark:bg-[#1f3a38] h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#197D74] h-full rounded-full" style={{ width: `${o.progress}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-[#17333A] dark:text-[#e6f0ed] font-medium">{o.buddy}</td>
                  <td className="px-4 py-3.5"><StatusBadge status="pending" label={o.status} /></td>
                  <td className="px-4 py-3.5 text-right">
                    <button className="text-xs text-[#197D74] font-bold hover:underline">View Checklist</button>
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
