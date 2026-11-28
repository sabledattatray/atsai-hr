'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CalendarCheck,
  Calendar,
  Clock,
  Download,
  Filter,
  Search,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  RotateCcw,
  Check,
  Radio,
  Building,
  User,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

interface AttendanceRow {
  id: string;
  employeeName: string;
  employeeId: string;
  avatarLetter: string;
  country: string;
  office: string;
  department: string;
  date: string;
  checkIn: string;
  checkOut: string;
  workingHours: string;
  overtime: string;
  status: 'Present' | 'Late' | 'Remote' | 'Half Day' | 'Absent' | 'On Leave';
  exception: string;
  exceptionSeverity?: 'low' | 'medium' | 'high';
}

const SAMPLE_ATTENDANCE: AttendanceRow[] = [
  {
    id: '1',
    employeeName: 'Sarah Jenkins',
    employeeId: 'ATT-2001',
    avatarLetter: 'S',
    country: 'India',
    office: 'Bangalore HQ',
    department: 'Executive',
    date: '04 Sep 2026',
    checkIn: '08:58 GMT',
    checkOut: '17:00 GMT',
    workingHours: '8h 2m',
    overtime: '0h 0m',
    status: 'Present',
    exception: '✓ None',
  },
  {
    id: '2',
    employeeName: 'Rajesh Kumar',
    employeeId: 'ATT-2002',
    avatarLetter: 'R',
    country: 'India',
    office: 'Bangalore HQ',
    department: 'Engineering',
    date: '04 Sep 2026',
    checkIn: '09:24 GMT',
    checkOut: '18:30 GMT',
    workingHours: '9h 6m',
    overtime: '1h 10m',
    status: 'Late',
    exception: 'Late Arrival (24m)',
    exceptionSeverity: 'medium',
  },
  {
    id: '3',
    employeeName: 'Priya Sharma',
    employeeId: 'ATT-2003',
    avatarLetter: 'P',
    country: 'India',
    office: 'Bangalore HQ',
    department: 'Engineering',
    date: '04 Sep 2026',
    checkIn: '09:00 GMT',
    checkOut: '17:45 GMT',
    workingHours: '8h 45m',
    overtime: '0h 45m',
    status: 'Remote',
    exception: '✓ None',
  },
  {
    id: '4',
    employeeName: 'Amit Patel',
    employeeId: 'ATT-2004',
    avatarLetter: 'A',
    country: 'India',
    office: 'Bangalore HQ',
    department: 'Human Resources',
    date: '04 Sep 2026',
    checkIn: '09:15 GMT',
    checkOut: '—',
    workingHours: '4h 10m',
    overtime: '—',
    status: 'Half Day',
    exception: 'Missing Check-out',
    exceptionSeverity: 'medium',
  },
  {
    id: '5',
    employeeName: 'Liam Wilson',
    employeeId: 'ATT-2005',
    avatarLetter: 'L',
    country: 'United Kingdom',
    office: 'London HQ',
    department: 'Operations',
    date: '04 Sep 2026',
    checkIn: '—',
    checkOut: '—',
    workingHours: '0h 0m',
    overtime: '—',
    status: 'Absent',
    exception: 'Missing Attendance',
    exceptionSeverity: 'high',
  },
  {
    id: '6',
    employeeName: 'Elena Rostova',
    employeeId: 'ATT-2006',
    avatarLetter: 'E',
    country: 'Germany',
    office: 'Berlin Office',
    department: 'Customer Support',
    date: '04 Sep 2026',
    checkIn: '—',
    checkOut: '—',
    workingHours: '0h 0m',
    overtime: '—',
    status: 'On Leave',
    exception: '✓ None',
  },
  {
    id: '7',
    employeeName: 'Benjamin Clark',
    employeeId: 'ATT-2007',
    avatarLetter: 'B',
    country: 'United States',
    office: 'New York Office',
    department: 'Finance',
    date: '04 Sep 2026',
    checkIn: '08:45 GMT',
    checkOut: '—',
    workingHours: '5h 30m',
    overtime: '—',
    status: 'Present',
    exception: 'Missing Check-out',
    exceptionSeverity: 'medium',
  },
];

