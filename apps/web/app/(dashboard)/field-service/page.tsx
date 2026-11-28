'use client';

import React from 'react';
import { Activity, MapPin, Users, CheckCircle2, Clock, Wrench, ShieldCheck, Download } from 'lucide-react';
import { StatCard } from '../../../components/ui/StatCard';
import { StatusBadge } from '../../../components/ui/StatusBadge';

const FIELD_JOBS = [
  { id: 'JOB-842', client: 'Metro Telecom Hub', location: 'Indiranagar Zone 4', tech: 'Vikram Singh', status: 'IN_TRANSIT', eta: '18 mins', priority: 'High' },
  { id: 'JOB-843', client: 'Apex Data Centers', location: 'Whitefield Tech Park', tech: 'Karan Mehra', status: 'ON_SITE', eta: 'Working (1h 15m)', priority: 'Critical' },
  { id: 'JOB-844', client: 'Zeta Financial HQ', location: 'MG Road Central', tech: 'Anil Kumar', status: 'COMPLETED', eta: 'Closed 09:15', priority: 'Normal' },
  { id: 'JOB-845', client: 'Novis Health Labs', location: 'Koramangala 5th Block', tech: 'Deepak Rao', status: 'DISPATCHED', eta: '25 mins', priority: 'High' },
];

export default function FieldServicePage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">Operations / Field Service</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Field Service Management & Dispatch
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Live telemetry, technician route dispatching, SLA tracking, and ticket resolution.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <Activity className="w-3.5 h-3.5" />
          <span>Dispatch Order</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Active Jobs" value="128" description="38 working · 64 moving" progressPercent={65} progressColor="bg-[#2563EB]" />
        <StatCard label="Field Technicians" value="86 / 112" description="76.8% fleet utilization" progressPercent={76.8} progressColor="bg-[#D9A52C]" />
        <StatCard label="SLA Compliance" value="94.8%" description="7 jobs at risk" progressPercent={94.8} progressColor="bg-[#2563EB]" />
        <StatCard label="Active Zones" value="85" description="Covering metro operational hubs" progressPercent={90} progressColor="bg-[#438FA6]" />
      </div>

      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm p-5 space-y-4">
        <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">Live Dispatch Orders</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Job ID & Client</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Assigned Field Tech</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">ETA / Progress</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {FIELD_JOBS.map((j) => (
                <tr key={j.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{j.client}</p>
                    <p className="text-[10px] font-mono text-[#708681]">{j.id}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[#708681] flex items-center space-x-1.5 pt-4">
                    <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{j.location}</span>
                  </td>
                  <td className="px-4 py-3.5 font-medium text-[#17333A] dark:text-[#e6f0ed]">{j.tech}</td>
                  <td className="px-4 py-3.5"><StatusBadge status="ACTIVE" label={j.status} /></td>
                  <td className="px-4 py-3.5 font-mono text-[#708681]">{j.eta}</td>
                  <td className="px-4 py-3.5 text-right">
                    <button className="text-xs text-[#2563EB] font-bold hover:underline">Track GPS →</button>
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
