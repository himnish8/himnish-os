'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useSystemMode } from '@/components/system/ModeProvider';
import { Terminal as TerminalIcon, X } from 'lucide-react';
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

export function TerminalDrawer() {
  const { isTerminalOpen, setTerminalOpen, toggleMode, toggleXRay } = useSystemMode();
  const [inputVal, setInputVal] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      type: 'system',
      text: 'HIMNISH.OS Interactive CLI [v1.2.0]\nType "help" to view supported commands or press TAB for autocomplete.',
    },
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isTerminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isTerminalOpen]);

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
          text: `HIMNISH.OS SYSTEM STATUS:
• Environment: Production Ready (Next.js 15 App Router + React 19)
• Primary Systems: 4 Verified (01. ProctorSync, 02. WealthWise, 03. Smart IoT Dustbin, 04. TrackMyWallet)
• Security: Fail-Closed Server RBAC & 4-Tier MFA Cascade (WebAuthn / Passkeys + TOTP)
• Architecture: Layered Modular Engineering (Validator → Repo → Service → API → UI)
• Build: v1.3.0-VERIFIED`,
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
        setTimeout(() => {
          setTerminalOpen(false);
          router.push('/work/proctorsync');
        }, 300);
        return;
      }
      if (target === 'wealthwise' || target === 'wealth' || target === '02') {
        setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to WealthWise Case Study...' }]);
        setTimeout(() => {
          setTerminalOpen(false);
          router.push('/work/wealthwise');
        }, 300);
        return;
      }
      if (target === 'iot' || target === 'dustbin' || target === 'smart-iot-dustbin' || target === '03') {
        setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to Smart IoT Dustbin Case Study...' }]);
        setTimeout(() => {
          setTerminalOpen(false);
          router.push('/work/smart-iot-dustbin');
        }, 300);
        return;
      }
      if (target === 'trackmywallet' || target === 'track' || target === 'wallet' || target === '04') {
        setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to TrackMyWallet Case Study...' }]);
        setTimeout(() => {
          setTerminalOpen(false);
          router.push('/work/trackmywallet');
        }, 300);
        return;
      }
      if (target === 'himnish-os' || target === 'portfolio' || target === 'os' || target === '05') {
        setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to HIMNISH.OS Case Study...' }]);
        setTimeout(() => {
          setTerminalOpen(false);
          router.push('/work/himnish-os');
        }, 300);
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
      setTimeout(() => {
        setTerminalOpen(false);
        router.push('/lab');
      }, 300);
      return;
    }

    if (trimmed === 'about') {
      setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to About Himnish...' }]);
      setTimeout(() => {
        setTerminalOpen(false);
        router.push('/about');
      }, 300);
      return;
    }

    if (trimmed === 'resume') {
      setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to Engineering Resume...' }]);
      setTimeout(() => {
        setTerminalOpen(false);
        router.push('/resume');
      }, 300);
      return;
    }

    if (trimmed === 'contact') {
      setLogs((prev) => [...prev, { type: 'system', text: 'Navigating to Contact form...' }]);
      setTimeout(() => {
        setTerminalOpen(false);
        router.push('/contact');
      }, 300);
      return;
    }

    if (trimmed === 'recruiter') {
      toggleMode();
      setLogs((prev) => [...prev, { type: 'system', text: 'Toggled Recruiter Quick View Mode.' }]);
      return;
    }

    if (trimmed === 'xray') {
      toggleXRay();
      setLogs((prev) => [...prev, { type: 'system', text: 'Toggled Architecture Component X-Ray Mode.' }]);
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

    if (e.key === 'Escape') {
      e.preventDefault();
      setTerminalOpen(false);
    }
  };

  if (!isTerminalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-background/80 backdrop-blur-md animate-in fade-in duration-150 font-mono">
      <div className="w-full sm:max-w-3xl h-[80vh] sm:h-[540px] bg-[#05070a] border border-surface-border rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0a0e14] border-b border-surface-border select-none">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 cursor-pointer" onClick={() => setTerminalOpen(false)} />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 cursor-pointer" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 cursor-pointer" />
            </div>
            <div className="text-xs font-bold text-foreground/80 flex items-center gap-1.5 ml-2">
              <TerminalIcon className="w-3.5 h-3.5 text-brand-400" />
              <span>visitor@himnish: ~ (HIMNISH.OS CLI)</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-foreground/40">
            <span className="hidden sm:inline">Press ESC to exit</span>
            <button
              onClick={() => setTerminalOpen(false)}
              className="p-1 text-foreground/50 hover:text-foreground rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Logs Window */}
        <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-2 text-xs">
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

        {/* Input Bar */}
        <div className="px-4 py-3 bg-[#0a0e14] border-t border-surface-border flex items-center gap-2">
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
          <div className="hidden sm:flex items-center gap-1 text-[10px] text-foreground/40">
            <kbd className="px-1.5 py-0.5 rounded bg-surface-card border border-surface-border">TAB</kbd>
            <span>complete</span>
          </div>
        </div>
      </div>
    </div>
  );
}
