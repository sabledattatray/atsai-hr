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
  CalendarCheck,
  Award,
  DollarSign,
  FileCheck2,
  Briefcase,
} from 'lucide-react';

export interface TrackingStep {
  id: number;
  title: string;
  subtitle: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'PENDING';
  timestamp?: string;
  actor?: string;
}

export interface NewHire {
  id: string;
  trackingNumber: string;
  name: string;
  role: string;
  department: string;
  joinDate: string;
  etaDays: number;
  currentStage: string;
  overallProgress: number;
  interviewScore: { panel: string; rating: number; result: string; date: string };
  compensation: { ctc: string; fixed: string; bonus: string; status: string };
  buddy: { name: string; role: string; email: string };
  hardware: { item: string; serial: string; carrier: string; trackingId: string; status: string };
  steps: TrackingStep[];
  liveEvents: { id: string; time: string; text: string; actor: string; type: 'success' | 'info' | 'warn' }[];
}

const INITIAL_HIRES: NewHire[] = [
  {
    id: 'HIRE-01',
    trackingNumber: 'TRK-HR-2026-9041',
    name: 'Elena Rostova',
    role: 'Lead UX Researcher',
    department: 'Product & Design',
    joinDate: '01 Dec 2026',
    etaDays: 3,
    currentStage: 'Joining & Pre-Boarding',
    overallProgress: 83,
    interviewScore: { panel: 'Design Bar Raiser + CPO', rating: 4.9, result: 'Unanimous Hire', date: '18 Nov 2026' },
    compensation: { ctc: '$165,000 / yr', fixed: '$145,000', bonus: '$20,000 Joining', status: 'Offer Counter-Signed' },
    buddy: { name: 'Sarah Jenkins', role: 'Head of Research', email: 's.jenkins@nexora.internal' },
    hardware: {
      item: 'MacBook Pro 16" (M3 Max, 36GB)',
      serial: 'C02G9941MD6R',
      carrier: 'BlueDart Express',
      trackingId: 'BD-884910294',
      status: 'In Transit · ETA Tomorrow 11:30 AM',
    },
    steps: [
      { id: 1, title: 'Interview Scheduled', subtitle: 'Technical & design portfolio panel completed', status: 'COMPLETED', timestamp: '18 Nov 10:00 AM', actor: 'ATS Automation' },
      { id: 2, title: 'Selection', subtitle: 'Hiring committee & VP approval unanimous', status: 'COMPLETED', timestamp: '20 Nov 03:30 PM', actor: 'Hiring Committee' },
      { id: 3, title: 'Offer Released', subtitle: 'Formal compensation package issued with CTC breakdown', status: 'COMPLETED', timestamp: '22 Nov 11:15 AM', actor: 'HR Operations' },
      { id: 4, title: 'Offer Accepted', subtitle: 'Digitally signed via DocuSign with legal timestamp', status: 'COMPLETED', timestamp: '24 Nov 09:14 AM', actor: 'Elena Rostova' },
      { id: 5, title: 'Joining', subtitle: 'KYC verified & hardware out for delivery', status: 'IN_PROGRESS', timestamp: '27 Nov 10:45 AM', actor: 'IT Asset Ops' },
      { id: 6, title: 'Induction', subtitle: 'Day 1 welcome briefing, badge issuing & buddy pairing', status: 'PENDING', timestamp: '01 Dec 09:00 AM', actor: 'Sarah Jenkins (Buddy)' },
    ],
    liveEvents: [
      { id: 'E1', time: '14 mins ago', text: 'BlueDart logistics courier scanned package at Central Sorting Hub (AWB: BD-884910294)', actor: 'BlueDart Telemetry', type: 'info' },
      { id: 'E2', time: '2 hours ago', text: 'Statutory compliance verification passed with EPFO / ESIC pre-check match', actor: 'Compliance AI Guard', type: 'success' },
      { id: 'E3', time: '24 Nov 09:14 AM', text: 'Offer Letter counter-signed by candidate. Pre-boarding journey initiated', actor: 'DocuSign System', type: 'success' },
      { id: 'E4', time: '22 Nov 11:15 AM', text: 'Official Offer Letter package released to candidate email', actor: 'HR Talent Ops', type: 'info' },
      { id: 'E5', time: '20 Nov 03:30 PM', text: 'Selection confirmed after final Bar Raiser round (Score: 4.9/5.0)', actor: 'Hiring Committee', type: 'success' },
      { id: 'E6', time: '18 Nov 10:00 AM', text: 'Panel interview completed and scorecard submitted', actor: 'Panel Lead', type: 'info' },
    ],
  },
  {
    id: 'HIRE-02',
    trackingNumber: 'TRK-HR-2026-9042',
    name: 'Devon Vance',
    role: 'DevOps Specialist',
    department: 'Cloud Infrastructure',
    joinDate: '05 Dec 2026',
    etaDays: 7,
    currentStage: 'Offer Accepted',
    overallProgress: 66,
    interviewScore: { panel: 'Architecture Panel + Head of Infra', rating: 4.8, result: 'Strong Hire', date: '21 Nov 2026' },
    compensation: { ctc: '$140,000 / yr', fixed: '$125,000', bonus: '$15,000 Joining', status: 'Offer Counter-Signed' },
    buddy: { name: 'Rajesh Kumar', role: 'Staff SRE', email: 'r.kumar@nexora.internal' },
    hardware: {
      item: 'ThinkPad P1 Gen 6 (64GB RAM)',
      serial: 'L139048-TP-01',
      carrier: 'Delhivery Surface',
      trackingId: 'DLV-49910283',
      status: 'Hardware Allocated · Preparing Dispatch',
    },
    steps: [
      { id: 1, title: 'Interview Scheduled', subtitle: 'Hands-on Kubernetes live debugging completed', status: 'COMPLETED', timestamp: '21 Nov 02:00 PM', actor: 'ATS Automation' },
      { id: 2, title: 'Selection', subtitle: 'Engineering bar approved with high rating', status: 'COMPLETED', timestamp: '23 Nov 05:00 PM', actor: 'VP of Engineering' },
      { id: 3, title: 'Offer Released', subtitle: 'Compensation approved and letter released', status: 'COMPLETED', timestamp: '25 Nov 10:00 AM', actor: 'HR Talent Ops' },
      { id: 4, title: 'Offer Accepted', subtitle: 'Accepted joining date 05 Dec 2026', status: 'IN_PROGRESS', timestamp: '27 Nov 11:30 AM', actor: 'Devon Vance' },
      { id: 5, title: 'Joining', subtitle: 'Awaiting background verification documents', status: 'PENDING', timestamp: 'Scheduled', actor: 'IT & Compliance' },
      { id: 6, title: 'Induction', subtitle: 'Architecture walkthrough with SRE team', status: 'PENDING', timestamp: '05 Dec 10:00 AM', actor: 'Rajesh Kumar' },
    ],
    liveEvents: [
      { id: 'E10', time: '1 hour ago', text: 'Candidate signed electronic acceptance letter. Document KYC forms opened', actor: 'DocuSign System', type: 'success' },
      { id: 'E11', time: '25 Nov 10:00 AM', text: 'Offer Letter package released with standard ESOP grant addendum', actor: 'HR Talent Ops', type: 'info' },
      { id: 'E12', time: '23 Nov 05:00 PM', text: 'Candidate selected for hire by Infrastructure Leadership', actor: 'VP Engineering', type: 'success' },
    ],
  },
  {
    id: 'HIRE-03',
    trackingNumber: 'TRK-HR-2026-9043',
    name: 'Sunita Rao',
    role: 'QA Automation Lead',
    department: 'Quality Engineering',
    joinDate: '15 Dec 2026',
    etaDays: 17,
    currentStage: 'Offer Released',
    overallProgress: 50,
    interviewScore: { panel: 'QA Engineering + SDET Lead', rating: 4.7, result: 'Hire Approved', date: '25 Nov 2026' },
    compensation: { ctc: '$135,000 / yr', fixed: '$120,000', bonus: '$15,000 Joining', status: 'Offer Released · Awaiting Sign' },
    buddy: { name: 'Priya Sharma', role: 'Engineering Director', email: 'p.sharma@nexora.internal' },
    hardware: {
      item: 'MacBook Pro 14" (M3 Pro)',
      serial: 'Pending Provisioning',
      carrier: 'Pending Allocation',
      trackingId: 'N/A',
      status: 'Procurement Request Queued',
    },
    steps: [
      { id: 1, title: 'Interview Scheduled', subtitle: 'Automation framework design round completed', status: 'COMPLETED', timestamp: '25 Nov 11:00 AM', actor: 'ATS Automation' },
      { id: 2, title: 'Selection', subtitle: 'Feedback score 4.7/5.0 approved by leadership', status: 'COMPLETED', timestamp: '26 Nov 04:00 PM', actor: 'Hiring Committee' },
      { id: 3, title: 'Offer Released', subtitle: 'Official offer letter dispatched via email', status: 'IN_PROGRESS', timestamp: '28 Nov 09:00 AM', actor: 'HR Operations' },
      { id: 4, title: 'Offer Accepted', subtitle: 'Awaiting candidate digital signature', status: 'PENDING', timestamp: 'Pending', actor: 'Sunita Rao' },
      { id: 5, title: 'Joining', subtitle: 'Hardware & background check queue', status: 'PENDING', timestamp: 'Pending', actor: 'IT Asset Ops' },
      { id: 6, title: 'Induction', subtitle: 'QA Chapter Welcome & sprint onboarding', status: 'PENDING', timestamp: '15 Dec 09:30 AM', actor: 'Priya Sharma' },
    ],
    liveEvents: [
      { id: 'E20', time: '2 hours ago', text: 'Offer Letter dispatched via email with secure candidate portal tracking URL', actor: 'HR Operations', type: 'info' },
      { id: 'E21', time: '26 Nov 04:00 PM', text: 'Selection confirmed after final leadership review', actor: 'Hiring Committee', type: 'success' },
    ],
  },
  {
    id: 'HIRE-04',
    trackingNumber: 'TRK-HR-2026-9044',
    name: 'Marcus Chen',
    role: 'Senior Backend Engineer',
    department: 'Core Platform',
    joinDate: '20 Dec 2026',
    etaDays: 22,
    currentStage: 'Selection',
    overallProgress: 33,
    interviewScore: { panel: 'Distributed Systems Panel', rating: 4.9, result: 'Top Candidate', date: '27 Nov 2026' },
    compensation: { ctc: '$160,000 / yr', fixed: '$140,000', bonus: '$20,000', status: 'Comp Review In Progress' },
    buddy: { name: 'Adam King', role: 'Staff Engineer', email: 'a.king@nexora.internal' },
    hardware: {
      item: 'MacBook Pro 16" (M3 Max)',
      serial: 'Pending Provisioning',
      carrier: 'Pending Allocation',
      trackingId: 'N/A',
      status: 'Inventory Reserved',
    },
    steps: [
      { id: 1, title: 'Interview Scheduled', subtitle: 'High-scale concurrency interview completed', status: 'COMPLETED', timestamp: '27 Nov 03:00 PM', actor: 'Panel Lead' },
      { id: 2, title: 'Selection', subtitle: 'Compensation benchmarking and offer approval', status: 'IN_PROGRESS', timestamp: '28 Nov 11:30 AM', actor: 'Compensation Committee' },
      { id: 3, title: 'Offer Released', subtitle: 'Formal offer letter generation', status: 'PENDING', timestamp: 'Pending', actor: 'HR Operations' },
      { id: 4, title: 'Offer Accepted', subtitle: 'Digital counter-signature', status: 'PENDING', timestamp: 'Pending', actor: 'Marcus Chen' },
      { id: 5, title: 'Joining', subtitle: 'Pre-boarding & asset allocation', status: 'PENDING', timestamp: 'Pending', actor: 'IT Asset Ops' },
      { id: 6, title: 'Induction', subtitle: 'Microservices architecture deep dive', status: 'PENDING', timestamp: '20 Dec 09:00 AM', actor: 'Adam King' },
    ],
    liveEvents: [
      { id: 'E30', time: '1 hour ago', text: 'Compensation committee approved tier-1 engineering package ($160K CTC)', actor: 'Compensation Committee', type: 'success' },
      { id: 'E31', time: 'Yesterday 03:00 PM', text: 'System design interview concluded with unanimous strong hire score', actor: 'Interview Panel', type: 'info' },
    ],
  },
  {
    id: 'HIRE-05',
    trackingNumber: 'TRK-HR-2026-9045',
    name: 'Aanya Patel',
    role: 'Product Analyst',
    department: 'Data Intelligence',
    joinDate: '02 Jan 2027',
    etaDays: 35,
    currentStage: 'Interview Scheduled',
    overallProgress: 16,
    interviewScore: { panel: 'Analytics Lead + Product VP', rating: 0, result: 'In Progress Today', date: '28 Nov 2026' },
    compensation: { ctc: '$110,000 / yr', fixed: '$100,000', bonus: '$10,000', status: 'Awaiting Interview Outcome' },
    buddy: { name: 'Peyton Scott', role: 'Lead Data Analyst', email: 'p.scott@nexora.internal' },
    hardware: {
      item: 'MacBook Air M3 (16GB)',
      serial: 'Pending Provisioning',
      carrier: 'Pending Allocation',
      trackingId: 'N/A',
      status: 'Awaiting Selection',
    },
    steps: [
      { id: 1, title: 'Interview Scheduled', subtitle: 'SQL & product case study round today at 04:30 PM', status: 'IN_PROGRESS', timestamp: '28 Nov 04:30 PM', actor: 'ATS Calendar' },
      { id: 2, title: 'Selection', subtitle: 'Panel review and hiring decision', status: 'PENDING', timestamp: 'Pending', actor: 'Hiring Committee' },
      { id: 3, title: 'Offer Released', subtitle: 'Compensation package creation', status: 'PENDING', timestamp: 'Pending', actor: 'HR Operations' },
      { id: 4, title: 'Offer Accepted', subtitle: 'Candidate acceptance', status: 'PENDING', timestamp: 'Pending', actor: 'Aanya Patel' },
      { id: 5, title: 'Joining', subtitle: 'Pre-boarding & background check', status: 'PENDING', timestamp: 'Pending', actor: 'IT Asset Ops' },
      { id: 6, title: 'Induction', subtitle: 'Data stack and telemetry introduction', status: 'PENDING', timestamp: '02 Jan 09:30 AM', actor: 'Peyton Scott' },
    ],
    liveEvents: [
      { id: 'E40', time: '30 mins ago', text: 'Automated SMS & calendar invite reminder sent to candidate for 4:30 PM panel interview', actor: 'ATS Automation', type: 'info' },
      { id: 'E41', time: 'Yesterday 09:00 AM', text: 'Candidate confirmed interview availability for final product panel', actor: 'Aanya Patel', type: 'info' },
    ],
  },
];

