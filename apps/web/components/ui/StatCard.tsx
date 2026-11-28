'use client';

import React from 'react';
import Link from 'next/link';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  description: string;
  comparison?: string;
  isPositive?: boolean;
  progressPercent?: number;
  progressColor?: string;
  icon?: LucideIcon;
  href?: string;
}

export function StatCard({
  label,
  value,
  description,
  comparison,
  isPositive = true,
  progressPercent,
  progressColor = 'bg-[#2563EB]',
  icon: Icon,
  href,
}: StatCardProps) {
  const content = (
    <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-[10px] p-[18px] transition-all hover:border-[#C5D2CA] dark:hover:border-[#385e59] shadow-sm flex flex-col justify-between h-full space-y-3 group">
      {/* Top Header: Label & Trend / Icon */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#708681] dark:text-[#9cb4ae] font-mono">
          {label}
        </span>
        <div className="flex items-center space-x-1.5">
          {comparison && (
            <span
              className={`inline-flex items-center space-x-0.5 text-[11px] font-mono font-bold ${
                isPositive ? 'text-[#2563EB] dark:text-[#60A5FA]' : 'text-[#D65C5C]'
              }`}
            >
              {isPositive ? (
                <TrendingUp className="w-3 h-3 stroke-[2.5]" />
              ) : (
                <TrendingDown className="w-3 h-3 stroke-[2.5]" />
              )}
              <span>{comparison}</span>
            </span>
          )}
          {Icon && (
            <Icon className="w-3.5 h-3.5 text-[#91A29B] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition" />
          )}
        </div>
      </div>

      {/* Numerical Value */}
      <div>
        <p className="text-2xl sm:text-[28px] font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero leading-none">
          {value}
        </p>
        <p className="text-xs text-[#708681] dark:text-[#9cb4ae] mt-1 font-medium">
          {description}
        </p>
      </div>

      {/* Thin Progress Indicator */}
      {progressPercent !== undefined && (
        <div className="w-full bg-[#EFF6FF] dark:bg-[#1f3a38] h-1 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
            style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
          />
        </div>
      )}
    </div>
  );

  if (href) {
    return <Link href={href} className="block h-full">{content}</Link>;
  }

  return content;
}