export default function AttendancePage() {
  const [search, setSearch] = useState('');
  const [selectedOffice, setSelectedOffice] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const filteredAttendance = SAMPLE_ATTENDANCE.filter((item) => {
    if (search && !item.employeeName.toLowerCase().includes(search.toLowerCase()) && !item.employeeId.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    if (selectedOffice && item.office !== selectedOffice) return false;
    if (selectedDept && item.department !== selectedDept) return false;
    if (selectedStatus && item.status !== selectedStatus) return false;
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Present':
      case 'Remote':
        return 'bg-[#dbeee5] text-[#2563EB] border-[#b8dfce]';
      case 'Late':
      case 'Half Day':
        return 'bg-[#f7edc9] text-[#946c1d] border-[#ebd48a]';
      case 'Absent':
        return 'bg-[#f8dfd6] text-[#b54f3d] border-[#eec0b3]';
      case 'On Leave':
        return 'bg-[#e7eee7] text-[#496668] border-[#d6ded7]';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Breadcrumbs & Header Section */}
      <div className="space-y-2">
        <p className="text-xs font-mono text-[#708681] dark:text-[#9cb4ae]">
          Home <span className="mx-1">/</span> HR Management <span className="mx-1">/</span>{' '}
          <span className="text-[#17333A] dark:text-[#e6f0ed] font-semibold">Attendance</span>
        </p>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shadow-md">
              <CalendarCheck className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero">
                  Attendance Register
                </h1>
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-[#0F172A] text-[10px] font-mono text-[#60A5FA]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] animate-pulse" />
                  <span>LIVE · 12 HUBS</span>
                </span>
              </div>
              <p className="text-xs text-[#708681] dark:text-[#9cb4ae] mt-0.5">
                Global real-time attendance tracking across organization hubs and field operations.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] text-xs font-semibold text-[#17333A] dark:text-[#e6f0ed]">
              <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>28 Nov 2026</span>
            </div>
            <button className="px-3.5 py-1.5 rounded-xl border border-[#D8E0D8] dark:border-[#233e3b] bg-[#FBFAF6] dark:bg-[#162728] hover:bg-white text-xs font-bold text-[#17333A] dark:text-[#e6f0ed] flex items-center space-x-1.5 shadow-sm transition">
              <Download className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Today's Attendance Snapshot (6-Card KPI Row) */}
      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#D8E0D8] dark:border-[#233e3b]">
          <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">Today&apos;s Attendance Snapshot</h3>
          <span className="text-[11px] font-mono text-[#2563EB] dark:text-[#60A5FA] font-semibold flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-[#2563EB] dark:bg-[#60A5FA] animate-ping" />
            <span>Live Sync Active</span>
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {/* Present */}
          <div className="p-4 rounded-xl bg-[#EFF6FF]/70 dark:bg-[#0F172A] border border-[#93C5FD]/50 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-[#2563EB] dark:text-[#60A5FA] font-hero">231</span>
              <span className="text-[9px] font-bold text-[#2563EB] dark:text-[#60A5FA] uppercase font-mono">LIVE</span>
            </div>
            <h4 className="text-xs font-bold text-[#17333A] dark:text-[#e6f0ed]">Present</h4>
            <p className="text-[10px] text-[#708681] dark:text-[#9cb4ae]">Checked in on schedule</p>
          </div>

          {/* Absent */}
          <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200/50 dark:border-rose-900/40 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-[#D65C5C] font-hero">5</span>
              <span className="text-[9px] font-bold text-[#D65C5C] uppercase font-mono">ALERT</span>
            </div>
            <h4 className="text-xs font-bold text-[#17333A] dark:text-[#e6f0ed]">Absent</h4>
            <p className="text-[10px] text-[#708681] dark:text-[#9cb4ae]">Unexcused absence</p>
          </div>

          {/* Late */}
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/50 dark:border-amber-900/40 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-[#D9A52C] font-hero">9</span>
              <span className="text-[9px] font-bold text-[#D9A52C] uppercase font-mono">REVIEW</span>
            </div>
            <h4 className="text-xs font-bold text-[#17333A] dark:text-[#e6f0ed]">Late</h4>
            <p className="text-[10px] text-[#708681] dark:text-[#9cb4ae]">Late arrival recorded</p>
          </div>

          {/* Half Day */}
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/50 dark:border-amber-900/40 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-[#D9A52C] font-hero">4</span>
              <span className="text-[9px] font-bold text-[#D9A52C] uppercase font-mono">PARTIAL</span>
            </div>
            <h4 className="text-xs font-bold text-[#17333A] dark:text-[#e6f0ed]">Half Day</h4>
            <p className="text-[10px] text-[#708681] dark:text-[#9cb4ae]">Partial day recorded</p>
          </div>

          {/* Remote */}
          <div className="p-4 rounded-xl bg-[#EFF6FF]/70 dark:bg-[#0F172A] border border-[#93C5FD]/50 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-[#2563EB] dark:text-[#60A5FA] font-hero">25</span>
              <span className="text-[9px] font-bold text-[#2563EB] dark:text-[#60A5FA] uppercase font-mono">WFH</span>
            </div>
            <h4 className="text-xs font-bold text-[#17333A] dark:text-[#e6f0ed]">Remote</h4>
            <p className="text-[10px] text-[#708681] dark:text-[#9cb4ae]">Approved WFH location</p>
          </div>

          {/* On Leave */}
          <div className="p-4 rounded-xl bg-[#F5F5EF] dark:bg-[#1a2f30] border border-[#D8E0D8] dark:border-[#233e3b] space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-[#708681] dark:text-[#9cb4ae] font-hero">12</span>
              <span className="text-[9px] font-bold text-[#708681] uppercase font-mono">LEAVE</span>
            </div>
            <h4 className="text-xs font-bold text-[#17333A] dark:text-[#e6f0ed]">On Leave</h4>
            <p className="text-[10px] text-[#708681] dark:text-[#9cb4ae]">Scheduled paid leave</p>
          </div>
        </div>
      </div>

      {/* 3. Attendance Filters (Single Row Toolbar) */}
      <div className="bg-[#fbfaf5] border border-[#d6ded7] rounded-2xl p-4 shadow-sm flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-[#71817e] absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employee or ID..."
            className="w-full bg-[#f2f0e8] border border-[#d6ded7] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#16292e] focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <select
          value={selectedOffice}
          onChange={(e) => setSelectedOffice(e.target.value)}
          className="bg-[#f2f0e8] border border-[#d6ded7] rounded-xl px-3 py-1.5 text-xs text-[#16292e] focus:outline-none focus:border-[#2563EB]"
        >
          <option value="">All Offices</option>
          <option value="Bangalore HQ">Bangalore HQ</option>
          <option value="London HQ">London HQ</option>
          <option value="Berlin Office">Berlin Office</option>
          <option value="New York Office">New York Office</option>
        </select>

        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="bg-[#f2f0e8] border border-[#d6ded7] rounded-xl px-3 py-1.5 text-xs text-[#16292e] focus:outline-none focus:border-[#2563EB]"
        >
          <option value="">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="Human Resources">Human Resources</option>
          <option value="Finance">Finance</option>
          <option value="Operations">Operations</option>
          <option value="Customer Support">Customer Support</option>
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="bg-[#f2f0e8] border border-[#d6ded7] rounded-xl px-3 py-1.5 text-xs text-[#16292e] focus:outline-none focus:border-[#2563EB]"
        >
          <option value="">All Statuses</option>
          <option value="Present">Present</option>
          <option value="Late">Late</option>
          <option value="Remote">Remote</option>
          <option value="Half Day">Half Day</option>
          <option value="Absent">Absent</option>
          <option value="On Leave">On Leave</option>
        </select>

        <button
          onClick={() => {
            setSearch('');
            setSelectedOffice('');
            setSelectedDept('');
            setSelectedStatus('');
          }}
          className="px-3 py-1.5 border border-[#d6ded7] rounded-xl text-xs font-semibold text-[#496668] hover:bg-white flex items-center space-x-1"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* 4. Global Attendance Register (11-Column Table - Exact match) */}
      <div className="bg-[#fbfaf5] border border-[#d6ded7] rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[#e3e9e2] flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#16292e]">Global Attendance Register</h3>
            <p className="text-xs text-[#64777c] mt-0.5">Individual check-in stamps and calculated shift hours.</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#e7eee7] border border-[#d6ded7] text-xs font-bold text-[#2563EB]">
            Daily Records ({filteredAttendance.length})
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f2f0e8] border-b border-[#d6ded7] text-[11px] uppercase font-bold text-[#64777c] tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Employee</th>
                <th className="px-4 py-3.5">Office</th>
                <th className="px-4 py-3.5">Department</th>
                <th className="px-4 py-3.5">Date</th>
                <th className="px-4 py-3.5">Check-In</th>
                <th className="px-4 py-3.5">Check-Out</th>
                <th className="px-4 py-3.5">Working Hours</th>
                <th className="px-4 py-3.5">Overtime</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Exception</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3e9e2] text-[#16292e]">
              {filteredAttendance.map((row) => (
                <tr key={row.id} className="hover:bg-[#f5f6ed] transition">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-7 h-7 rounded-full bg-[#1E293B] text-[#60A5FA] font-extrabold flex items-center justify-center text-xs">
                        {row.avatarLetter}
                      </div>
                      <div>
                        <p className="font-bold text-[#16292e]">{row.employeeName}</p>
                        <p className="font-mono text-[10px] text-[#71817e]">{row.employeeId}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 text-[#496668]">{row.office}</td>

                  <td className="px-4 py-3.5 font-medium">{row.department}</td>

                  <td className="px-4 py-3.5 font-mono text-[11px] text-[#496668]">{row.date}</td>

                  <td className="px-4 py-3.5 font-mono font-medium">{row.checkIn}</td>

                  <td className="px-4 py-3.5 font-mono font-medium">{row.checkOut}</td>

                  <td className="px-4 py-3.5 font-mono font-bold text-[#16292e]">{row.workingHours}</td>

                  <td className="px-4 py-3.5 font-mono font-bold text-[#2563EB]">{row.overtime}</td>

                  <td className="px-4 py-3.5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusBadge(row.status)}`}>
                      {row.status}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    {row.exception === '✓ None' ? (
                      <span className="text-[11px] text-[#71817e]">{row.exception}</span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#f8dfd6] text-[#b54f3d] border border-[#eec0b3]">
                        {row.exception}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#e3e9e2] flex items-center justify-between text-xs text-[#64777c]">
          <span>Showing 1–{filteredAttendance.length} of {filteredAttendance.length} records</span>
          <div className="flex items-center space-x-2">
            <button className="p-1 rounded-lg border border-[#d6ded7] hover:bg-white text-[#16292e]">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 py-1 rounded-lg bg-[#2563EB] text-white font-bold text-xs">1</span>
            <button className="p-1 rounded-lg border border-[#d6ded7] hover:bg-white text-[#16292e]">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 5. Bottom Attendance Exceptions (5-Card Row - Exact match) */}
      <div className="bg-[#fbfaf5] border border-[#d6ded7] rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#e3e9e2]">
          <div>
            <h3 className="text-sm font-bold text-[#16292e]">Attendance Exceptions</h3>
            <p className="text-xs text-[#64777c]">Issues requiring manager or HR review across global hubs.</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#f8dfd6] border border-[#eec0b3] text-xs font-bold text-[#b54f3d]">
            Action Required
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Late Arrivals */}
          <div className="p-4 rounded-xl bg-white border border-[#d6ded7] space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-[#16292e]">Late Arrivals</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#f7edc9] text-[#946c1d] font-bold">Medium</span>
            </div>
            <p className="text-2xl font-extrabold text-[#946c1d]">3</p>
            <p className="text-[10px] text-[#496668] leading-tight">Rajesh Kumar, Matteo Rossi, William Brown</p>
          </div>

          {/* Missing Check-outs */}
          <div className="p-4 rounded-xl bg-white border border-[#d6ded7] space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-[#16292e]">Missing Check-outs</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#f7edc9] text-[#946c1d] font-bold">Medium</span>
            </div>
            <p className="text-2xl font-extrabold text-[#946c1d]">3</p>
            <p className="text-[10px] text-[#496668] leading-tight">Amit Patel, Benjamin Clark, Olivia Bennett</p>
          </div>

          {/* Early Departures */}
          <div className="p-4 rounded-xl bg-white border border-[#d6ded7] space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-[#16292e]">Early Departures</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#e7eee7] text-[#496668] font-bold">Low</span>
            </div>
            <p className="text-2xl font-extrabold text-[#2563EB]">0</p>
            <p className="text-[10px] text-[#71817e] leading-tight">No active exceptions</p>
          </div>

          {/* Missing Attendance */}
          <div className="p-4 rounded-xl bg-[#f8dfd6]/30 border-2 border-[#eec0b3] space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-[#16292e]">Missing Attendance</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#f8dfd6] text-[#b54f3d] font-bold">High</span>
            </div>
            <p className="text-2xl font-extrabold text-[#b54f3d]">3</p>
            <p className="text-[10px] text-[#b54f3d] font-medium leading-tight">Liam Wilson, Charlotte Dubois, Grace Fischer</p>
          </div>

          {/* Excessive Overtime */}
          <div className="p-4 rounded-xl bg-white border border-[#d6ded7] space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-[#16292e]">Excessive Overtime</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#f7edc9] text-[#946c1d] font-bold">Medium</span>
            </div>
            <p className="text-2xl font-extrabold text-[#2563EB]">0</p>
            <p className="text-[10px] text-[#71817e] leading-tight">No active exceptions</p>
          </div>
        </div>
      </div>
    </div>
  );
}
