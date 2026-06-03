'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, TrendingUp, TrendingDown, Minus, MessageSquare, ExternalLink, Bot, ArrowLeft, Pencil } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Contact } from '@/types';
import { getEmotionColor, getEmotionBgColor, getEmotionLabel, formatDate, formatRelativeDate, formatActivityType } from '@/lib/utils';
import { EngagementGradeBadge } from '@/components/ui/EngagementGradeBadge';
import { InteractionMetricsRow } from '@/components/contact360/InteractionMetricsRow';
import { SellerConnectionsList } from '@/components/contact360/SellerConnectionsList';
import { OpenDealsList } from '@/components/contact360/OpenDealsList';
import { EngagementSparkline } from '@/components/contact360/EngagementSparkline';
import { LinkedInSnapshotCard } from '@/components/contact360/LinkedInSnapshotCard';
import { Contact360AgentPanel } from '@/components/contact360/Contact360AgentPanel';
import { engagementGradeByContactId } from '@/data/engagementGrades';
import { sellerConnectionsByContactId } from '@/data/sellerConnections';
import { dealsByAccount } from '@/data/deals';
import { contact360Map } from '@/data/contact360';

interface ContactDetailPanelProps {
  contact: Contact | null;
  onClose: () => void;
  onAskMiki?: (contact: Contact) => void;
}

const TrendIcon = ({ trend }: { trend: Contact['emotionTrend'] }) => {
  if (trend === 'improving') return <TrendingUp className="w-3.5 h-3.5 text-green-600" />;
  if (trend === 'declining') return <TrendingDown className="w-3.5 h-3.5 text-red-500" />;
  return <Minus className="w-3.5 h-3.5 text-gray-400" />;
};

const evidenceIcons: Record<string, string> = {
  email: '✉️', call: '📞', meeting: '📅', linkedin: '💼', news: '📰', web: '🌐',
};

const roleStyles: Record<string, { bg: string; color: string }> = {
  champion:        { bg: '#DCFCE7', color: '#16A34A' },
  economic_buyer:  { bg: '#DBEAFE', color: '#1D4ED8' },
  blocker:         { bg: '#FEE2E2', color: '#DC2626' },
  influencer:      { bg: '#F3E8FF', color: '#7C3AED' },
  user:            { bg: '#F0F9FF', color: '#0369A1' },
  coach:           { bg: '#FEF3C7', color: '#D97706' },
  technical_buyer: { bg: '#F3E8FF', color: '#7C3AED' },
};

