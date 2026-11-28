'use client';

import React from 'react';
import Link from 'next/link';
import { UserCheck, Search, Plus, Filter, Mail, Phone, ExternalLink } from 'lucide-react';
import { StatusBadge } from '../../../../components/ui/StatusBadge';
import { StatCard } from '../../../../components/ui/StatCard';

const CANDIDATES = [
  { id: 'CND-01', name: 'Ananya Verma', role: 'Staff Systems Architect', email: 'ananya.v@gmail.com', experience: '9 Years', stage: 'Screening', rating: '4.8' },
  { id: 'CND-02', name: 'Vikram Joshi', role: 'Senior Backend Engineer', email: 'v.joshi@devmail.com', experience: '6 Years', stage: 'Interview', rating: '4.6' },
  { id: 'CND-03', name: 'Rohan Deshmukh', role: 'Senior Product Manager', email: 'rohan.d@outlook.com', experience: '7 Years', stage: 'Offer Released', rating: '4.9' },
  { id: 'CND-04', name: 'Meera Nambiar', role: 'Lead UX Researcher', email: 'meera.ux@design.org', experience: '8 Years', stage: 'Interview', rating: '4.7' },
];

export default function CandidatesPage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">Recruitment / Candidates</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Talent Pool & Candidates
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Review active candidate profiles, evaluation scorecards, and interview outcomes.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Add Candidate</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Active Candidates" value="142" description="In hiring pipeline" progressPercent={75} progressColor="bg-[#2563EB]" />
        <StatCard label="In Interview" value="28" description="Technical & leadership rounds" progressPercent={60} progressColor="bg-[#D9A52C]" />
        <StatCard label="Offers Out" value="6" description="Awaiting candidate reply" progressPercent={85} progressColor="bg-[#2563EB]" />
        <StatCard label="Offer Accept Rate" value="84%" description="Industry benchmark: 75%" progressPercent={84} progressColor="bg-[#438FA6]" />
      </div>

      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm p-5 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Candidate</th>
                <th className="px-4 py-3">Applied Position</th>
                <th className="px-4 py-3">Experience</th>
                <th className="px-4 py-3">Scorecard</th>
                <th className="px-4 py-3">Hiring Stage</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {CANDIDATES.map((c) => (
                <tr key={c.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{c.name}</p>
                    <p className="text-[10px] text-[#708681]">{c.email}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[#17333A] dark:text-[#e6f0ed]">{c.role}</td>
                  <td className="px-4 py-3.5 font-mono text-[#708681]">{c.experience}</td>
                  <td className="px-4 py-3.5 font-mono font-bold text-[#2563EB] dark:text-[#60A5FA]">{c.rating} / 5.0</td>
                  <td className="px-4 py-3.5"><StatusBadge status="pending" label={c.stage} /></td>
                  <td className="px-4 py-3.5 text-right">
                    <button className="text-xs text-[#2563EB] font-bold hover:underline">View Dossier</button>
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
