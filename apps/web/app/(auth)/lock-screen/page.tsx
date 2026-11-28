'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Radio, ArrowRight, ShieldCheck } from 'lucide-react';

export default function LockScreenPage() {
  const [pin, setPin] = useState('');
  const router = useRouter();

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 fsm-grid-pattern opacity-40 pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm bg-[#0B132B] border border-[#1E3A8A] rounded-2xl p-8 shadow-2xl space-y-6 text-center">
        <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-emerald-400 text-slate-950 font-bold flex items-center justify-center text-xl shadow-lg ring-4 ring-[#2563EB]/30">
          A
        </div>

        <div>
          <h2 className="text-lg font-extrabold text-white font-hero">Avery Morgan</h2>
          <p className="text-xs text-[#60A5FA] font-mono mt-0.5">Session Locked · Admin HQ</p>
        </div>

        <form onSubmit={handleUnlock} className="space-y-4">
          <div className="relative">
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter PIN or Password..."
              className="w-full bg-[#1E293B] border border-[#1E3A8A] rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#60A5FA] font-mono text-center tracking-widest"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#2563EB] hover:bg-[#175e57] text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 shadow-md shadow-[#2563EB]/30"
          >
            <span>Unlock Workspace</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </form>

        <p className="text-[11px] text-slate-400">
          Not Avery Morgan? <Link href="/login" className="text-[#60A5FA] hover:underline font-semibold">Switch Account</Link>
        </p>
      </div>
    </div>
  );
}
