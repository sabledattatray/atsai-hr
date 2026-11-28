'use client';

import React from 'react';
import { FolderOpen, FileText, Download, Plus, UploadCloud, ShieldCheck } from 'lucide-react';
import { StatCard } from '../../../components/ui/StatCard';

const DOCUMENTS = [
  { id: 'DOC-01', title: 'Nexora Code of Business Conduct 2026', category: 'Policy', size: '2.4 MB', updated: '15 Jan 2026', security: 'Company-Wide' },
  { id: 'DOC-02', title: 'Standard Employee Offer Letter Template', category: 'HR Template', size: '480 KB', updated: '02 Feb 2026', security: 'HR & Execs' },
  { id: 'DOC-03', title: 'IT & Data Security Compliance Guidelines', category: 'Security', size: '1.8 MB', updated: '20 Mar 2026', security: 'Company-Wide' },
  { id: 'DOC-04', title: 'Annual Leave & Benefits Handbook', category: 'Benefits', size: '3.1 MB', updated: '10 Jun 2026', security: 'Company-Wide' },
];

export default function DocumentsPage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">HR Management / Documents</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Enterprise Document Vault
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Central repository for legal contracts, HR policies, employee documentation, and compliance files.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <UploadCloud className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Upload File</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Files" value="48" description="Active policies & forms" progressPercent={80} progressColor="bg-[#2563EB]" />
        <StatCard label="Encrypted Storage" value="1.4 GB" description="AES-256 secure storage" progressPercent={45} progressColor="bg-[#2563EB]" />
        <StatCard label="Compliance Sign-offs" value="98.2%" description="Employees acknowledged" progressPercent={98.2} progressColor="bg-[#60A5FA]" />
      </div>

      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm p-5 space-y-4">
        <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">Corporate Policies & Templates</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Document Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">File Size</th>
                <th className="px-4 py-3">Last Updated</th>
                <th className="px-4 py-3">Access Level</th>
                <th className="px-4 py-3 text-right">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {DOCUMENTS.map((d) => (
                <tr key={d.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#17333A] dark:text-[#e6f0ed] flex items-center space-x-2">
                      <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>{d.title}</span>
                    </p>
                  </td>
                  <td className="px-4 py-3.5 text-[#708681]">{d.category}</td>
                  <td className="px-4 py-3.5 font-mono text-[#708681]">{d.size}</td>
                  <td className="px-4 py-3.5 font-mono text-[#708681]">{d.updated}</td>
                  <td className="px-4 py-3.5">
                    <span className="text-[10px] font-mono bg-[#EFF6FF] text-[#2563EB] px-2 py-0.5 rounded font-semibold">{d.security}</span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button className="text-xs text-[#2563EB] font-bold hover:underline flex items-center space-x-1 justify-end ml-auto">
                      <Download className="w-3 h-3" />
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
