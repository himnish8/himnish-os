'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Folder, FileText, ChevronRight, ChevronDown, Terminal, ArrowRight } from 'lucide-react';

interface FileNode {
  name: string;
  type: 'folder' | 'file';
  path?: string;
  size?: string;
  children?: FileNode[];
}

const FILE_TREE: FileNode[] = [
  {
    name: 'proctorsync',
    type: 'folder',
    children: [
      { name: 'README.md', type: 'file', path: '/work/proctorsync', size: '4.2 KB' },
      { name: 'architecture.spec', type: 'file', path: '/lab?system=proctorsync', size: '12.8 KB' },
      { name: 'rbac-security.matrix', type: 'file', path: '/work/proctorsync', size: '8.4 KB' },
      { name: 'offline-reconciliation.ts', type: 'file', path: '/work/proctorsync', size: '6.1 KB' },
    ],
  },
  {
    name: 'wealthwise',
    type: 'folder',
    children: [
      { name: 'README.md', type: 'file', path: '/work/wealthwise', size: '3.1 KB' },
      { name: 'fixed-point-ledger.ts', type: 'file', path: '/work/wealthwise', size: '5.4 KB' },
      { name: 'portfolio-analytics.spec', type: 'file', path: '/work/wealthwise', size: '7.9 KB' },
    ],
  },
  {
    name: 'smart-iot-dustbin',
    type: 'folder',
    children: [
      { name: 'hardware.firmware', type: 'file', path: '/work/smart-iot-dustbin', size: '9.2 KB' },
      { name: 'yolo-vision-classifier.py', type: 'file', path: '/work/smart-iot-dustbin', size: '14.5 KB' },
      { name: 'mqtt-telemetry.json', type: 'file', path: '/work/smart-iot-dustbin', size: '2.8 KB' },
    ],
  },
  {
    name: 'trackmywallet',
    type: 'folder',
    children: [
      { name: 'README.md', type: 'file', path: '/work/trackmywallet', size: '2.4 KB' },
      { name: 'bilateral-ledger.ts', type: 'file', path: '/work/trackmywallet', size: '4.7 KB' },
    ],
  },
  {
    name: 'himnish-os',
    type: 'folder',
    children: [
      { name: 'README.md', type: 'file', path: '/work/himnish-os', size: '5.1 KB' },
      { name: 'terminal-allowlist-parser.ts', type: 'file', path: '/work/himnish-os', size: '8.3 KB' },
      { name: 'system-workstation.spec', type: 'file', path: '/work/himnish-os', size: '6.9 KB' },
    ],
  },
];

export function ProjectFileSystem() {
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    proctorsync: true,
    wealthwise: true,
    'smart-iot-dustbin': true,
    trackmywallet: true,
    'himnish-os': true,
  });

  const toggleFolder = (name: string) => {
    setOpenFolders((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-4 shadow-xl text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-surface-border text-foreground/50">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-brand-400" />
          <span className="font-bold text-foreground">DIRECTORY: /work</span>
        </div>
        <span className="text-[11px] text-brand-300">4 DIRECTORIES</span>
      </div>

      <div className="space-y-3 pl-2">
        {FILE_TREE.map((folder) => {
          const isOpen = openFolders[folder.name];

          return (
            <div key={folder.name} className="space-y-1.5">
              {/* Folder Row */}
              <div
                onClick={() => toggleFolder(folder.name)}
                className="flex items-center gap-2 text-foreground font-bold cursor-pointer hover:text-brand-400 select-none"
              >
                {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                <Folder className="w-4 h-4 text-brand-400" />
                <span>{folder.name}/</span>
              </div>

              {/* Children Files */}
              {isOpen && folder.children && (
                <div className="pl-6 space-y-1.5 border-l border-surface-border/60 ml-2">
                  {folder.children.map((file) => (
                    <Link
                      key={file.name}
                      href={file.path || '#'}
                      className="flex items-center justify-between p-1.5 rounded-lg hover:bg-surface-card text-foreground/75 hover:text-brand-300 transition-colors group"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{file.name}</span>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-foreground/40 font-mono">
                        <span>{file.size}</span>
                        <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-brand-400" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
