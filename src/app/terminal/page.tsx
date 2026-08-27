'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useSystemMode } from '@/components/system/ModeProvider';
import { Terminal as TerminalIcon, ArrowLeft } from 'lucide-react';
import { projects } from '@/content/projects';

interface LogEntry {
  type: 'input' | 'output' | 'error' | 'system';
  text: string;
}

const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'projects',
  'skills',
  'architecture',
  'contact',
  'resume',
  'clear',
  'theme',
  'whoami',
  'status',
  'recruiter',
  'xray',
  'uname',
  'history',
  'open proctorsync',
  'open wealthwise',
  'open iot',
  'open trackmywallet',
  'open himnish-os',
  'open portfolio',
];

export default function DedicatedTerminalPage() {
  const [inputVal, setInputVal] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      type: 'system',
      text: 'HIMNISH.OS Standalone Terminal Station [v1.2.0]\nType "help" to view supported system commands or press TAB for autocomplete.',
    },
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { toggleMode, toggleXRay } = useSystemMode();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    setLogs((prev) => [...prev, { type: 'input', text: `visitor@himnish:~$ ${cmd}` }]);

    if (trimmed === 'clear') {
      setLogs([]);
      return;
    }

    if (trimmed === 'help') {
      setLogs((prev) => [
        ...prev,
        {
          type: 'output',
          text: `Supported System Commands:
• help           : Show this command menu
• projects       : List all 4 engineered systems
• open <system>  : Navigate directly to system (proctorsync, wealthwise, iot, trackmywallet)
• architecture   : Launch Architecture Lab
• skills         : Inspect technical capabilities
• about          : Read Himnish biography
• resume         : View dual-mode resume
• contact        : Open communication channels
• whoami         : Display active session identity
• status         : Print system telemetry health
• recruiter      : Toggle 60-Second Quick View
• xray           : Toggle Component X-Ray Mode
• theme          : Toggle Dark / Light theme
• clear          : Clear terminal output`,
        },
      ]);
      return;
    }

    if (trimmed === 'whoami') {
      setLogs((prev) => [
        ...prev,
        {
          type: 'output',
          text: 'You are exploring Himnish Wali\'s engineering portfolio.\nPositioning: Engineer · Architect · Builder\nStatement: "I build systems for difficult real-world problems."',
        },
      ]);
      return;
    }

    if (trimmed === 'status') {
      setLogs((prev) => [
        ...prev,
        {
          type: 'output',
          text: `HIMNISH.OS HEALTH REPORT:
• Environment: Production Ready (Next.js 15 App Router)
• Projects: 4 Verified (ProctorSync, WealthWise, Smart IoT, TrackMyWallet)
• Security: Fail-Closed Server RBAC & 4-Tier MFA Cascade
• Telemetry: MQTT / WebSockets Active
• Build: v1.2.0-STABLE`,
        },
      ]);
      return;
    }

    if (trimmed === 'uname') {
      setLogs((prev) => [
        ...prev,
        { type: 'output', text: 'HIMNISH.OS 1.2.0-generic x86_64 Next.js/React19' },
      ]);
      return;
    }

    if (trimmed === 'projects' || trimmed === 'systems') {
      const projList = projects.map((p) => `[${p.number}] ${p.name} (${p.status}) - ${p.tagline}\n    Command: open ${p.slug}`).join('\n\n');
      setLogs((prev) => [
        ...prev,
        {
          type: 'output',
          text: `VERIFIED SYSTEMS CATALOG:\n\n${projList}`,
        },
      ]);
      return;
    }

    if (trimmed.startsWith('open ')) {
      const target = trimmed.replace('open ', '').trim();
      if (target === 'proctorsync' || target === 'proctor' || target === '01') {
        setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to ProctorSync Case Study...' }]);
        setTimeout(() => router.push('/work/proctorsync'), 300);
        return;
      }
      if (target === 'wealthwise' || target === 'wealth' || target === '02') {
        setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to WealthWise Case Study...' }]);
        setTimeout(() => router.push('/work/wealthwise'), 300);
        return;
      }
      if (target === 'iot' || target === 'dustbin' || target === 'smart-iot-dustbin' || target === '03') {
        setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to Smart IoT Dustbin Case Study...' }]);
        setTimeout(() => router.push('/work/smart-iot-dustbin'), 300);
        return;
      }
      if (target === 'trackmywallet' || target === 'track' || target === 'wallet' || target === '04') {
        setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to TrackMyWallet Case Study...' }]);
        setTimeout(() => router.push('/work/trackmywallet'), 300);
        return;
      }
      if (target === 'himnish-os' || target === 'portfolio' || target === 'os' || target === '05') {
        setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to HIMNISH.OS Case Study...' }]);
        setTimeout(() => router.push('/work/himnish-os'), 300);
        return;
      }
      setLogs((prev) => [
        ...prev,
        { type: 'error', text: `System "${target}" not found. Try "open proctorsync", "open wealthwise", "open iot", "open trackmywallet", or "open himnish-os".` },
      ]);
      return;
    }

    if (trimmed === 'architecture' || trimmed === 'lab') {
      setLogs((prev) => [...prev, { type: 'system', text: 'Launching Architecture Lab...' }]);
      setTimeout(() => router.push('/lab'), 300);
      return;
    }

    if (trimmed === 'about') {
      setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to About Himnish...' }]);
      setTimeout(() => router.push('/about'), 300);
      return;
    }

    if (trimmed === 'resume') {
      setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to Engineering Resume...' }]);
      setTimeout(() => router.push('/resume'), 300);
      return;
    }

    if (trimmed === 'contact') {
      setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to Contact form...' }]);
      setTimeout(() => router.push('/contact'), 300);
      return;
    }

    if (trimmed === 'recruiter') {
      toggleMode();
      setLogs((prev) => [...prev, { type: 'system', text: 'Toggled Recruiter Quick View Mode.' }]);
      return;
    }

    if (trimmed === 'xray') {
      toggleXRay();
      setLogs((prev) => [...prev, { type: 'system', text: 'Toggled Component X-Ray Mode.' }]);
      return;
    }

    if (trimmed === 'theme') {
      const isLight = document.documentElement.classList.contains('light');
      document.documentElement.classList.toggle('light', !isLight);
      localStorage.setItem('hw_theme', !isLight ? 'light' : 'dark');
      setLogs((prev) => [...prev, { type: 'system', text: `Theme switched to ${!isLight ? 'LIGHT' : 'DARK'}.` }]);
      return;
    }

    if (trimmed === 'skills' || trimmed === 'capabilities') {
      setLogs((prev) => [
        ...prev,
        {
          type: 'output',
          text: `Core Competencies:
• Enterprise Architecture & Fail-Closed RBAC
• Distributed Systems & Resilient Offline State Sync
• FinTech Sub-Cent Fixed Decimal Arithmetic
• Computer Vision (YOLO) & Embedded IoT Microcontrollers
• TypeScript Strict Mode, Next.js, Node.js, PostgreSQL, Redis`,
        },
      ]);
      return;
    }

    if (trimmed === 'history') {
      setLogs((prev) => [
        ...prev,
        { type: 'output', text: history.slice().reverse().map((h, i) => `${i + 1}  ${h}`).join('\n') || 'No previous history.' },
      ]);
      return;
    }

    setLogs((prev) => [
      ...prev,
      { type: 'error', text: `Command not recognized: "${trimmed}". Type "help" for a list of available commands.` },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const current = inputVal.toLowerCase();
      if (!current) return;
      const match = AVAILABLE_COMMANDS.find((cmd) => cmd.startsWith(current));
      if (match) setInputVal(match);
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(inputVal);
      setInputVal('');
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInputVal(history[nextIdx] || '');
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputVal('');
        return;
      }
      const nextIdx = historyIndex - 1;
      setHistoryIndex(nextIdx);
      setInputVal(history[nextIdx] || '');
      return;
    }
  };

  return (
    <div className="pt-28 pb-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 font-mono">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-foreground/60 hover:text-brand-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit to Home</span>
        </Link>
        <span className="text-[11px] text-emerald-400">HIMNISH.OS CLI READY</span>
      </div>

      <div className="w-full h-[70vh] bg-[#05070a] border border-surface-border rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0a0e14] border-b border-surface-border select-none">
          <div className="flex items-center gap-2">
            <TerminalIcon className="w-4 h-4 text-brand-400" />
            <span className="text-xs font-bold text-foreground">HIMNISH.OS // COMMAND_STATION</span>
          </div>
          <span className="text-[10px] text-foreground/40">Tab to Autocomplete</span>
        </div>

        {/* Logs */}
        <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-2 text-xs">
          {logs.map((log, idx) => (
            <div
              key={idx}
              className={`leading-relaxed whitespace-pre-wrap ${
                log.type === 'input'
                  ? 'text-brand-300 font-semibold'
                  : log.type === 'error'
                  ? 'text-rose-400'
                  : log.type === 'system'
                  ? 'text-cyan-400/90'
                  : 'text-foreground/85'
              }`}
            >
              {log.text}
            </div>
          ))}
        </div>

        {/* Input Line */}
        <div className="px-6 py-4 bg-[#0a0e14] border-t border-surface-border flex items-center gap-2">
          <span className="text-xs text-brand-400 font-bold whitespace-nowrap">
            visitor@himnish:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g. help, projects, open proctorsync, status)..."
            className="flex-1 bg-transparent text-xs text-foreground placeholder-foreground/30 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
