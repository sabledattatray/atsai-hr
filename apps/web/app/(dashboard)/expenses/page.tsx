'use client';

import React, { useState } from 'react';
import { Receipt, Plus, DollarSign, Download, CheckCircle2, Clock, Search } from 'lucide-react';
import { StatCard } from '../../../components/ui/StatCard';
import { StatusBadge } from '../../../components/ui/StatusBadge';

const EXPENSES = [
  { id: 'EXP-401', employee: 'Rajesh Kumar', category: 'Travel & Cab', amount: '$145.00', date: '26 Nov 2026', merchant: 'Uber Business', status: 'approved' },
  { id: 'EXP-402', employee: 'Priya Sharma', category: 'Client Lunch', amount: '$88.50', date: '27 Nov 2026', merchant: 'The Bistro', status: 'pending' },
  { id: 'EXP-403', employee: 'Sarah Jenkins', category: 'Cloud Infrastructure', amount: '$420.00', date: '25 Nov 2026', merchant: 'AWS EMEA', status: 'approved' },
  { id: 'EXP-404', employee: 'Amit Patel', category: 'Office Supplies', amount: '$64.20', date: '28 Nov 2026', merchant: 'Staples', status: 'pending' },
];

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState(EXPENSES);

  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">HR Management / Expenses</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Expense Claims & Reimbursements
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Review submitted employee expense receipts, corporate claims, and direct disbursements.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Submit Claim</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Total Reimbursed" value="$8.2K" description="Current calendar month" progressPercent={85} progressColor="bg-[#2563EB]" />
        <StatCard label="Pending Approval" value="$152.70" description="2 claims awaiting review" progressPercent={35} progressColor="bg-[#D9A52C]" />
        <StatCard label="Average Claim" value="$179.40" description="Per approved submission" progressPercent={65} progressColor="bg-[#2563EB]" />
        <StatCard label="Tax Compliant" value="100%" description="All receipts attached" progressPercent={100} progressColor="bg-[#438FA6]" />
      </div>

      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#D8E0D8] dark:border-[#233e3b]">
          <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">Recent Expense Claims</h3>
          <button className="px-3 py-1.5 rounded-lg border border-[#D8E0D8] text-xs font-semibold flex items-center space-x-1.5 text-[#2563EB]">
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Claim ID & Employee</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Merchant</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {expenses.map((e) => (
                <tr key={e.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{e.employee}</p>
                    <p className="text-[10px] font-mono text-[#708681]">{e.id}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[#17333A] dark:text-[#e6f0ed]">{e.category}</td>
                  <td className="px-4 py-3.5 text-[#708681]">{e.merchant}</td>
                  <td className="px-4 py-3.5 font-mono text-[#708681]">{e.date}</td>
                  <td className="px-4 py-3.5 font-mono font-bold text-[#17333A] dark:text-[#e6f0ed]">{e.amount}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={e.status} /></td>
                  <td className="px-4 py-3.5 text-right">
                    <button className="text-xs text-[#2563EB] font-bold hover:underline">View Receipt</button>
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
