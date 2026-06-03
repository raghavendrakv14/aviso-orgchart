'use client';

import { useState } from 'react';
import { CheckCircle, X, Edit3, ChevronDown, ChevronUp } from 'lucide-react';
import { BuyingCommitteeRecommendation, ContactRole } from '@/types';
import { EngagementGradeBadge } from '@/components/ui/EngagementGradeBadge';

interface RecommendationCardProps {
  rec: BuyingCommitteeRecommendation;
  contactName: string;
  contactTitle: string;
  contactInitials: string;
  contactAvatarColor: string;
  onAccept: (recId: string, role: ContactRole) => void;
  onReject: (recId: string, reason?: string) => void;
}

const roleOptions: ContactRole[] = ['champion', 'economic_buyer', 'technical_buyer', 'influencer', 'coach', 'user', 'blocker'];
const roleLabel = (r: ContactRole) => r.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

const confidenceBadge: Record<string, { bg: string; color: string; label: string }> = {
  confirmed: { bg: '#DCFCE7', color: '#16A34A', label: 'Confirmed' },
  likely:    { bg: '#DBEAFE', color: '#1D4ED8', label: 'Likely' },
  unlikely:  { bg: '#F3F4F6', color: '#6B7280', label: 'Unlikely' },
};

export function RecommendationCard({
  rec, contactName, contactTitle, contactInitials, contactAvatarColor,
  onAccept, onReject,
}: RecommendationCardProps) {
  const [editingRole, setEditingRole] = useState(false);
  const [selectedRole, setSelectedRole] = useState<ContactRole>(rec.suggestedRole);
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const conf = confidenceBadge[rec.confidence] ?? confidenceBadge.likely;

  function handleAccept() {
    onAccept(rec.id, selectedRole);
    setDismissed(true);
  }

  function handleReject() {
    onReject(rec.id);
    setDismissed(true);
  }

  return (
    <div className="rounded-lg border bg-white overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
      <div className="p-3">
        {/* Header */}
        <div className="flex items-start gap-2.5 mb-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            style={{ background: contactAvatarColor }}
          >
            {contactInitials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-gray-900 leading-tight">{contactName}</p>
            <p className="text-[10px] text-gray-500 truncate">{contactTitle}</p>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <EngagementGradeBadge grade={rec.engagementGrade} size="sm" />
            <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full" style={{ background: conf.bg, color: conf.color }}>
              {conf.label}
            </span>
          </div>
        </div>

        {/* Suggested role */}
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-[10px] text-gray-500">Suggested role:</span>
          {editingRole ? (
            <select
              value={selectedRole}
              onChange={e => setSelectedRole(e.target.value as ContactRole)}
              className="text-[10px] border rounded px-1.5 py-0.5 font-medium outline-none focus:ring-1 focus:ring-blue-400"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {roleOptions.map(r => (
                <option key={r} value={r}>{roleLabel(r)}</option>
              ))}
            </select>
          ) : (
            <span className="text-[10px] font-semibold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">
              {roleLabel(selectedRole)}
            </span>
          )}
          <button
            onClick={() => setEditingRole(v => !v)}
            className="ml-auto text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Edit3 className="w-3 h-3" />
          </button>
        </div>

        {/* Reasoning */}
        <p className="text-[10px] text-gray-600 leading-relaxed mb-2">{rec.reasoning}</p>

        {/* Evidence expand */}
        <button
          onClick={() => setExpanded(v => !v)}
          className="flex items-center gap-1 text-[10px] text-blue-600 hover:underline font-medium mb-2"
        >
          {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          {rec.evidence.length} evidence item{rec.evidence.length !== 1 ? 's' : ''}
        </button>

        {expanded && (
          <div className="space-y-1 mb-2">
            {rec.evidence.map((ev, i) => (
              <div key={i} className="rounded bg-gray-50 px-2 py-1.5">
                <p className="text-[9px] font-medium text-gray-700">{ev.label}</p>
                {ev.snippet && <p className="text-[9px] text-gray-500 italic mt-0.5">"{ev.snippet}"</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex border-t" style={{ borderColor: 'var(--color-border)' }}>
        <button
          onClick={handleReject}
          className="flex-1 flex items-center justify-center gap-1.5 text-[10px] font-medium py-2 text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <X className="w-3 h-3" /> Reject
        </button>
        <div className="w-px bg-gray-100" />
        <button
          onClick={handleAccept}
          className="flex-1 flex items-center justify-center gap-1.5 text-[10px] font-medium py-2 text-green-700 hover:bg-green-50 transition-colors"
        >
          <CheckCircle className="w-3 h-3" /> Accept
        </button>
      </div>
    </div>
  );
}
