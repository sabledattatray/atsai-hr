'use client';

import React from 'react';
import { GitMerge, Plus, CheckCircle2, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { StatusBadge } from '../../../../components/ui/StatusBadge';
import { StatCard } from '../../../../components/ui/StatCard';

const WORKFLOWS = [
  { id: 'WF-01', name: 'Leave Application Approval Matrix', trigger: 'Employee submits leave > 2 days', stages: ['Direct Reporting Manager', 'Department Head', 'HR Records Sync'], status: 'ACTIVE' },
  { id: 'WF-02', name: 'Expense Reimbursement Chain (> $200)', trigger: 'Claim amount exceeds $200 threshold', stages: ['Manager Sign-off', 'Finance Auditor Review', 'Bank ACH Payout'], status: 'ACTIVE' },
  { id: 'WF-03', name: 'Job Requisition & Offer Approval', trigger: 'New position opened by recruiter', stages: ['Department Head', 'Finance CFO Budget Check', 'HR Offer Release'], status: 'ACTIVE' },
];

export default function WorkflowPage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">Settings / Workflow</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Workflow Automation Engines
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Define automated conditional approval ladders, email notifications, and auto-delegation triggers.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#197D74] hover:bg-[#14665F] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>New Workflow Rule</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Active Workflows" value="12" description="Configured automated rules" progressPercent={85} progressColor="bg-[#197D74]" />
        <StatCard label="Auto-Resolved This Month" value="482" description="SLA-based automated approvals" progressPercent={95} progressColor="bg-[#19836F]" />
        <StatCard label="Average Turnaround" value="1.4 Hrs" description="Down from 18 hrs manual review" progressPercent={92} progressColor="bg-[#C7E86B]" />
      </div>

      <div className="space-y-4">
        {WORKFLOWS.map((wf) => (
          <div key={wf.id} className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">{wf.name}</h3>
                <p className="text-xs font-mono text-[#708681] mt-0.5">{wf.trigger}</p>
              </div>
              <StatusBadge status="ACTIVE" />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#D8E0D8] dark:border-[#233e3b]">
              {wf.stages.map((stage, idx) => (
                <React.Fragment key={stage}>
                  <div className="px-3 py-1.5 rounded-lg bg-[#F3F2EA] dark:bg-[#1a2f30] text-xs font-semibold text-[#17333A] dark:text-[#e6f0ed]">
                    {idx + 1}. {stage}
                  </div>
                  {idx < wf.stages.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-[#708681]" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