export default function OnboardingPage() {
  const [hires, setHires] = useState<NewHire[]>(INITIAL_HIRES);
  const [selectedId, setSelectedId] = useState<string>('HIRE-01');
  const [activeTab, setActiveTab] = useState<'timeline' | 'interview' | 'offer' | 'joining' | 'induction'>('timeline');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [livePulseTime, setLivePulseTime] = useState<string>('16:28:40');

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

  // Real-time Action: Advance to Next Stage
  const advanceStep = () => {
    let advancedStageTitle = 'Next Stage';
    setHires((prev) =>
      prev.map((h) => {
        if (h.id !== selectedHire.id) return h;
        const nextSteps = h.steps.map((s) => ({ ...s }));
        const inProgressIdx = nextSteps.findIndex((s) => s.status === 'IN_PROGRESS');
        if (inProgressIdx !== -1) {
          nextSteps[inProgressIdx].status = 'COMPLETED';
          nextSteps[inProgressIdx].timestamp = 'Completed just now';
          if (inProgressIdx + 1 < nextSteps.length) {
            nextSteps[inProgressIdx + 1].status = 'IN_PROGRESS';
            nextSteps[inProgressIdx + 1].timestamp = 'Active now';
            advancedStageTitle = nextSteps[inProgressIdx + 1].title;
          } else {
            advancedStageTitle = 'Induction Completed';
          }
        }
        const completedCount = nextSteps.filter((s) => s.status === 'COMPLETED').length;
        const newProgress = Math.round((completedCount / nextSteps.length) * 100);

        const newCurrentStage = nextSteps.find((s) => s.status === 'IN_PROGRESS')?.title || 'Induction Completed';

        const newEvent = {
          id: `E-${Date.now()}`,
          time: 'Just now',
          text: `Stage transition: Candidate advanced from "${nextSteps[inProgressIdx]?.title}" to "${newCurrentStage}".`,
          actor: 'HR Live Workflow Engine',
          type: 'success' as const,
        };

        return {
          ...h,
          steps: nextSteps,
          overallProgress: newProgress,
          currentStage: newCurrentStage,
          liveEvents: [newEvent, ...h.liveEvents],
        };
      })
    );
    setTimeout(() => {
      triggerToast(`Candidate advanced to "${advancedStageTitle}" in real time!`);
    }, 50);
  };

  // Real-time Action: Quick Telemetry Ping
  const simulateLiveEvent = () => {
    const eventMessages = [
      'Candidate opened offer letter view via secure browser session',
      'Background check agency completed criminal & previous employer cross-reference',
      'Hardware provisioning ticket updated: Jamf MDM policy applied successfully',
      'Candidate confirmed arrival slot for Day 1 induction orientation',
      'Designated buddy Sarah Jenkins completed orientation kit preparation',
    ];
    const randomMsg = eventMessages[Math.floor(Math.random() * eventMessages.length)];
    const newEvent = {
      id: `EV-${Date.now()}`,
      time: 'Just now',
      text: randomMsg,
      actor: 'Workflow Event Stream',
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
    triggerToast(`Real-time telemetry event received and added to live audit trail.`);
  };

  return (
    <div className="space-y-6 w-full pb-10">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-[#0F172A] text-white border border-[#60A5FA]/40 px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-3 animate-in fade-in slide-in-from-top-2">
          <Sparkles className="w-4 h-4 text-[#60A5FA] animate-spin" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-[#1E293B] border border-[#2563EB] text-[11px] font-mono text-[#60A5FA]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] animate-pulse" />
              <span>Standard Recruitment-to-Induction Radar</span>
            </span>
            <span className="text-xs font-mono text-[#708681]">Sync: {livePulseTime}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-1">
            End-to-End Onboarding Lifecycle Tracker
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Standard 6-stage lifecycle: Interview Scheduled → Selection → Offer Released → Offer Accepted → Joining → Induction.
          </p>
        </div>

        {/* Global Action Controls */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={simulateLiveEvent}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#162728] border border-[#d6ded7] dark:border-[#233e3b] text-xs font-semibold text-[#17333A] dark:text-slate-200 hover:bg-[#F3F2EA] transition flex items-center space-x-1.5 shadow-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Simulate Real-Time Event</span>
          </button>

          <button
            onClick={advanceStep}
            className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition flex items-center space-x-1.5 shadow-sm"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#60A5FA]" />
            <span>Advance Next Stage</span>
          </button>
        </div>
      </div>

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-center text-xs text-[#708681] font-mono">
            <span>ACTIVE PIPELINE TRACKERS</span>
            <span className="text-[#2563EB] font-bold">● 5 Candidates</span>
          </div>
          <div className="my-2">
            <span className="text-3xl font-extrabold font-hero text-[#17333A] dark:text-white">
              {hires.length} Active Hires
            </span>
            <p className="text-xs text-[#708681] font-mono mt-0.5">
              1 Interview · 1 Selection · 1 Offer · 1 Accepted · 1 Joining
            </p>
          </div>
          <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#2563EB] h-full rounded-full" style={{ width: '80%' }} />
          </div>
        </div>

        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-center text-xs text-[#708681] font-mono">
            <span>OFFER ACCEPTANCE RATIO</span>
            <span className="text-[#2563EB] font-bold">100% Win Rate</span>
          </div>
          <div className="my-2">
            <span className="text-3xl font-extrabold font-hero text-[#17333A] dark:text-white">92.4%</span>
            <p className="text-xs text-[#708681] font-mono mt-0.5">Avg turnaround 3.2 days from release</p>
          </div>
          <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#D9A52C] h-full rounded-full" style={{ width: '92.4%' }} />
          </div>
        </div>

        <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-center text-xs text-[#708681] font-mono">
            <span>READY FOR DAY 1</span>
            <span className="text-[#2563EB] font-bold">Zero-Day Productivity</span>
          </div>
          <div className="my-2">
            <span className="text-3xl font-extrabold font-hero text-[#17333A] dark:text-white">
              {hires.filter((h) => h.overallProgress >= 80).length} Ready
            </span>
            <p className="text-xs text-[#708681] font-mono mt-0.5">Laptop in courier · Buddy paired</p>
          </div>
          <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#2563EB] h-full rounded-full" style={{ width: '88%' }} />
          </div>
        </div>
      </div>

      {/* Main Tracking Console: Left Candidate Roster + Right Live 6-Stage Tracking Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Side (4 Cols): Candidates in Pipeline */}
        <div className="lg:col-span-4 bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#E5ECE5] dark:border-[#233E3B]">
            <h3 className="text-sm font-bold font-hero text-[#17333A] dark:text-white">
              Candidate Pipeline ({hires.length})
            </h3>
            <span className="text-[11px] font-mono text-[#708681]">Select Candidate</span>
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
                      ? 'bg-white dark:bg-[#111e1f] border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-sm'
                      : 'bg-[#F5F5EF]/60 dark:bg-[#1a2f30]/40 border-transparent hover:border-[#DCE3DC] hover:bg-white'
                  }`}
                >
                  {/* Left Accent indicator for active */}
                  {isSelected && (
                    <span className="absolute left-0 top-3 bottom-3 w-1 rounded-r bg-[#2563EB]" />
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-[#17333A] dark:text-white flex items-center space-x-1.5">
                        <span>{hire.name}</span>
                        {hire.overallProgress === 100 && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                        )}
                      </p>
                      <p className="text-[11px] text-[#708681]">{hire.role}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded font-mono text-[10px] font-bold bg-[#1E293B]/10 text-[#2563EB]">
                      {hire.overallProgress}%
                    </span>
                  </div>

                  {/* Current Active Stage Badge */}
                  <div className="mt-2 flex items-center justify-between text-[10px] font-mono">
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                      {hire.currentStage}
                    </span>
                    <span className="text-[#708681]">Day 1: {hire.joinDate}</span>
                  </div>

                  {/* Progress Line */}
                  <div className="w-full bg-[#E5ECE5] dark:bg-[#1F3A38] h-1 rounded-full overflow-hidden mt-2">
                    <div
                      className="bg-[#2563EB] h-full rounded-full transition-all duration-300"
                      style={{ width: `${hire.overallProgress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side (8 Cols): Standard 6-Stage Tracking Stepper & Detail Views */}
        <div className="lg:col-span-8 space-y-5">
          {/* Main Tracking Hero Card */}
          <div className="bg-[#FAF9F5] dark:bg-[#162728] border border-[#DCE3DC] dark:border-[#233E3B] rounded-2xl overflow-hidden shadow-xs">
            {/* Dark Forest Header with Live Stepper */}
            <div className="bg-[#0B132B] text-white p-5 sm:p-6 border-b border-[#1E3A8A] relative">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-[#1E293B] border border-[#2563EB] text-[10px] font-mono text-[#60A5FA]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] animate-pulse" />
                      <span>STAGE: {selectedHire.currentStage.toUpperCase()}</span>
                    </span>
                    <span className="text-[11px] font-mono text-slate-300">
                      ID: {selectedHire.trackingNumber}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black font-hero tracking-tight text-white flex items-center space-x-2">
                    <span>{selectedHire.name}</span>
                    <span className="text-xs font-normal text-slate-300 font-mono">
                      · {selectedHire.role}
                    </span>
                  </h2>

                  <p className="text-xs text-blue-300 font-mono">
                    Department: <span className="font-bold">{selectedHire.department}</span>
                  </p>
                </div>

                {/* Right Tracking Meta */}
                <div className="text-left sm:text-right font-mono">
                  <p className="text-[10px] text-slate-400 uppercase">Target Day 1 Joining</p>
                  <p className="text-lg font-extrabold text-[#60A5FA] font-hero">{selectedHire.joinDate}</p>
                  <p className="text-[11px] text-slate-300">
                    {selectedHire.etaDays > 0 ? `In ${selectedHire.etaDays} business days` : 'Ready for Induction'}
                  </p>
                </div>
              </div>

              {/* Standard 6-Stage Tracking Stepper (Interview -> Selection -> Offer Released -> Offer Accepted -> Joining -> Induction) */}
              <div className="mt-8 pt-4 border-t border-[#1a3d3e]">
                <div className="relative">
                  {/* Connecting Horizontal Line */}
                  <div className="absolute top-4 left-6 right-6 h-1 bg-[#1a3d3e] z-0 hidden sm:block" />
                  <div
                    className="absolute top-4 left-6 h-1 bg-[#60A5FA] z-0 hidden sm:block transition-all duration-500"
                    style={{
                      width: `${
                        (selectedHire.steps.filter((s) => s.status === 'COMPLETED').length /
                          (selectedHire.steps.length - 1)) *
                        90
                      }%`,
                    }}
                  />

                  {/* 6 Milestone Nodes */}
                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 relative z-10">
                    {selectedHire.steps.map((step, idx) => {
                      const isDone = step.status === 'COMPLETED';
                      const isCurrent = step.status === 'IN_PROGRESS';
                      return (
                        <div key={step.id} className="flex flex-col sm:items-center text-left sm:text-center group">
                          {/* Circle Node */}
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all mb-2 ${
                              isDone
                                ? 'bg-[#60A5FA] text-slate-950 ring-4 ring-[#60A5FA]/20 shadow-md'
                                : isCurrent
                                ? 'bg-[#2563EB] text-white ring-4 ring-[#2563EB]/40 animate-pulse'
                                : 'bg-[#1E293B] text-slate-400 border border-[#2563EB]'
                            }`}
                          >
                            {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : idx + 1}
                          </div>

                          <p
                            className={`text-xs font-bold leading-tight ${
                              isCurrent
                                ? 'text-[#60A5FA]'
                                : isDone
                                ? 'text-white'
                                : 'text-slate-400'
                            }`}
                          >
                            {step.title}
                          </p>

                          <p className="text-[10px] text-slate-400 font-mono mt-0.5 line-clamp-1">
                            {step.timestamp || 'Pending'}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-Tabs for the 6 Stages & Real-Time Telemetry */}
            <div className="flex border-b border-[#E5ECE5] dark:border-[#233E3B] bg-[#F5F5EF]/50 dark:bg-[#1a2f30]/30 px-5 text-xs font-semibold overflow-x-auto">
              <button
                onClick={() => setActiveTab('timeline')}
                className={`py-3 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
                  activeTab === 'timeline'
                    ? 'border-[#2563EB] text-[#2563EB] font-bold'
                    : 'border-transparent text-[#708681] hover:text-[#17333A]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Live Event Stream</span>
              </button>

              <button
                onClick={() => setActiveTab('interview')}
                className={`py-3 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
                  activeTab === 'interview'
                    ? 'border-[#2563EB] text-[#2563EB] font-bold'
                    : 'border-transparent text-[#708681] hover:text-[#17333A]'
                }`}
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                <span>Interview & Selection</span>
              </button>

              <button
                onClick={() => setActiveTab('offer')}
                className={`py-3 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
                  activeTab === 'offer'
                    ? 'border-[#2563EB] text-[#2563EB] font-bold'
                    : 'border-transparent text-[#708681] hover:text-[#17333A]'
                }`}
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Offer & Counter-Signature</span>
              </button>

              <button
                onClick={() => setActiveTab('joining')}
                className={`py-3 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
                  activeTab === 'joining'
                    ? 'border-[#2563EB] text-[#2563EB] font-bold'
                    : 'border-transparent text-[#708681] hover:text-[#17333A]'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Joining & Hardware Courier</span>
              </button>

              <button
                onClick={() => setActiveTab('induction')}
                className={`py-3 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
                  activeTab === 'induction'
                    ? 'border-[#2563EB] text-[#2563EB] font-bold'
                    : 'border-transparent text-[#708681] hover:text-[#17333A]'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Induction & Buddy Pairing</span>
              </button>
            </div>

            {/* Tab Body Contents */}
            <div className="p-5 sm:p-6">
              {/* Tab 1: Live Event Stream */}
              {activeTab === 'timeline' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-[#E5ECE5] dark:border-[#233E3B]">
                    <span className="text-xs font-mono font-bold text-[#17333A] dark:text-white uppercase tracking-wider">
                      Immutable Real-Time Audit Trail
                    </span>
                    <span className="text-[11px] font-mono text-[#2563EB] dark:text-[#60A5FA]">
                      ● Live Socket Sync
                    </span>
                  </div>

                  <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E5ECE5] dark:before:bg-[#233E3B]">
                    {selectedHire.liveEvents.map((event) => (
                      <div key={event.id} className="relative group">
                        <div
                          className={`absolute -left-6 top-1 w-3 h-3 rounded-full border-2 border-white dark:border-[#162728] ${
                            event.type === 'success'
                              ? 'bg-[#2563EB]'
                              : event.type === 'warn'
                              ? 'bg-amber-500'
                              : 'bg-indigo-600'
                          }`}
                        />
                        <div className="bg-white dark:bg-[#111e1f] p-3 rounded-xl border border-[#DCE3DC] dark:border-[#233E3B] shadow-xs">
                          <div className="flex justify-between items-center text-[10px] font-mono text-[#708681] mb-1">
                            <span className="font-bold text-[#2563EB]">{event.actor}</span>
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

              {/* Tab 2: Interview & Selection */}
              {activeTab === 'interview' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white dark:bg-[#111e1f] border border-[#DCE3DC] dark:border-[#233E3B] space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#17333A] dark:text-white">
                          Evaluation Scorecard & Panel Recommendation
                        </p>
                        <p className="text-[11px] font-mono text-[#708681]">
                          Conducted: {selectedHire.interviewScore.date} · Panel: {selectedHire.interviewScore.panel}
                        </p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-mono font-bold">
                        {selectedHire.interviewScore.result}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#E5ECE5] dark:border-[#233E3B] text-xs">
                      <div>
                        <span className="text-[10px] font-mono text-[#708681] uppercase">Interview Score</span>
                        <p className="text-base font-extrabold text-[#2563EB] font-hero mt-0.5">
                          {selectedHire.interviewScore.rating > 0 ? `${selectedHire.interviewScore.rating} / 5.0` : 'Pending Score'}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-[#708681] uppercase">Technical Bar</span>
                        <p className="font-bold text-[#17333A] dark:text-white mt-0.5">Exceeds Senior Level</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-[#708681] uppercase">Cultural Fit</span>
                        <p className="font-bold text-[#17333A] dark:text-white mt-0.5">Strong Alignment</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Offer & Counter-Signature */}
              {activeTab === 'offer' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white dark:bg-[#111e1f] border border-[#DCE3DC] dark:border-[#233E3B] space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#17333A] dark:text-white">
                          Executive Compensation & CTC Breakdown
                        </p>
                        <p className="text-[11px] font-mono text-[#708681]">
                          Status: <span className="text-[#2563EB] font-bold">{selectedHire.compensation.status}</span>
                        </p>
                      </div>
                      <button
                        onClick={() => triggerToast(`Offer letter PDF downloaded for ${selectedHire.name}`)}
                        className="px-3 py-1 rounded-lg bg-[#FAF9F5] border border-[#DCE3DC] text-xs font-bold text-[#2563EB] hover:bg-slate-100"
                      >
                        Download PDF
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#E5ECE5] dark:border-[#233E3B] text-xs">
                      <div>
                        <span className="text-[10px] font-mono text-[#708681] uppercase">Annual CTC</span>
                        <p className="text-lg font-extrabold text-[#17333A] dark:text-white font-hero mt-0.5">
                          {selectedHire.compensation.ctc}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-[#708681] uppercase">Fixed Base</span>
                        <p className="font-bold text-[#17333A] dark:text-white mt-0.5 font-mono">
                          {selectedHire.compensation.fixed}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-[#708681] uppercase">Variable / Signing</span>
                        <p className="font-bold text-[#2563EB] mt-0.5 font-mono">
                          {selectedHire.compensation.bonus}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: Joining & Hardware Courier */}
              {activeTab === 'joining' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white dark:bg-[#111e1f] border border-[#DCE3DC] dark:border-[#233E3B] space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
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
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-mono font-bold">
                        Zero-Touch MDM Configured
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
                        <p className="font-bold font-mono text-[#2563EB] mt-0.5 flex items-center space-x-1">
                          <span>{selectedHire.hardware.trackingId}</span>
                          <ExternalLink className="w-3 h-3" />
                        </p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#FAF9F5] dark:bg-[#162728] border border-[#E5ECE5] dark:border-[#233E3B] text-xs flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Truck className="w-4 h-4 text-[#2563EB]" />
                        <span className="font-medium text-[#17333A] dark:text-slate-200">
                          {selectedHire.hardware.status}
                        </span>
                      </div>
                      <button
                        onClick={simulateLiveEvent}
                        className="text-[11px] font-bold text-[#2563EB] hover:underline"
                      >
                        Refresh GPS Checkpoint
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 5: Induction & Buddy Pairing */}
              {activeTab === 'induction' && (
                <div className="space-y-4">
                  {/* Buddy Card */}
                  <div className="p-4 rounded-xl bg-white dark:bg-[#111e1f] border border-[#DCE3DC] dark:border-[#233E3B] flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-[#2563EB] text-[#60A5FA] font-bold flex items-center justify-center font-hero">
                        {selectedHire.buddy.name[0]}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#17333A] dark:text-white">
                          {selectedHire.buddy.name}
                        </p>
                        <p className="text-[11px] text-[#708681]">
                          {selectedHire.buddy.role} · Designated Onboarding Buddy
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => triggerToast(`Buddy ping sent to ${selectedHire.buddy.name} via Slack!`)}
                      className="px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition flex items-center space-x-1"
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
                          <p className="font-bold text-[#17333A] dark:text-white">09:00 AM · HR Welcome & Security Access Badge</p>
                          <p className="text-[11px] text-[#708681]">Ground Floor Reception · Host: HR Operations</p>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono">Main Lobby</span>
                      </div>

                      <div className="pt-2 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-[#17333A] dark:text-white">10:30 AM · IT Key Provisioning & 2FA Setup</p>
                          <p className="text-[11px] text-[#708681]">IT Helpdesk Bay 3 · Host: Security Ops</p>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono">Hardware Lab</span>
                      </div>

                      <div className="pt-2 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-[#17333A] dark:text-white">01:00 PM · Team Welcome Lunch</p>
                          <p className="text-[11px] text-[#708681]">Executive Cafeteria</p>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-mono font-bold">Confirmed</span>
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
