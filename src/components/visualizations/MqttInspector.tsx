'use client';

import React, { useState } from 'react';
import { Radio, ArrowRight, CheckCircle2, Copy, Check } from 'lucide-react';

interface MqttMessage {
  topic: string;
  timestamp: string;
  payload: {
    device: string;
    fill: number;
    temperature: number;
    wasteType: string;
    priority: string;
    battery_mv: number;
  };
}

const DEMO_MESSAGES: MqttMessage[] = [
  {
    topic: 'smartbin/BIN_001/telemetry',
    timestamp: '2026-08-22T22:14:02Z',
    payload: { device: 'BIN_001', fill: 72, temperature: 29.4, wasteType: 'organic', priority: 'medium', battery_mv: 3280 },
  },
  {
    topic: 'smartbin/BIN_001/telemetry',
    timestamp: '2026-08-22T22:13:30Z',
    payload: { device: 'BIN_001', fill: 68, temperature: 29.2, wasteType: 'inorganic', priority: 'medium', battery_mv: 3284 },
  },
  {
    topic: 'smartbin/BIN_002/telemetry',
    timestamp: '2026-08-22T22:12:45Z',
    payload: { device: 'BIN_002', fill: 88, temperature: 31.0, wasteType: 'organic', priority: 'high', battery_mv: 3210 },
  },
];

export function MqttInspector() {
  const [selectedMsgIndex, setSelectedMsgIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeMsg = DEMO_MESSAGES[selectedMsgIndex];

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(activeMsg.payload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-4 shadow-xl text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-surface-border text-foreground/50">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-violet-400" />
          <span className="font-bold text-foreground">MQTT_MESSAGE_INSPECTOR (MOSQUITTO BROKER)</span>
        </div>
        <span className="text-[11px] text-brand-400">TOPIC: smartbin/+/telemetry</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Message Log List */}
        <div className="lg:col-span-5 space-y-2">
          <div className="text-[10px] text-foreground/50 uppercase font-bold">RECENT PUB/SUB PACKETS</div>
          <div className="space-y-1.5">
            {DEMO_MESSAGES.map((msg, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedMsgIndex(idx)}
                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedMsgIndex === idx
                    ? 'bg-violet-500/15 border-violet-400/80 text-violet-300'
                    : 'bg-surface-card border-surface-border text-foreground/70 hover:bg-surface-elevated'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">{msg.payload.device}</span>
                  <span className="text-[10px] opacity-60">{msg.timestamp.split('T')[1].replace('Z', '')}</span>
                </div>
                <div className="text-[10px] text-foreground/50 truncate mt-0.5">{msg.topic}</div>
              </div>
            ))}
          </div>
        </div>

        {/* JSON Payload Inspector */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#05070a] border border-surface-border space-y-2 relative">
          <div className="flex items-center justify-between pb-2 border-b border-surface-border/60 text-[11px] text-foreground/50">
            <span>PACKET_PAYLOAD (QoS 1)</span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-brand-400 hover:text-brand-300"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy JSON'}</span>
            </button>
          </div>

          <pre className="text-emerald-400 text-xs overflow-x-auto p-1 leading-relaxed">
            {JSON.stringify(activeMsg.payload, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