export function ContactDetailPanel({ contact, onClose, onAskMiki }: ContactDetailPanelProps) {
  const router = useRouter();
  const [mode, setMode] = useState<'summary' | 'agent'>('summary');

  const emotionColor = contact ? getEmotionColor(contact.emotion) : '#000';
  const emotionBg = contact ? getEmotionBgColor(contact.emotion) : '#fff';
  const latestScore = contact?.emotionHistory[contact.emotionHistory.length - 1]?.score ?? 0;
  const firstScore = contact?.emotionHistory[0]?.score ?? 0;
  const scoreDelta = latestScore - firstScore;

  const grade = contact ? (contact.engagementGrade ?? engagementGradeByContactId[contact.id]) : undefined;
  const sellers = contact ? (sellerConnectionsByContactId[contact.id] ?? []) : [];
  const accountDeals = contact ? (dealsByAccount[contact.accountId] ?? []) : [];
  const c360 = contact ? contact360Map[contact.id] : undefined;
  const disc = c360?.disc;

  function handleDraftEmail() {
    if (!contact) return;
    router.push(`/miki?contact=${contact.id}&intent=draft_email&account=${contact.accountId}`);
  }

  return (
    <AnimatePresence>
      {contact && (
        <motion.div
          key={`panel-${contact.id}`}
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="absolute top-0 right-0 bottom-0 w-80 bg-white border-l shadow-xl z-20 flex flex-col overflow-hidden"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center gap-2 min-w-0">
              {mode === 'agent' && (
                <button
                  onClick={() => setMode('summary')}
                  className="p-1 rounded hover:bg-gray-100 transition-colors flex-shrink-0"
                  title="Back to summary"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-gray-500" />
                </button>
              )}
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-gray-900 truncate">{contact.name}</span>
                <span className="text-[10px] text-gray-400 truncate">{contact.title}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              {grade && <EngagementGradeBadge grade={grade} size="sm" />}
              <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 transition-colors ml-1">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          {/* Body */}
          {mode === 'agent' ? (
            <Contact360AgentPanel contactId={contact.id} onBack={() => setMode('summary')} />
          ) : (
            <div className="flex-1 overflow-y-auto">
              {/* Contact identity */}
              <div className="px-4 py-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{ background: contact.avatarColor }}
                  >
                    {contact.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h2 className="text-sm font-semibold text-gray-900">{contact.name}</h2>
                      {contact.isLocked && (
                        <span className="flex items-center gap-0.5 text-[10px] font-medium text-[#E8590C]">
                          <Lock className="w-2.5 h-2.5" /> Locked
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{contact.title}</p>
                    <p className="text-xs text-gray-400">{contact.department}</p>
                  </div>
                  {/* DISC chip */}
                  {disc && (
                    <span
                      className="text-[10px] font-bold px-1.5 py-0.5 rounded flex-shrink-0"
                      style={{
                        color: disc.primary === 'D' ? '#DC2626' : disc.primary === 'I' ? '#D97706' : disc.primary === 'S' ? '#16A34A' : '#2563EB',
                        background: disc.primary === 'D' ? '#FEE2E2' : disc.primary === 'I' ? '#FEF3C7' : disc.primary === 'S' ? '#DCFCE7' : '#DBEAFE',
                      }}
                    >
                      {disc.primary}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Mail className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span className="truncate">{contact.email}</span>
                  </div>
                  {!contact.isActive && (
                    <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded font-medium inline-block">Inactive 45d+</span>
                  )}
                </div>
              </div>

              {/* Roles */}
              {contact.roles.length > 0 && (
                <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Roles</p>
                  <div className="flex flex-wrap gap-1.5">
                    {contact.roles.map(r => {
                      const s = roleStyles[r] ?? { bg: '#F3F4F6', color: '#6B7280' };
                      return (
                        <span
                          key={r}
                          className="text-xs px-2 py-1 rounded-full font-medium"
                          style={{ background: s.bg, color: s.color }}
                        >
                          {r.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Interaction Metrics Row (new) */}
              <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Interaction Metrics</p>
                <InteractionMetricsRow contact={contact} />
              </div>

              {/* Sentiment + 90d sparkline */}
              <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Sentiment</p>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ color: emotionColor, background: emotionBg }}
                    >
                      {getEmotionLabel(contact.emotion)}
                    </span>
                    <TrendIcon trend={contact.emotionTrend} />
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold" style={{ color: emotionColor }}>{latestScore}</span>
                    <span className={`text-xs ml-1 ${scoreDelta >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {scoreDelta >= 0 ? '+' : ''}{scoreDelta}
                    </span>
                  </div>
                </div>
                <EngagementSparkline history={contact.emotionHistory} color={emotionColor} width={256} height={40} />
                <p className="text-[10px] text-gray-400 mt-1">Confidence: <span className="capitalize font-medium">{contact.emotionConfidence}</span></p>
              </div>

              {/* Seller Connections (new) */}
              {sellers.length > 0 && (
                <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Seller Connections</p>
                  <SellerConnectionsList connections={sellers} />
                </div>
              )}

              {/* Open Deals (new) */}
              {accountDeals.length > 0 && (
                <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Open Deals</p>
                  <OpenDealsList deals={accountDeals} contactName={contact.name} />
                </div>
              )}

              {/* LinkedIn Snapshot (new) */}
              {c360?.linkedin && (
                <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">LinkedIn</p>
                  <LinkedInSnapshotCard linkedin={c360.linkedin} />
                </div>
              )}

              {/* Reporting evidence */}
              {contact.reportingEvidence && contact.reportingEvidence.length > 0 && (
                <div className="px-4 py-3" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">
                    Evidence
                    <span className="ml-1.5 text-[10px] font-medium capitalize text-gray-500">
                      ({contact.reportingConfidence})
                    </span>
                  </p>
                  <div className="space-y-2">
                    {contact.reportingEvidence.map((ev, i) => (
                      <div key={i} className="rounded-md bg-gray-50 p-2.5">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="text-sm">{evidenceIcons[ev.type] ?? '📌'}</span>
                          <span className="text-xs font-medium text-gray-700">{ev.label}</span>
                          <span className="ml-auto text-[10px] text-gray-400">{formatDate(ev.date)}</span>
                        </div>
                        {ev.snippet && (
                          <p className="text-[10px] text-gray-600 leading-relaxed italic">"{ev.snippet}"</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="px-4 py-3 border-t flex flex-col gap-2 flex-shrink-0" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex gap-2">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md border hover:bg-gray-50 transition-colors flex-1 justify-center"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <Mail className="w-3.5 h-3.5" />
                Email
              </a>
              <button
                onClick={() => onAskMiki?.(contact)}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md text-white flex-1 justify-center transition-colors hover:opacity-90"
                style={{ background: 'var(--color-primary)' }}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Ask MIKI
              </button>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleDraftEmail}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md border flex-1 justify-center transition-colors hover:bg-gray-50"
                style={{ borderColor: 'var(--color-border)', color: '#D97706' }}
              >
                <Pencil className="w-3.5 h-3.5" />
                Draft Email
              </button>
              <button
                onClick={() => setMode('agent')}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md border flex-1 justify-center transition-colors hover:bg-blue-50"
                style={{ borderColor: '#93C5FD', color: '#1D4ED8' }}
              >
                <Bot className="w-3.5 h-3.5" />
                Contact 360
              </button>
            </div>
            <button
              onClick={() => router.push(`/contact/${contact.id}`)}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md border w-full justify-center transition-colors hover:bg-gray-50"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-primary)' }}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Full Profile
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
