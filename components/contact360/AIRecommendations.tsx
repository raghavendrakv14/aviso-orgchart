'use client';

import { useState } from 'react';
import {
  Sparkles,
  MessageSquare,
  CheckCircle,
  Target,
  Quote,
  Clipboard,
  ClipboardCheck,
  Star,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AIRecommendation } from '@/types/contact360';

interface AIRecommendationsProps {
  recommendations: AIRecommendation;
  contactName: string;
}

const URGENCY_CONFIG = {
  high: { label: 'Urgent', className: 'bg-red-100 text-red-700 border border-red-200' },
  medium: { label: 'Soon', className: 'bg-amber-100 text-amber-700 border border-amber-200' },
  low: { label: 'When Ready', className: 'bg-slate-100 text-slate-600 border border-slate-200' },
} as const;

function ConversationStarterCard({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div
      className="group relative flex items-start gap-2.5 rounded-lg p-3 border cursor-default"
      style={{ background: '#EFF6FF', borderColor: '#BFDBFE' }}
    >
      <Quote className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
      <p className="text-sm text-slate-700 leading-snug flex-1 pr-6">{text}</p>
      <button
        onClick={handleCopy}
        aria-label="Copy to clipboard"
        className={cn(
          'absolute top-2.5 right-2.5 p-1 rounded transition-all',
          'opacity-0 group-hover:opacity-100',
          copied ? 'text-green-600' : 'text-blue-400 hover:text-blue-600',
        )}
      >
        {copied ? <ClipboardCheck className="w-3.5 h-3.5" /> : <Clipboard className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}

export function AIRecommendations({ recommendations, contactName }: AIRecommendationsProps) {
  const { conversationStarters, followUpActions, funFacts, talkingPoints } = recommendations;

  return (
    <div
      className="rounded-xl border flex flex-col"
      style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 px-5 py-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <Sparkles className="w-4 h-4 text-violet-500" />
        <h2 className="text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>
          AI Recommendations
        </h2>
        <span className="text-xs ml-1" style={{ color: 'var(--color-text-muted)' }}>
          for {contactName}
        </span>
      </div>

      <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Conversation Starters */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-blue-500" />
            <h3 className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
              Conversation Starters
            </h3>
          </div>
          <div className="flex flex-col gap-2">
            {conversationStarters.slice(0, 3).map((text, i) => (
              <ConversationStarterCard key={i} text={text} />
            ))}
          </div>
        </section>

        {/* Follow-Up Actions */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
            <h3 className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">
              Follow-Up Actions
            </h3>
          </div>
          <ul className="flex flex-col gap-2">
            {followUpActions.map((item, i) => {
              const config = URGENCY_CONFIG[item.urgency];
              return (
                <li key={i} className="flex items-start justify-between gap-3">
                  <span className="text-sm text-slate-700 leading-snug flex-1">{item.action}</span>
                  <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0', config.className)}>
                    {config.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Fun Facts */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-violet-500" />
            <h3 className="text-xs font-semibold text-violet-600 uppercase tracking-wide">
              Fun Facts
            </h3>
          </div>
          <div className="flex flex-col gap-2">
            {funFacts.slice(0, 3).map((fact, i) => (
              <div
                key={i}
                className="flex items-start gap-2 rounded-lg px-3 py-2.5"
                style={{ background: '#FAF5FF' }}
              >
                <Star className="w-3 h-3 text-violet-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-slate-600 leading-snug">{fact}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Talking Points */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-green-500" />
            <h3 className="text-xs font-semibold text-green-600 uppercase tracking-wide">
              Talking Points
            </h3>
          </div>
          <ul className="flex flex-col gap-1.5">
            {talkingPoints.slice(0, 4).map((point, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0 mt-1.5" />
                <span className="text-sm text-slate-700 leading-snug">{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Footer */}
      <div
        className="px-5 py-3 border-t text-xs flex items-center gap-1"
        style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
      >
        <Sparkles className="w-3 h-3" />
        <span>Powered by MIKI · Last updated Apr 10, 2026</span>
      </div>
    </div>
  );
}
