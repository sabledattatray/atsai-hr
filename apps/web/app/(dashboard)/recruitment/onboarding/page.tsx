'use client';

import React, { useState, useEffect } from 'react';
import {
  UserPlus,
  CheckCircle2,
  Clock,
  FileText,
  Laptop,
  ShieldCheck,
  Truck,
  Package,
  QrCode,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Search,
  Bell,
  RefreshCw,
  AlertCircle,
  Building,
  UserCheck,
  Calendar,
  Send,
  Check,
  ChevronRight,
  MapPin,
  Fingerprint,
} from 'lucide-react';

interface TrackingStep {
  id: number;
  title: string;
  subtitle: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'PENDING';
  timestamp?: string;
  actor?: string;
}

interface NewHire {
  id: string;
  trackingNumber: string;
  name: string;
  role: string;
  department: string;
  joinDate: string;
  etaDays: number;
  currentStage: string;
  overallProgress: number;
  buddy: { name: string; role: string; email: string };
  hardware: { item: string; serial: string; carrier: string; trackingId: string; status: string };
  steps: TrackingStep[];
  liveEvents: { id: string; time: string; text: string; actor: string; type: 'success' | 'info' | 'warn' }[];
}

const INITIAL_HIRES: NewHire[] = [
  {
    id: 'HIRE-01',
    trackingNumber: 'TRK-ONB-2026-9041',
    name: 'Elena Rostova',
    role: 'Lead UX Researcher',
    department: 'Product & Design',
    joinDate: '01 Dec 2026',
    etaDays: 3,
    currentStage: 'Hardware Provisioning & Delivery',
    overallProgress: 65,
    buddy: { name: 'Sarah Jenkins', role: 'Head of Research', email: 's.jenkins@nexora.internal' },
    hardware: {
      item: 'MacBook Pro 16" (M3 Max, 36GB)',
      serial: 'C02G9941MD6R',
      carrier: 'BlueDart Express',
      trackingId: 'BD-884910294',
      status: 'Out for Delivery · ETA Tomorrow 11:30 AM',
    },
    steps: [
      { id: 1, title: 'Offer Acceptance', subtitle: 'Signed electronic employment agreement', status: 'COMPLETED', timestamp: '24 Nov 09:14 AM', actor: 'Candidate (DocuSign)' },
      { id: 2, title: 'Identity & Statutory KYC', subtitle: 'Aadhaar, PAN & Form 11 verified', status: 'COMPLETED', timestamp: '25 Nov 02:30 PM', actor: 'Compliance AI Guard' },
      { id: 3, title: 'IT & Hardware Dispatch', subtitle: 'MDM enrolled laptop in transit', status: 'IN_PROGRESS', timestamp: '27 Nov 10:45 AM', actor: 'IT Asset Ops' },
      { id: 4, title: 'Workspace & Systems SSO', subtitle: 'Google Workspace, Slack & Figma provisioned', status: 'PENDING', timestamp: 'Pending Step 3', actor: 'Identity Provisioner' },
      { id: 5, title: 'Day 1 HR Orientation', subtitle: 'Welcome briefing & team introductions', status: 'PENDING', timestamp: '01 Dec 09:00 AM', actor: 'Sarah Jenkins (Buddy)' },
    ],
    liveEvents: [
      { id: 'E1', time: '12 mins ago', text: 'BlueDart courier scanned package at Central Sort Facility (AWB: BD-884910294)', actor: 'BlueDart Telemetry', type: 'info' },
      { id: 'E2', time: '1 hour ago', text: 'IT Team completed Jamf MDM zero-touch profile binding and security certificates', actor: 'DevOps Bot', type: 'success' },
      { id: 'E3', time: 'Yesterday 04:15 PM', text: 'Statutory compliance verification passed with EPFO / ESIC pre-check match', actor: 'Statutory Engine', type: 'success' },
      { id: 'E4', time: '24 Nov 09:14 AM', text: 'Offer Letter counter-signed with cryptographic timestamp', actor: 'Elena Rostova', type: 'info' },
    ],
  },
  {
    id: 'HIRE-02',
    trackingNumber: 'TRK-ONB-2026-9042',
    name: 'Devon Vance',
    role: 'DevOps Specialist',
    department: 'Cloud Infrastructure',
    joinDate: '05 Dec 2026',
    etaDays: 7,
    currentStage: 'Digital KYC & Statutory Verification',
    overallProgress: 35,
    buddy: { name: 'Rajesh Kumar', role: 'Staff SRE', email: 'r.kumar@nexora.internal' },
    hardware: {
      item: 'ThinkPad P1 Gen 6 (64GB RAM)',
      serial: 'L139048-TP-01',
      carrier: 'Delhivery Surface',
      trackingId: 'DLV-49910283',
      status: 'Inventory Allocated · Awaiting Dispatch',
    },
    steps: [
      { id: 1, title: 'Offer Acceptance', subtitle: 'Signed electronic employment agreement', status: 'COMPLETED', timestamp: '26 Nov 11:20 AM', actor: 'Candidate (DocuSign)' },
      { id: 2, title: 'Identity & Statutory KYC', subtitle: 'Pending PAN verification upload', status: 'IN_PROGRESS', timestamp: '27 Nov 09:00 AM', actor: 'Candidate Portal' },
      { id: 3, title: 'IT & Hardware Dispatch', subtitle: 'Workstation assigned in inventory', status: 'PENDING', timestamp: 'Scheduled', actor: 'IT Asset Ops' },
      { id: 4, title: 'Workspace & Systems SSO', subtitle: 'AWS IAM & GitHub organization invite', status: 'PENDING', timestamp: 'Scheduled', actor: 'Identity Provisioner' },
      { id: 5, title: 'Day 1 HR Orientation', subtitle: 'Architecture walkthrough with Rajesh', status: 'PENDING', timestamp: '05 Dec 10:00 AM', actor: 'Rajesh Kumar' },
    ],
    liveEvents: [
      { id: 'E10', time: '35 mins ago', text: 'Automated SMS reminder dispatched for PAN card re-upload (blur detected)', actor: 'KYC Engine', type: 'warn' },
      { id: 'E11', time: 'Yesterday 11:20 AM', text: 'Offer accepted and joining bonus term confirmed', actor: 'Devon Vance', type: 'success' },
    ],
  },
  {
    id: 'HIRE-03',
    trackingNumber: 'TRK-ONB-2026-9043',
    name: 'Sunita Rao',
    role: 'QA Automation Lead',
    department: 'Quality Engineering',
    joinDate: '15 Dec 2026',
    etaDays: 17,
    currentStage: 'Offer Counter-Signing',
    overallProgress: 20,
    buddy: { name: 'Priya Sharma', role: 'Engineering Director', email: 'p.sharma@nexora.internal' },
    hardware: {
      item: 'MacBook Air M3 (16GB)',
      serial: 'Pending Provisioning',
      carrier: 'Pending Allocation',
      trackingId: 'N/A',
      status: 'Procurement Request Queued',
    },
    steps: [
      { id: 1, title: 'Offer Acceptance', subtitle: 'Offer package sent for review', status: 'IN_PROGRESS', timestamp: '28 Nov 08:30 AM', actor: 'Talent Acquisition' },
      { id: 2, title: 'Identity & Statutory KYC', subtitle: 'Pending signature', status: 'PENDING', timestamp: 'Queued', actor: 'Compliance AI Guard' },
      { id: 3, title: 'IT & Hardware Dispatch', subtitle: 'Hardware request logged in Jira', status: 'PENDING', timestamp: 'Queued', actor: 'IT Asset Ops' },
      { id: 4, title: 'Workspace & Systems SSO', subtitle: 'Domain account created', status: 'PENDING', timestamp: 'Queued', actor: 'Identity Provisioner' },
      { id: 5, title: 'Day 1 HR Orientation', subtitle: 'QA Chapter Welcome session', status: 'PENDING', timestamp: '15 Dec 09:30 AM', actor: 'Priya Sharma' },
    ],
    liveEvents: [
      { id: 'E20', time: '2 hours ago', text: 'Offer Letter dispatched via email with secure tracking link', actor: 'HR Operations', type: 'info' },
    ],
  },
];

