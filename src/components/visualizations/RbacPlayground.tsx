'use client';

import React, { useState } from 'react';
import { Shield, Lock, CheckCircle2, AlertTriangle, Play, RefreshCw } from 'lucide-react';

const ROLES = [
  'Platform Administrator',
  'Exam Controller',
  'Reviewer / SME',
  'Evaluator',
  'Result Controller',
  'Candidate',
  'Auditor / Viewer',
];

const RESOURCES = [
  'Question Bank Items',
  'Assessment Blueprint',
  'Encrypted Exam Package',
  'Candidate Answer Scripts',
  'Published Result Ledger',
  'Platform Security Config',
];

const ACTIONS = [
  'Author / Create',
  'Review & Approve',
  'Freeze & Lock',
  'Decrypt & Deliver',
  'Evaluate & Mark',
  'Publish & Certify',
  'Inspect Forensic Audit',
];

export function RbacPlayground() {
  const [selectedRole, setSelectedRole] = useState(ROLES[2]); // Reviewer
  const [selectedResource, setSelectedResource] = useState(RESOURCES[1]); // Assessment Blueprint
  const [selectedAction, setSelectedAction] = useState(ACTIONS[1]); // Review & Approve
  const [evaluation, setEvaluation] = useState<{
    status: 'GRANTED' | 'DENIED';
    reason: string;
    rule: string;
  } | null>(null);

  const evaluatePermission = () => {
    // Curated educational evaluation matrix
    if (selectedRole === 'Platform Administrator') {
      if (selectedAction === 'Evaluate & Mark') {
        setEvaluation({
          status: 'DENIED',
          reason: 'Separation of Duties violation: Platform Administrator cannot grade candidate responses.',
          rule: 'RULE_DUTY_SEGREGATION_ADMIN_GRADING',
        });
      } else {
        setEvaluation({
          status: 'GRANTED',
          reason: 'Platform Administrator possesses global tenant configuration and supervisory authority.',
          rule: 'RULE_GLOBAL_PLATFORM_SUPERVISORY',
        });
      }
      return;
    }

    if (selectedRole === 'Exam Controller') {
      if (selectedResource === 'Assessment Blueprint' || selectedResource === 'Encrypted Exam Package') {
        setEvaluation({
          status: 'GRANTED',
          reason: 'Exam Controller holds authorized assessment lifecycle governance permissions.',
          rule: 'RULE_ASSESSMENT_LIFECYCLE_GOVERNANCE',
        });
      } else if (selectedResource === 'Platform Security Config') {
        setEvaluation({
          status: 'DENIED',
          reason: 'Exam Controller cannot alter platform security infrastructure or master certificates.',
          rule: 'RULE_SECURITY_CONFIG_CONTAINMENT',
        });
      } else {
        setEvaluation({
          status: 'DENIED',
          reason: 'Role boundary violation for selected action and resource scope.',
          rule: 'RULE_ROLE_SCOPE_RESTRICTION',
        });
      }
      return;
    }

    if (selectedRole === 'Reviewer / SME') {
      if (selectedResource === 'Question Bank Items' && (selectedAction === 'Author / Create' || selectedAction === 'Review & Approve')) {
        setEvaluation({
          status: 'GRANTED',
          reason: 'Reviewer SME holds verified peer-review permissions over assigned question pool.',
          rule: 'RULE_PEER_REVIEW_AUTHORITY',
        });
      } else {
        setEvaluation({
          status: 'DENIED',
          reason: 'Reviewers are strictly isolated from package generation, candidate submissions, and result publication.',
          rule: 'RULE_REVIEWER_BOUNDARY_CONTAINMENT',
        });
      }
      return;
    }

    if (selectedRole === 'Evaluator') {
      if (selectedResource === 'Candidate Answer Scripts' && selectedAction === 'Evaluate & Mark') {
        setEvaluation({
          status: 'GRANTED',
          reason: 'Evaluator assigned to double-blind subjective marking queue.',
          rule: 'RULE_SUBJECTIVE_EVALUATION_QUEUE',
        });
      } else {
        setEvaluation({
          status: 'DENIED',
          reason: 'Evaluators cannot alter blueprint schemas, create packages, or publish certified results.',
          rule: 'RULE_EVALUATOR_DUTY_RESTRICTION',
        });
      }
      return;
    }

    if (selectedRole === 'Candidate') {
      if (selectedResource === 'Encrypted Exam Package' && selectedAction === 'Decrypt & Deliver') {
        setEvaluation({
          status: 'GRANTED',
          reason: 'Candidate workstation unlocks in-memory package decrypt upon biometric admission verification.',
          rule: 'RULE_CANDIDATE_ADMISSION_DECRYPT',
        });
      } else {
        setEvaluation({
          status: 'DENIED',
          reason: 'Fail-closed containment: Candidate role cannot inspect question banks, evaluate scripts, or modify configurations.',
          rule: 'RULE_CANDIDATE_CONTAINMENT_FAIL_CLOSED',
        });
      }
      return;
    }

    if (selectedRole === 'Auditor / Viewer') {
      if (selectedAction === 'Inspect Forensic Audit') {
        setEvaluation({
          status: 'GRANTED',
          reason: 'Auditor possesses read-only access to immutable forensic event streams.',
          rule: 'RULE_AUDITOR_READ_ONLY_ACCESS',
        });
      } else {
        setEvaluation({
          status: 'DENIED',
          reason: 'Auditors possess strictly read-only inspection capabilities and zero mutation permissions.',
          rule: 'RULE_AUDITOR_MUTATION_RESTRICTION',
        });
      }
      return;
    }

    if (selectedRole === 'Result Controller') {
      if (selectedResource === 'Published Result Ledger' && selectedAction === 'Publish & Certify') {
        setEvaluation({
          status: 'GRANTED',
          reason: 'Result Controller holds cryptographic signing authority for result normalization and release.',
          rule: 'RULE_RESULT_CERTIFICATION_SIGNATURE',
        });
      } else {
        setEvaluation({
          status: 'DENIED',
          reason: 'Action outside Result Controller domain boundaries.',
          rule: 'RULE_RESULT_CONTROLLER_BOUNDS',
        });
      }
      return;
    }

    setEvaluation({
      status: 'DENIED',
      reason: 'No matching authorized rule found in RBAC matrix. Defaulted to Fail-Closed DENY.',
      rule: 'RULE_DEFAULT_FAIL_CLOSED_DENY',
    });
  };

  return (
    <div className="w-full rounded-2xl bg-surface border border-surface-border p-6 font-mono space-y-6 shadow-xl text-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-surface-border">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-foreground">ACCESS_CONTROL_PLAYGROUND (RBAC SIMULATOR)</span>
        </div>
        <span className="text-[11px] text-cyan-300">DEMO AUTHORIZATION ENGINE</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Role Selector */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-foreground/50 uppercase">Active Enterprise Role</label>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="w-full p-2.5 rounded-lg bg-surface-card border border-surface-border text-foreground focus:border-brand-400 focus:outline-none"
          >
            {ROLES.map((r) => (
              <option key={r} value={r} className="bg-surface text-foreground">{r}</option>
            ))}
          </select>
        </div>

        {/* Resource Selector */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-foreground/50 uppercase">Target Resource</label>
          <select
            value={selectedResource}
            onChange={(e) => setSelectedResource(e.target.value)}
            className="w-full p-2.5 rounded-lg bg-surface-card border border-surface-border text-foreground focus:border-brand-400 focus:outline-none"
          >
            {RESOURCES.map((res) => (
              <option key={res} value={res} className="bg-surface text-foreground">{res}</option>
            ))}
          </select>
        </div>

        {/* Action Selector */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-foreground/50 uppercase">Requested Action</label>
          <select
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
            className="w-full p-2.5 rounded-lg bg-surface-card border border-surface-border text-foreground focus:border-brand-400 focus:outline-none"
          >
            {ACTIONS.map((a) => (
              <option key={a} value={a} className="bg-surface text-foreground">{a}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Evaluate Button */}
      <button
        onClick={evaluatePermission}
        className="w-full py-2.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-slate-950 font-bold transition-all shadow-md shadow-brand-500/20 flex items-center justify-center gap-2"
      >
        <Play className="w-3.5 h-3.5 fill-current" />
        <span>Evaluate Permission Request</span>
      </button>

      {/* Evaluation Output Result */}
      {evaluation && (
        <div
          className={`p-4 rounded-xl border space-y-2 animate-in fade-in zoom-in-95 duration-150 ${
            evaluation.status === 'GRANTED'
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/40 text-rose-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold">
              {evaluation.status === 'GRANTED' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-400" />
              )}
              <span>ACCESS {evaluation.status}</span>
            </div>
            <span className="text-[10px] opacity-70 font-mono">[{evaluation.rule}]</span>
          </div>
          <p className="text-foreground/80 leading-relaxed font-sans text-xs">
            {evaluation.reason}
          </p>
        </div>
      )}
    </div>
  );
}
