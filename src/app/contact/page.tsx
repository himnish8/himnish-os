'use client';

import React, { useState } from 'react';
import { Mail, Terminal, Send, CheckCircle2, ArrowRight, AlertTriangle, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { useSystemMode } from '@/components/system/ModeProvider';
import { profile } from '@/content/profile';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Full-Time Software Engineering Opportunity',
    customTopic: '',
    message: '',
    hp_company_field: '', // Honeypot field for bot detection
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { setTerminalOpen } = useSystemMode();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    const resolvedTopic = formData.topic === 'Other' 
      ? (formData.customTopic.trim() || 'Other Custom Opportunity')
      : formData.topic;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: resolvedTopic,
          message: formData.message,
          hp_company_field: formData.hp_company_field,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to dispatch message');
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while sending your message. Please use direct email below.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a0e14] border border-surface-border text-xs font-mono text-cyan-400">
          <Terminal className="w-3.5 h-3.5" />
          <span>~/himnish/contact</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-foreground">
          Let’s Build Something Meaningful.
        </h1>
        <p className="text-base sm:text-lg text-foreground/80 leading-relaxed font-sans max-w-2xl">
          Open to full-time software engineering roles, high-impact systems architecture, and technical collaborations.
        </p>
      </div>

      {/* Direct Contact & Socials Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
        <a
          href={`mailto:${profile.verifiedLinks.email}`}
          className="p-4 rounded-2xl bg-surface border border-surface-border hover:border-cyan-400/50 hover:bg-surface-card transition-all space-y-1 group"
        >
          <div className="flex items-center justify-between text-foreground/50">
            <span className="uppercase text-[10px] font-bold">DIRECT EMAIL</span>
            <Mail className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-foreground font-bold group-hover:text-cyan-300 transition-colors">
            {profile.verifiedLinks.email}
          </div>
          <div className="text-[10px] text-foreground/40">Direct inbox · Replies within 1–2 business days</div>
        </a>

        <a
          href={profile.verifiedLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-2xl bg-surface border border-surface-border hover:border-cyan-400/50 hover:bg-surface-card transition-all space-y-1 group"
        >
          <div className="flex items-center justify-between text-foreground/50">
            <span className="uppercase text-[10px] font-bold">GITHUB PROFILE</span>
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-foreground font-bold group-hover:text-cyan-300 transition-colors">
            github.com/himnish8
          </div>
          <div className="text-[10px] text-foreground/40">Inspect code & repositories</div>
        </a>

        <a
          href={profile.verifiedLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-2xl bg-surface border border-surface-border hover:border-cyan-400/50 hover:bg-surface-card transition-all space-y-1 group"
        >
          <div className="flex items-center justify-between text-foreground/50">
            <span className="uppercase text-[10px] font-bold">LINKEDIN</span>
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-foreground font-bold group-hover:text-cyan-300 transition-colors">
            linkedin.com/in/himnish-wali-89a4b9235
          </div>
          <div className="text-[10px] text-foreground/40">Professional network</div>
        </a>
      </div>

      {/* Main Contact Form */}
      <div className="p-8 sm:p-12 rounded-3xl bg-surface border border-surface-border shadow-2xl">
        {submitted ? (
          <div className="py-12 text-center space-y-4 font-mono animate-in fade-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">MESSAGE_DELIVERED</h2>
            <p className="text-sm text-foreground/70 font-sans max-w-md mx-auto">
              Thank you for reaching out. Your message has been received by Himnish Wali.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 px-4 py-2 rounded-xl bg-surface-card hover:bg-surface-elevated text-xs font-mono text-cyan-400 border border-surface-border"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 text-xs font-mono">
            {errorMessage && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Honeypot field (hidden from real users, traps spam bots) */}
            <div style={{ display: 'none', position: 'absolute', left: '-9999px' }} aria-hidden="true">
              <label htmlFor="hp_company_field">Company Field</label>
              <input
                id="hp_company_field"
                type="text"
                name="hp_company_field"
                tabIndex={-1}
                autoComplete="off"
                value={formData.hp_company_field}
                onChange={(e) => setFormData({ ...formData, hp_company_field: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="font-bold text-foreground/70 uppercase text-[11px]">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Engineering Manager / Recruiter"
                  className="w-full p-3.5 rounded-xl bg-surface-card border border-surface-border text-foreground text-xs focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="font-bold text-foreground/70 uppercase text-[11px]">Your Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. recruiter@company.com"
                  className="w-full p-3.5 rounded-xl bg-surface-card border border-surface-border text-foreground text-xs focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Topic Selector */}
            <div className="space-y-2">
              <label className="font-bold text-foreground/70 uppercase text-[11px]">Topic / Role Opportunity</label>
              <select
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                className="w-full p-3.5 rounded-xl bg-surface-card border border-surface-border text-foreground text-xs focus:border-cyan-400 focus:outline-none transition-colors"
              >
                <option value="Full-Time Software Engineering Opportunity">Full-Time Software Engineering Opportunity</option>
                <option value="Internship / Graduate Role">Internship / Graduate Role</option>
                <option value="Architecture & Systems Collaboration">Architecture & Systems Collaboration</option>
                <option value="General Technical Inquiry">General Technical Inquiry</option>
                <option value="Other">Other (Specify Custom Topic...)</option>
              </select>
            </div>

            {/* Custom Topic Input (Shown when 'Other' is selected) */}
            {formData.topic === 'Other' && (
              <div className="space-y-2 animate-in fade-in zoom-in-95 duration-150">
                <label className="font-bold text-cyan-400 uppercase text-[11px] flex items-center gap-1.5">
                  <span>Specify Custom Topic / Purpose</span>
                  <span className="text-foreground/40 font-normal">(Required)</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.customTopic}
                  onChange={(e) => setFormData({ ...formData, customTopic: e.target.value })}
                  placeholder="e.g. Distributed Systems Consulting / Open Source Collaboration"
                  className="w-full p-3.5 rounded-xl bg-surface-card border border-cyan-500/40 text-foreground text-xs focus:border-cyan-400 focus:outline-none transition-colors shadow-inner"
                />
              </div>
            )}

            {/* Message */}
            <div className="space-y-2">
              <label className="font-bold text-foreground/70 uppercase text-[11px]">Message</label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe the opportunity, technical team, or architecture question..."
                className="w-full p-3.5 rounded-xl bg-surface-card border border-surface-border text-foreground text-xs focus:border-cyan-400 focus:outline-none transition-colors font-sans"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all shadow-md shadow-cyan-500/20 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? 'Transmitting to Himnish...' : 'Send Message →'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
