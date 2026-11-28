'use client';

import React from 'react';

export type StatusVariant =
  | 'active'
  | 'present'
  | 'on_leave'
  | 'leave'
  | 'late'
  | 'half_day'
  | 'remote'
  | 'wfh'
  | 'inactive'
  | 'terminated'
  | 'absent'
  | 'pending'
  | 'approved';

interface StatusBadgeProps {
  status: StatusVariant | string;
  label?: string;
  className?: string;
}

export function StatusBadge({ status, label, className = '' }: StatusBadgeProps) {
  const norm = (status || '').toLowerCase().replace(/[\s-]/g, '_');

  let bg = 'bg-[#F3F2EA] dark:bg-[#1a2f30] text-[#708681] border-[#D8E0D8] dark:border-[#233e3b]';
  let dot = 'bg-[#708681]';
  let displayText = label || status;

  if (norm === 'active' || norm === 'present' || norm === 'approved') {
    bg = 'bg-[#E5F1ED] dark:bg-[#132f2b] text-[#19836F] dark:text-[#C7E86B] border-[#A1C8B9]/40';
    dot = 'bg-[#19836F] dark:bg-[#C7E86B]';
  } else if (norm === 'on_leave' || norm === 'leave' || norm === 'late' || norm === 'pending') {
    bg = 'bg-amber-50 dark:bg-amber-950/30 text-[#D9A52C] border-amber-300/40';
    dot = 'bg-[#D9A52C]';
  } else if (norm === 'absent' || norm === 'terminated' || norm === 'rejected') {
    bg = 'bg-rose-50 dark:bg-rose-950/30 text-[#D65C5C] border-rose-300/40';
    dot = 'bg-[#D65C5C]';
  } else if (norm === 'remote' || norm === 'wfh' || norm === 'half_day') {
    bg = 'bg-sky-50 dark:bg-sky-950/30 text-[#438FA6] border-sky-300/40';
    dot = 'bg-[#438FA6]';
  }

  return (
    <span
      className={`inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold border font-mono tracking-tight ${bg} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      <span className="capitalize">{displayText}</span>
    </span>
  );
}
