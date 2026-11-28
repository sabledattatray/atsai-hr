'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { StatusBadge } from '../../../components/ui/StatusBadge';
import {
  Briefcase,
  UserPlus,
  Users,
  Search,
  Plus,
  Filter,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  ChevronRight,
  Mail,
  MapPin,
} from 'lucide-react';

const SAMPLE_JOBS = [
  {
    id: 'JOB-101',
    title: 'Staff Systems Architect',
    department: 'Engineering',
    location: 'Bangalore HQ (Hybrid)',
    type: 'Full-time',
    openings: 2,
    applicants: 34,
    status: 'ACTIVE',
  },
  {
    id: 'JOB-102',
    title: 'Senior Backend Engineer (Node/Nest)',
    department: 'Engineering',
    location: 'Bangalore / Remote',
    type: 'Full-time',
    openings: 3,
    applicants: 62,
    status: 'ACTIVE',
  },
  {
    id: 'JOB-103',
    title: 'Senior Product Manager',
    department: 'Product',
    location: 'Mumbai Hub',
    type: 'Full-time',
    openings: 1,
    applicants: 28,
    status: 'ACTIVE',
  },
  {
    id: 'JOB-104',
    title: 'Lead UX Researcher',
    department: 'Design',
    location: 'Bangalore HQ',
    type: 'Full-time',
    openings: 1,
    applicants: 18,
    status: 'ACTIVE',
  },
];

const CANDIDATE_STAGES = [
  {
    stage: 'Applied (142)',
    candidates: [
      { name: 'Ananya Verma', role: 'Staff Systems Architect', exp: '9 yrs', applied: '2 days ago' },
      { name: 'Vikram Joshi', role: 'Senior Backend Engineer', exp: '6 yrs', applied: 'Today' },
    ],
  },
  {
    stage: 'Screening (56)',
    candidates: [
      { name: 'Rohan Deshmukh', role: 'Senior Product Manager', exp: '7 yrs', applied: '3 days ago' },
    ],
  },
  {
    stage: 'Interview (28)',
    candidates: [
      { name: 'Meera Nambiar', role: 'Lead UX Researcher', exp: '8 yrs', applied: '1 week ago' },
    ],
  },
  {
    stage: 'Offer Released (6)',
    candidates: [
      { name: 'Siddharth Rao', role: 'Staff Systems Architect', exp: '10 yrs', applied: '2 weeks ago' },
    ],
  },
  {
    stage: 'Hired (14)',
    candidates: [
      { name: 'Elena Rostova', role: 'Lead UX Researcher', exp: '7 yrs', applied: 'Completed' },
    ],
  },
];

export default function RecruitmentPage() {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'jobs'>('pipeline');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681] dark:text-[#9cb4ae]">
            Talent Acquisition <span className="mx-1">/</span> <span className="text-[#17333A] dark:text-[#e6f0ed] font-semibold">ATS Hub</span>
          </p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Recruitment & ATS Board
          </h1>
          <p className="text-xs text-[#708681] dark:text-[#9cb4ae] mt-0.5">
            Manage open job requisitions, candidate evaluation pipeline, and hiring velocity.
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <button className="px-3.5 py-1.5 bg-[#197D74] hover:bg-[#14665F] text-white rounded-lg text-xs font-bold shadow-sm shadow-[#197D74]/20 transition flex items-center space-x-1.5">
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Create Requisition</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-[#D8E0D8] dark:border-[#233e3b] pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`px-3 py-1.5 rounded-lg transition ${
            activeTab === 'pipeline'
              ? 'bg-[#197D74] text-white'
              : 'text-[#708681] hover:text-[#17333A] dark:hover:text-white'
          }`}
        >
          Candidate Pipeline Board
        </button>
        <button
          onClick={() => setActiveTab('jobs')}
          className={`px-3 py-1.5 rounded-lg transition ${
            activeTab === 'jobs'
              ? 'bg-[#197D74] text-white'
              : 'text-[#708681] hover:text-[#17333A] dark:hover:text-white'
          }`}
        >
          Active Job Openings ({SAMPLE_JOBS.length})
        </button>
      </div>

      {activeTab === 'pipeline' ? (
        /* ATS Stage Columns */
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
          {CANDIDATE_STAGES.map((col) => (
            <div
              key={col.stage}
              className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl p-3.5 space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#D8E0D8] dark:border-[#233e3b]">
                <h4 className="text-xs font-bold text-[#17333A] dark:text-[#e6f0ed] font-mono">
                  {col.stage}
                </h4>
              </div>

              <div className="space-y-2.5">
                {col.candidates.map((cand) => (
                  <div
                    key={cand.name}
                    className="p-3 rounded-lg bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] space-y-1 hover:border-[#197D74] transition cursor-pointer"
                  >
                    <p className="text-xs font-bold text-[#17333A] dark:text-[#e6f0ed]">{cand.name}</p>
                    <p className="text-[11px] text-[#708681]">{cand.role}</p>
                    <div className="flex items-center justify-between pt-1 text-[10px] text-[#91A29B] font-mono">
                      <span>Exp: {cand.exp}</span>
                      <span>{cand.applied}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Jobs Table */
        <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3">Requisition Title</th>
                <th className="px-5 py-3">Department</th>
                <th className="px-5 py-3">Location & Type</th>
                <th className="px-5 py-3">Applicants</th>
                <th className="px-5 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {SAMPLE_JOBS.map((job) => (
                <tr key={job.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-5 py-3.5 font-bold text-[#17333A] dark:text-[#e6f0ed]">
                    {job.title}
                    <span className="block text-[10px] text-[#708681] font-mono font-normal">{job.id}</span>
                  </td>
                  <td className="px-5 py-3.5 text-[#708681] dark:text-[#9cb4ae]">{job.department}</td>
                  <td className="px-5 py-3.5 text-[#708681] dark:text-[#9cb4ae] font-mono">{job.location}</td>
                  <td className="px-5 py-3.5 font-mono text-[#197D74] dark:text-[#C7E86B] font-bold">
                    {job.applicants} candidates
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <StatusBadge status="ACTIVE" label="OPEN" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