export default function OnboardingPage() {
  const [hires, setHires] = useState<NewHire[]>(INITIAL_HIRES);
  const [selectedId, setSelectedId] = useState<string>('HIRE-01');
  const [activeTab, setActiveTab] = useState<'timeline' | 'hardware' | 'kyc' | 'schedule'>('timeline');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [livePulseTime, setLivePulseTime] = useState<string>('16:24:12');

  const selectedHire = hires.find((h) => h.id === selectedId) || hires[0];

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setLivePulseTime(now.toTimeString().split(' ')[0]);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Real-time Action: Advance Step
  const advanceStep = () => {
    setHires((prev) =>
      prev.map((h) => {
        if (h.id !== selectedHire.id) return h;
        const nextSteps = [...h.steps];
        const inProgressIdx = nextSteps.findIndex((s) => s.status === 'IN_PROGRESS');
        if (inProgressIdx !== -1) {
          nextSteps[inProgressIdx].status = 'COMPLETED';
          nextSteps[inProgressIdx].timestamp = 'Just now (Real-time)';
          if (inProgressIdx + 1 < nextSteps.length) {
            nextSteps[inProgressIdx + 1].status = 'IN_PROGRESS';
            nextSteps[inProgressIdx + 1].timestamp = 'Started just now';
          }
        }
        const completedCount = nextSteps.filter((s) => s.status === 'COMPLETED').length;
        const newProgress = Math.round((completedCount / nextSteps.length) * 100);

        const newEvent = {
          id: `E-${Date.now()}`,
          time: 'Just now',
          text: `Milestone advanced: "${nextSteps[inProgressIdx]?.title || 'Step'}" marked as completed.`,
          actor: 'HR Live Dispatcher',
          type: 'success' as const,
        };

        return {
          ...h,
          steps: nextSteps,
          overallProgress: newProgress,
          currentStage: nextSteps.find((s) => s.status === 'IN_PROGRESS')?.title || 'Ready for Day 1',
          liveEvents: [newEvent, ...h.liveEvents],
        };
      })
    );
    triggerToast(`Step updated in real time! Overall progress is now higher.`);
  };

  // Real-time Action: Simulate Carrier Scan
  const simulateScan = () => {
    const newEvent = {
      id: `SCAN-${Date.now()}`,
      time: 'Just now',
      text: `Carrier Telemetry update: GPS checkpoint passed (Local Delivery Hub #4 - Out for delivery)`,
      actor: 'BlueDart Tracking Webhook',
      type: 'info' as const,
    };
    setHires((prev) =>
      prev.map((h) => {
        if (h.id !== selectedHire.id) return h;
        return {
          ...h,
          liveEvents: [newEvent, ...h.liveEvents],
        };
      })
    );
    triggerToast(`Live carrier telemetry received & recorded in audit log.`);
  };

  return (
    <div className="space-y-6 w-full pb-10">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-[#103332] text-white border border-[#bef264]/40 px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-3 animate-in fade-in slide-in-from-top-2">
          <Sparkles className="w-4 h-4 text-[#bef264] animate-spin" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-[#183d3f] border border-[#2e595b] text-[11px] font-mono text-[#bef264]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#bef264] animate-pulse" />
              <span>Real-Time Workflow Radar</span>
            </span>
            <span className="text-xs font-mono text-[#708681]">Sync: {livePulseTime}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-1">
            New Hire Onboarding Tracker
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            End-to-end delivery tracking for document KYC, hardware courier dispatch, and Day 1 orientation.
          </p>
        </div>

        {/* Global Action Controls */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={simulateScan}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] text-xs font-semibold text-[#17333A] dark:text-slate-200 hover:bg-[#F3F2EA] transition flex items-center space-x-1.5 shadow-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#197D74]" />
            <span>Poll Live Telemetry</span>
          </button>

          <button
            onClick={advanceStep}
            className="px-4 py-2 rounded-xl bg-[#197D74] hover:bg-[#14665F] text-white text-xs font-bold transition flex items-center space-x-1.5 shadow-sm"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#bef264]" />
            <span>Complete Active Step</span>
          </button>
        </div>
      </div>

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-center text-xs text-[#708681] font-mono">
            <span>ACTIVE TRACKING TOKENS</span>
            <span className="text-[#197D74] font-bold">● Live Sync</span>
          </div>
          <div className="my-2">
            <span className="text-3xl font-extrabold font-hero text-[#17333A] dark:text-white">3 Hires</span>
            <p className="text-xs text-[#708681] font-mono mt-0.5">All pipelines green · No SLA breaches</p>
          </div>
          <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#197D74] h-full rounded-full" style={{ width: '85%' }} />
          </div>
        </div>

        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-center text-xs text-[#708681] font-mono">
            <span>HARDWARE DISPATCH RATE</span>
            <span className="text-amber-600 font-bold">1 in Transit</span>
          </div>
          <div className="my-2">
            <span className="text-3xl font-extrabold font-hero text-[#17333A] dark:text-white">100%</span>
            <p className="text-xs text-[#708681] font-mono mt-0.5">Zero-touch MDM provisioned</p>
          </div>
          <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#D9A52C] h-full rounded-full" style={{ width: '100%' }} />
          </div>
        </div>

        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-center text-xs text-[#708681] font-mono">
            <span>TIME TO PRODUCTIVITY</span>
            <span className="text-emerald-600 font-bold">-1.2 Days</span>
          </div>
          <div className="my-2">
            <span className="text-3xl font-extrabold font-hero text-[#17333A] dark:text-white">Day 1 Ready</span>
            <p className="text-xs text-[#708681] font-mono mt-0.5">All SSO & repositories mapped</p>
          </div>
          <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#197D74] h-full rounded-full" style={{ width: '92%' }} />
          </div>
        </div>
      </div>

      {/* Main Tracking Console: Left Candidate Roster + Right Live Courier-Style Stepper & Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Side (4 Cols): Candidates in Onboarding Pipeline */}
        <div className="lg:col-span-4 bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#E5ECE5] dark:border-[#233E3B]">
            <h3 className="text-sm font-bold font-hero text-[#17333A] dark:text-white">
              Active New Hires ({hires.length})
            </h3>
            <span className="text-[11px] font-mono text-[#708681]">Select to Track</span>
          </div>

          <div className="space-y-2.5">
            {hires.map((hire) => {
              const isSelected = hire.id === selectedHire.id;
              return (
                <div
                  key={hire.id}
                  onClick={() => setSelectedId(hire.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer relative ${
                    isSelected
                      ? 'bg-white dark:bg-[#111e1f] border-[#197D74] ring-2 ring-[#197D74]/20 shadow-sm'
                      : 'bg-[#F5F5EF]/60 dark:bg-[#1a2f30]/40 border-transparent hover:border-[#DCE3DC] hover:bg-white'
                  }`}
                >
                  {/* Left Accent indicator for active */}
                  {isSelected && (
                    <span className="absolute left-0 top-3 bottom-3 w-1 rounded-r bg-[#197D74]" />
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-[#17333A] dark:text-white flex items-center space-x-1.5">
                        <span>{hire.name}</span>
                        {hire.overallProgress === 100 && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                      </p>
                      <p className="text-[11px] text-[#708681]">{hire.role}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded font-mono text-[10px] font-bold bg-[#183d3f]/10 text-[#197D74]">
                      {hire.overallProgress}%
                    </span>
                  </div>

                  {/* Tracking Token */}
                  <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-[#708681]">
                    <span>{hire.trackingNumber}</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-200">
                      Day 1: {hire.joinDate}
                    </span>
                  </div>

                  {/* Progress Line */}
                  <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1 rounded-full overflow-hidden mt-2">
                    <div
                      className="bg-[#197D74] h-full rounded-full transition-all duration-300"
                      style={{ width: `${hire.overallProgress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side (8 Cols): Comprehensive Courier / Multi-Stage Tracking System */}
        <div className="lg:col-span-8 space-y-5">
          {/* Main Tracking Hero Card */}
          <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl overflow-hidden shadow-xs">
            {/* Dark Forest Header with Barcode / Live Badge */}
            <div className="bg-[#0c2325] text-white p-5 sm:p-6 border-b border-[#234749] relative">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-[#183d3f] border border-[#2e595b] text-[10px] font-mono text-[#bef264]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#bef264] animate-pulse" />
                      <span>LIVE DISPATCH WORKFLOW</span>
                    </span>
                    <span className="text-[11px] font-mono text-slate-300">
                      TOKEN: {selectedHire.trackingNumber}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black font-hero tracking-tight text-white flex items-center space-x-2">
                    <span>{selectedHire.name}</span>
                    <span className="text-xs font-normal text-slate-300 font-mono">
                      ({selectedHire.department})
                    </span>
                  </h2>

                  <p className="text-xs text-emerald-300 font-mono">
                    Current Stage: <span className="font-bold underline">{selectedHire.currentStage}</span>
                  </p>
                </div>

                {/* Right Tracking Meta */}
                <div className="text-left sm:text-right font-mono">
                  <p className="text-[10px] text-slate-400 uppercase">Estimated Day 1 Arrival</p>
                  <p className="text-lg font-extrabold text-[#bef264] font-hero">{selectedHire.joinDate}</p>
                  <p className="text-[11px] text-slate-300">T-minus {selectedHire.etaDays} business days</p>
                </div>
              </div>

              {/* Courier-Style Stepper Progress Bar (Amazon / DHL tracking UI) */}
              <div className="mt-8 pt-4 border-t border-[#1a3d3e]">
                <div className="relative">
                  {/* Connecting Horizontal Line */}
                  <div className="absolute top-4 left-6 right-6 h-1 bg-[#1a3d3e] z-0 hidden sm:block" />
                  <div
                    className="absolute top-4 left-6 h-1 bg-[#bef264] z-0 hidden sm:block transition-all duration-500"
                    style={{
                      width: `${
                        (selectedHire.steps.filter((s) => s.status === 'COMPLETED').length /
                          (selectedHire.steps.length - 1)) *
                        88
                      }%`,
                    }}
                  />

                  {/* 5 Milestone Circles */}
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 relative z-10">
                    {selectedHire.steps.map((step, idx) => {
                      const isDone = step.status === 'COMPLETED';
                      const isCurrent = step.status === 'IN_PROGRESS';
                      return (
                        <div key={step.id} className="flex flex-col sm:items-center text-left sm:text-center group">
                          {/* Circle Node */}
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all mb-2 ${
                              isDone
                                ? 'bg-[#bef264] text-slate-950 ring-4 ring-[#bef264]/20 shadow-md'
                                : isCurrent
                                ? 'bg-[#197D74] text-white ring-4 ring-[#197D74]/40 animate-pulse'
                                : 'bg-[#163335] text-slate-400 border border-[#2e595b]'
                            }`}
                          >
                            {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : idx + 1}
                          </div>

                          <p
                            className={`text-xs font-bold leading-tight ${
                              isCurrent
                                ? 'text-[#bef264]'
                                : isDone
                                ? 'text-white'
                                : 'text-slate-400'
                            }`}
                          >
                            {step.title}
                          </p>

                          <p className="text-[10px] text-slate-400 font-mono mt-0.5 line-clamp-1">
                            {step.timestamp || 'Queued'}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-Tabs Navigation for Selected Hire */}
            <div className="flex border-b border-[#E5ECE5] dark:border-[#233E3B] bg-[#F5F5EF]/50 dark:bg-[#1a2f30]/30 px-5 text-xs font-semibold overflow-x-auto">
              <button
                onClick={() => setActiveTab('timeline')}
                className={`py-3 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
                  activeTab === 'timeline'
                    ? 'border-[#197D74] text-[#197D74] font-bold'
                    : 'border-transparent text-[#708681] hover:text-[#17333A]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Live Event Feed</span>
              </button>

              <button
                onClick={() => setActiveTab('hardware')}
                className={`py-3 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
                  activeTab === 'hardware'
                    ? 'border-[#197D74] text-[#197D74] font-bold'
                    : 'border-transparent text-[#708681] hover:text-[#17333A]'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Hardware Dispatch & Courier</span>
              </button>

              <button
                onClick={() => setActiveTab('kyc')}
                className={`py-3 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
                  activeTab === 'kyc'
                    ? 'border-[#197D74] text-[#197D74] font-bold'
                    : 'border-transparent text-[#708681] hover:text-[#17333A]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>KYC & Statutory Verification</span>
              </button>

              <button
                onClick={() => setActiveTab('schedule')}
                className={`py-3 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
                  activeTab === 'schedule'
                    ? 'border-[#197D74] text-[#197D74] font-bold'
                    : 'border-transparent text-[#708681] hover:text-[#17333A]'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Buddy & Day 1 Schedule</span>
              </button>
            </div>

            {/* Tab Body Contents */}
            <div className="p-5 sm:p-6">
              {/* Tab 1: Live Event Feed (Courier-Style Milestones) */}
              {activeTab === 'timeline' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-[#E5ECE5] dark:border-[#233E3B]">
                    <span className="text-xs font-mono font-bold text-[#17333A] dark:text-white uppercase tracking-wider">
                      Immutable Audit Telemetry
                    </span>
                    <span className="text-[11px] font-mono text-emerald-600 dark:text-[#bef264]">
                      ● Live Socket Connected
                    </span>
                  </div>

                  <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E5ECE5] dark:before:bg-[#233E3B]">
                    {selectedHire.liveEvents.map((event) => (
                      <div key={event.id} className="relative group">
                        {/* Dot */}
                        <div
                          className={`absolute -left-6 top-1 w-3 h-3 rounded-full border-2 border-white dark:border-[#162728] ${
                            event.type === 'success'
                              ? 'bg-[#197D74]'
                              : event.type === 'warn'
                              ? 'bg-amber-500'
                              : 'bg-indigo-600'
                          }`}
                        />
                        <div className="bg-white dark:bg-[#111e1f] p-3 rounded-xl border border-[#DCE3DC] dark:border-[#233E3B] shadow-xs">
                          <div className="flex justify-between items-center text-[10px] font-mono text-[#708681] mb-1">
                            <span className="font-bold text-[#197D74]">{event.actor}</span>
                            <span>{event.time}</span>
                          </div>
                          <p className="text-xs text-[#17333A] dark:text-slate-200 leading-relaxed font-medium">
                            {event.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Hardware Dispatch & Courier */}
              {activeTab === 'hardware' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white dark:bg-[#111e1f] border border-[#DCE3DC] dark:border-[#233E3B] space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-[#197D74]/10 text-[#197D74] flex items-center justify-center">
                          <Laptop className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#17333A] dark:text-white">
                            {selectedHire.hardware.item}
                          </p>
                          <p className="text-[11px] font-mono text-[#708681]">
                            Serial: {selectedHire.hardware.serial}
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold">
                        Enrolled in Jamf Pro MDM
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E5ECE5] dark:border-[#233E3B] text-xs">
                      <div>
                        <span className="text-[10px] font-mono text-[#708681] uppercase">Logistics Courier</span>
                        <p className="font-bold text-[#17333A] dark:text-white mt-0.5">
                          {selectedHire.hardware.carrier}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-[#708681] uppercase">Air Waybill / Tracking #</span>
                        <p className="font-bold font-mono text-[#197D74] mt-0.5 flex items-center space-x-1">
                          <span>{selectedHire.hardware.trackingId}</span>
                          <ExternalLink className="w-3 h-3" />
                        </p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#FAF9F5] dark:bg-[#162728] border border-[#E5ECE5] dark:border-[#233E3B] text-xs flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Truck className="w-4 h-4 text-[#197D74]" />
                        <span className="font-medium text-[#17333A] dark:text-slate-200">
                          {selectedHire.hardware.status}
                        </span>
                      </div>
                      <button
                        onClick={simulateScan}
                        className="text-[11px] font-bold text-[#197D74] hover:underline"
                      >
                        Check Telemetry
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: KYC & Statutory Verification */}
              {activeTab === 'kyc' && (
                <div className="space-y-3">
                  {[
                    { label: 'Aadhaar / National ID Verification', status: 'VERIFIED', provider: 'UIDAI API Sandbox', date: '25 Nov 2026' },
                    { label: 'Permanent Account Number (PAN)', status: 'VERIFIED', provider: 'NSDL Tax Verification', date: '25 Nov 2026' },
                    { label: 'EPFO Statutory Form 11 Declaration', status: 'VERIFIED', provider: 'Internal EPFO Engine', date: '25 Nov 2026' },
                    { label: 'Prior Employment Relieving Letters', status: 'VERIFIED', provider: 'HR Background Guard', date: '24 Nov 2026' },
                    { label: 'Proprietary IP & Non-Disclosure (NDA)', status: 'SIGNED', provider: 'DocuSign Enterprise', date: '24 Nov 2026' },
                  ].map((doc, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white dark:bg-[#111e1f] border border-[#DCE3DC] dark:border-[#233E3B] flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center space-x-2.5">
                        <ShieldCheck className="w-4 h-4 text-[#197D74]" />
                        <div>
                          <p className="font-bold text-[#17333A] dark:text-white">{doc.label}</p>
                          <p className="text-[10px] text-[#708681] font-mono">{doc.provider} · Verified on {doc.date}</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold">
                        {doc.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 4: Buddy & Day 1 Schedule */}
              {activeTab === 'schedule' && (
                <div className="space-y-4">
                  {/* Buddy Card */}
                  <div className="p-4 rounded-xl bg-white dark:bg-[#111e1f] border border-[#DCE3DC] dark:border-[#233E3B] flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-[#197D74] text-[#bef264] font-bold flex items-center justify-center font-hero">
                        {selectedHire.buddy.name[0]}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#17333A] dark:text-white">
                          {selectedHire.buddy.name}
                        </p>
                        <p className="text-[11px] text-[#708681]">{selectedHire.buddy.role} · Designated Buddy</p>
                      </div>
                    </div>
                    <button
                      onClick={() => triggerToast(`Buddy ping sent to ${selectedHire.buddy.name} via Slack!`)}
                      className="px-3 py-1.5 rounded-lg bg-[#197D74] hover:bg-[#14665F] text-white text-xs font-bold transition flex items-center space-x-1"
                    >
                      <Send className="w-3 h-3" />
                      <span>Ping Buddy</span>
                    </button>
                  </div>

                  {/* Day 1 Orientation Itinerary */}
                  <div className="p-4 rounded-xl bg-white dark:bg-[#111e1f] border border-[#DCE3DC] dark:border-[#233E3B] space-y-2.5">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#17333A] dark:text-white">
                      Day 1 Induction Itinerary (09:00 AM - 05:00 PM)
                    </span>

                    <div className="space-y-2 text-xs divide-y divide-[#E5ECE5] dark:divide-[#233E3B]">
                      <div className="pt-2 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-[#17333A] dark:text-white">09:00 AM · HR Welcome & Badge Pickup</p>
                          <p className="text-[11px] text-[#708681]">Ground Floor Reception · Host: HR Operations</p>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono">HQ Main Tower</span>
                      </div>

                      <div className="pt-2 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-[#17333A] dark:text-white">10:30 AM · IT Zero-Touch Key Exchange & YubiKey</p>
                          <p className="text-[11px] text-[#708681]">IT Helpdesk Bay 3 · Host: Security Ops</p>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono">Hardware Lab</span>
                      </div>

                      <div className="pt-2 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-[#17333A] dark:text-white">01:00 PM · Team Welcome Lunch with Sarah Jenkins</p>
                          <p className="text-[11px] text-[#708681]">Executive Cafeteria</p>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold">Confirmed</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
