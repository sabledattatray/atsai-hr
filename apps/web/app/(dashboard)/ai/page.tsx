'use client';

import React, { useState } from 'react';
import { Sparkles, Bot, LineChart, Send, CheckCircle2, TrendingUp, Lightbulb } from 'lucide-react';
import { StatCard } from '../../../components/ui/StatCard';

export default function AIPage() {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello Avery! I am your NEXORA AI Workforce & Field Assistant. Ask me anything about today’s dispatch SLA, attendance anomalies, or hiring pipeline analytics.' },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    const userMsg = prompt;
    setMessages(prev => [
      ...prev,
      { role: 'user', text: userMsg },
      { role: 'assistant', text: `Analyzing organization signals for "${userMsg}"... Recommendation: Shift 3 in Indiranagar has 4 pending dispatch tickets that can be resolved 18 minutes faster by reallocating Technician Vikram Singh.` },
    ]);
    setPrompt('');
  };

  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-mono text-[#708681]">Intelligence / AI & Insights</p>
          <h1 className="text-2xl font-extrabold text-[#17333A] dark:text-[#e6f0ed] tracking-tight font-hero mt-0.5">
            AI Assistant & Workforce Insights
          </h1>
          <p className="text-xs text-[#708681] mt-0.5">
            Predictive workforce attrition, automated dispatch optimization, and natural language HR intelligence.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Predictive Accuracy" value="96.4%" description="Dispatch SLA forecast accuracy" progressPercent={96.4} progressColor="bg-[#2563EB]" />
        <StatCard label="Automated Actions" value="142" description="Auto-assigned tickets today" progressPercent={85} progressColor="bg-[#2563EB]" />
        <StatCard label="Insights Generated" value="18" description="Active workforce recommendations" progressPercent={60} progressColor="bg-[#60A5FA]" />
      </div>

      {/* Interactive AI Chat & Insights Terminal */}
      <div className="bg-[#FBFAF6] dark:bg-[#162728] border border-[#D8E0D8] dark:border-[#233e3b] rounded-xl overflow-hidden shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#D8E0D8] dark:border-[#233e3b]">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#60A5FA]" />
            <h3 className="text-sm font-bold text-[#17333A] dark:text-[#e6f0ed] font-hero">Live Operational Copilot</h3>
          </div>
          <span className="text-[10px] font-mono text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded font-bold">ONLINE</span>
        </div>

        <div className="space-y-3 min-h-[220px] max-h-[340px] overflow-y-auto p-3 bg-[#F3F2EA] dark:bg-[#111e1f] rounded-xl text-xs space-y-2.5">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-3 rounded-xl max-w-lg leading-relaxed ${m.role === 'user' ? 'bg-[#2563EB] text-white' : 'bg-white dark:bg-[#1a2f30] text-[#17333A] dark:text-[#e6f0ed] border border-[#D8E0D8] dark:border-[#233e3b]'}`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="flex items-center space-x-2 pt-1">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask AI Copilot: 'Show overtime forecast for North zone' or 'Who is available for shift swap?'"
            className="flex-1 bg-[#F3F2EA] dark:bg-[#111e1f] border border-[#D8E0D8] dark:border-[#233e3b] rounded-lg px-3.5 py-2 text-xs text-[#17333A] dark:text-[#e6f0ed] focus:outline-none focus:border-[#2563EB]"
          />
          <button type="submit" className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition flex items-center space-x-1.5 shadow-sm">
            <Send className="w-3.5 h-3.5" />
            <span>Ask</span>
          </button>
        </form>
      </div>
    </div>
  );
}
