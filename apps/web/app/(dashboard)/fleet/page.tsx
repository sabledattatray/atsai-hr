'use client';

import React from 'react';
import { Truck, ClipboardCheck, Wrench, Droplet, Plus, MapPin } from 'lucide-react';
import { StatCard } from '../../../components/ui/StatCard';
import { StatusBadge } from '../../../components/ui/StatusBadge';

const VEHICLES = [
  { id: 'FL-01', plate: 'KA-01-MJ-2024', model: 'Ford Transit EV', tech: 'Vikram Singh', zone: 'Indiranagar Zone 4', fuelBattery: '88%', health: 'Optimal', status: 'ON_ROUTE' },
  { id: 'FL-02', plate: 'KA-01-MJ-2025', model: 'Ford Transit EV', tech: 'Karan Mehra', zone: 'Whitefield Zone 2', fuelBattery: '72%', health: 'Optimal', status: 'ON_ROUTE' },
  { id: 'FL-03', plate: 'KA-01-MJ-2026', model: 'Mahindra Bolero Maxx', tech: 'Anil Kumar', zone: 'MG Road Central', fuelBattery: '65%', health: 'Service Due', status: 'IN_DEPOT' },
  { id: 'FL-04', plate: 'KA-01-MJ-2027', model: 'Tata Ace Gold EV', tech: 'Deepak Rao', zone: 'Koramangala 5th Block', fuelBattery: '91%', health: 'Optimal', status: 'ON_ROUTE' },
];

export default function FleetPage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">Operations / Fleet</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Fleet Vehicles & Route Telemetry
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Monitor GPS fleet positions, battery/fuel levels, driver assignments, and preventive maintenance.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Add Vehicle</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Total Fleet" value="112" description="Commercial vans & EV units" progressPercent={100} progressColor="bg-[#2563EB]" />
        <StatCard label="Active on Routes" value="86" description="Currently delivering service" progressPercent={76.8} progressColor="bg-[#2563EB]" />
        <StatCard label="Average EV Charge" value="84%" description="Fleet battery health" progressPercent={84} progressColor="bg-[#60A5FA]" />
        <StatCard label="Service Due" value="3" description="Scheduled maintenance" progressPercent={25} progressColor="bg-[#D9A52C]" />
      </div>

      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm p-5 space-y-4">
        <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">Vehicle Assignment Roster</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Vehicle & Plate</th>
                <th className="px-4 py-3">Assigned Technician</th>
                <th className="px-4 py-3">Operational Zone</th>
                <th className="px-4 py-3">EV Battery / Fuel</th>
                <th className="px-4 py-3">Telemetry Health</th>
                <th className="px-4 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {VEHICLES.map((v) => (
                <tr key={v.id} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{v.model}</p>
                    <p className="text-[10px] font-mono text-[#708681]">{v.plate}</p>
                  </td>
                  <td className="px-4 py-3.5 font-medium text-[#17333A] dark:text-[#e6f0ed]">{v.tech}</td>
                  <td className="px-4 py-3.5 text-[#708681] flex items-center space-x-1 pt-3.5">
                    <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{v.zone}</span>
                  </td>
                  <td className="px-4 py-3.5 font-mono font-bold text-[#2563EB] dark:text-[#60A5FA]">{v.fuelBattery}</td>
                  <td className="px-4 py-3.5 text-[#708681]">{v.health}</td>
                  <td className="px-4 py-3.5 text-right"><StatusBadge status={v.status === 'ON_ROUTE' ? 'ACTIVE' : 'pending'} label={v.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
