'use client';

import React from 'react';
import { Package, Warehouse, Layers, Receipt, Plus, Search } from 'lucide-react';
import { StatCard } from '../../../components/ui/StatCard';
import { StatusBadge } from '../../../components/ui/StatusBadge';

const INVENTORY_ITEMS = [
  { sku: 'SKU-8012', name: 'Optic Fiber Transceiver 10G', category: 'Network Hardware', inStock: 480, reserved: 45, warehouse: 'Bangalore Central Hub', status: 'IN_STOCK' },
  { sku: 'SKU-8013', name: 'Field Testing Multimeter Pro', category: 'Technician Tools', inStock: 112, reserved: 86, warehouse: 'Bangalore Central Hub', status: 'IN_STOCK' },
  { sku: 'SKU-8014', name: 'Coaxial Cable Roll 100m', category: 'Cabling & Wiring', inStock: 24, reserved: 20, warehouse: 'Mumbai Regional Depot', status: 'LOW_STOCK' },
  { sku: 'SKU-8015', name: 'Cat6 Shielded Patch Cord 5m', category: 'Cabling & Wiring', inStock: 850, reserved: 120, warehouse: 'Bangalore Central Hub', status: 'IN_STOCK' },
];

export default function InventoryPage() {
  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">Operations / Inventory</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            Inventory & Warehouse Stock
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Manage spare parts, technician trunk stock, automated replenishment, and purchase orders.
          </p>
        </div>
        <button className="px-3.5 py-1.5 bg-[#197D74] hover:bg-[#14665F] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5">
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Add SKU Item</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Total Stock Value" value="$482.5K" description="Across 4 central warehouses" progressPercent={85} progressColor="bg-[#197D74]" />
        <StatCard label="Active SKUs" value="1,240" description="Tracked hardware & spares" progressPercent={90} progressColor="bg-[#19836F]" />
        <StatCard label="Technician Stock" value="$64.8K" description="Assigned across 86 active vans" progressPercent={65} progressColor="bg-[#D9A52C]" />
        <StatCard label="Low Stock Alerts" value="4" description="Reorder triggers initiated" progressPercent={20} progressColor="bg-[#D65C5C]" />
      </div>

      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm p-5 space-y-4">
        <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">Warehouse SKUs & Parts</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F5EF] dark:bg-[#1a2f30] border-b border-[#D8E0D8] dark:border-[#233e3b] text-[#708681] font-mono uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">SKU & Item Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Available In Stock</th>
                <th className="px-4 py-3">Reserved on Vans</th>
                <th className="px-4 py-3">Primary Warehouse</th>
                <th className="px-4 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0D8] dark:divide-[#233e3b]">
              {INVENTORY_ITEMS.map((item) => (
                <tr key={item.sku} className="hover:bg-[#F3F2EA]/60 dark:hover:bg-[#1a2f30]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#17333A] dark:text-[#e6f0ed]">{item.name}</p>
                    <p className="text-[10px] font-mono text-[#708681]">{item.sku}</p>
                  </td>
                  <td className="px-4 py-3.5 text-[#708681]">{item.category}</td>
                  <td className="px-4 py-3.5 font-mono font-bold text-[#17333A] dark:text-[#e6f0ed]">{item.inStock} units</td>
                  <td className="px-4 py-3.5 font-mono text-[#D9A52C]">{item.reserved} units</td>
                  <td className="px-4 py-3.5 text-[#708681]">{item.warehouse}</td>
                  <td className="px-4 py-3.5 text-right"><StatusBadge status={item.status === 'LOW_STOCK' ? 'pending' : 'ACTIVE'} label={item.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
