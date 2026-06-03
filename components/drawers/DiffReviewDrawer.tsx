'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Edit3, TrendingDown, UserMinus, Check, ChevronRight, AlertCircle } from 'lucide-react';
import { DiffChange } from '@/types';
import { getEmotionColor, getEmotionLabel, formatDate } from '@/lib/utils';

interface DiffReviewDrawerProps {
  isOpen: boolean;
  accountName: string;
  diffs: DiffChange[];
  onAccept: (diffId: string) => void;
  onReject: (diffId: string) => void;
  onAcceptAll: () => void;
  onClose: () => void;
}

const diffTypeConfig = {
  new_contact: { icon: Plus, color: '#16A34A', bg: '#DCFCE7', label: 'New Contact' },
  title_change: { icon: Edit3, color: '#1D4ED8', bg: '#DBEAFE', label: 'Title Change' },
  emotion_shift: { icon: TrendingDown, color: '#EA580C', bg: '#FFEDD5', label: 'Sentiment Shift' },
  removal: { icon: UserMinus, color: '#DC2626', bg: '#FEE2E2', label: 'Contact Left' },
};

const evidenceIcons: Record<string, string> = {
  email: '✉️', call: '📞', meeting: '📅', linkedin: '💼', news: '📰', web: '🌐',
};

export function DiffReviewDrawer({
  isOpen, accountName, diffs,
  onAccept, onReject, onAcceptAll, onClose,
}: DiffReviewDrawerProps) {
  const [expanded, setExpanded] = useState<string | null>(diffs[0]?.id ?? null);
  const [decisions, setDecisions] = useState<Record<string, 'accepted' | 'rejected'>>({});

  const pending = diffs.filter(d => !decisions[d.id]);

  const handleAccept = (id: string) => {
    setDecisions(prev => ({ ...prev, [id]: 'accepted' }));
    onAccept(id);
  };

  const handleReject = (id: string) => {
    setDecisions(prev => ({ ...prev, [id]: 'rejected' }));
    onReject(id);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          className="absolute top-0 right-0 bottom-0 w-96 bg-white border-l shadow-xl z-30 flex flex-col"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0" style={{ borderColor: 'var(--color-border)' }}>
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-gray-900">Review Updates</p>
                {pending.length > 0 && (
                  <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full bg-[#E8590C] text-white">
                    {pending.length}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400">{accountName} · AI-detected changes</p>
            </div>
            <button onClick={onClose} className="p-1 rounded hover:bg-gray-100">
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>

          {/* Accept all */}
          {pending.length > 1 && (
            <div className="px-4 py-2 border-b flex-shrink-0" style={{ borderColor: 'var(--color-border)' }}>
              <button
                onClick={onAcceptAll}
                className="w-full flex items-center justify-center gap-1.5 text-xs font-medium py-2 rounded-md text-white transition-colors hover:opacity-90"
                style={{ background: 'var(--color-primary)' }}
              >
                <Check className="w-3.5 h-3.5" />
                Accept All {pending.length} Changes
              </button>
            </div>
          )}

          {/* Diff list */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
            {diffs.map(diff => {
              const cfg = diffTypeConfig[diff.type];
              const Icon = cfg.icon;
              const isExpanded = expanded === diff.id;
              const decision = decisions[diff.id];

              return (
                <div
                  key={diff.id}
                  className="rounded-lg border overflow-hidden"
                  style={{
                    borderColor: decision === 'accepted' ? '#86EFAC' : decision === 'rejected' ? '#FCA5A5' : 'var(--color-border)',
                    opacity: decision ? 0.65 : 1,
                  }}
                >
                  {/* Card header */}
                  <button
                    onClick={() => setExpanded(isExpanded ? null : diff.id)}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: cfg.bg }}>
                      <Icon className="w-3.5 h-3.5" style={{ color: cfg.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: cfg.color }}>
                          {cfg.label}
                        </span>
                        {decision && (
                          <span className={`text-[9px] font-medium px-1 py-0.5 rounded ${decision === 'accepted' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                            {decision}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold text-gray-900 truncate">{diff.contact.name}</p>
                      <p className="text-[10px] text-gray-500 truncate">{diff.contact.title}</p>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-gray-300 flex-shrink-0 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                  </button>

                  {/* Expanded details */}
                  {isExpanded && (
                    <div className="border-t px-3 pb-3" style={{ borderColor: 'var(--color-border)' }}>
                      {/* Change detail */}
                      <div className="py-2 space-y-1.5">
                        {diff.type === 'title_change' && (
                          <div className="flex items-center gap-2 text-xs">
                            <span className="text-gray-400 line-through">{diff.previousValue}</span>
                            <ChevronRight className="w-3 h-3 text-gray-300" />
                            <span className="text-gray-700 font-medium">{diff.newValue}</span>
                          </div>
                        )}

                        {diff.type === 'emotion_shift' && (
                          <div className="flex items-center gap-2 text-xs">
                            <span className="text-gray-400">{diff.previousValue}</span>
                            <ChevronRight className="w-3 h-3 text-gray-300" />
                            <span className="font-semibold" style={{ color: getEmotionColor(diff.contact.emotion!) }}>
                              {diff.newValue}
                            </span>
                          </div>
                        )}

                        {diff.type === 'new_contact' && diff.proposedParentName && (
                          <div className="text-xs text-gray-600">
                            Reports to: <span className="font-medium text-gray-900">{diff.proposedParentName}</span>
                            <span className="ml-1.5 text-gray-400 capitalize">({diff.proposedConfidence})</span>
                          </div>
                        )}
                      </div>

                      {/* Impact note */}
                      {diff.impactNote && (
                        <div className="flex gap-2 p-2 rounded-md mb-2 text-[10px]" style={{ background: '#FFF7ED', border: '1px solid #FED7AA' }}>
                          <AlertCircle className="w-3 h-3 text-[#EA580C] flex-shrink-0 mt-0.5" />
                          <p className="text-[#9A3412] leading-relaxed">{diff.impactNote}</p>
                        </div>
                      )}

                      {/* Evidence */}
                      {diff.evidence.length > 0 && (
                        <div className="space-y-1.5 mb-3">
                          {diff.evidence.map((ev, i) => (
                            <div key={i} className="rounded bg-gray-50 p-2">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs">{evidenceIcons[ev.type] ?? '📌'}</span>
                                <span className="text-[10px] font-medium text-gray-700">{ev.label}</span>
                                <span className="ml-auto text-[10px] text-gray-400">{formatDate(ev.date)}</span>
                              </div>
                              {ev.snippet && (
                                <p className="text-[10px] text-gray-500 mt-0.5 italic">"{ev.snippet}"</p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Action buttons */}
                      {!decision && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleReject(diff.id)}
                            className="flex-1 text-xs py-1.5 rounded-md border font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                            style={{ borderColor: 'var(--color-border)' }}
                          >
                            Dismiss
                          </button>
                          <button
                            onClick={() => handleAccept(diff.id)}
                            className="flex-1 text-xs py-1.5 rounded-md font-medium text-white transition-colors hover:opacity-90"
                            style={{ background: '#16A34A' }}
                          >
                            Accept
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
