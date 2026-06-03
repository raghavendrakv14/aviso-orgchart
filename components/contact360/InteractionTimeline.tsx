'use client';

import { useState } from 'react';
import { Mail, Phone, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';
import { InteractionItem } from '@/types/contact360';

interface InteractionTimelineProps {
  interactions: InteractionItem[];
}

type FilterTab = 'all' | 'email' | 'call' | 'meeting';

const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'email', label: 'Email' },
  { key: 'call', label: 'Call' },
  { key: 'meeting', label: 'Meeting' },
];

function InteractionIcon({ type }: { type: InteractionItem['type'] }) {
  const config = {
    email: { Icon: Mail, bg: '#DBEAFE', color: '#2563EB' },
    call: { Icon: Phone, bg: '#DCFCE7', color: '#16A34A' },
    meeting: { Icon: Calendar, bg: '#EDE9FE', color: '#7C3AED' },
  } as const;

  const { Icon, bg, color } = config[type];
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
      style={{ background: bg }}
    >
      <Icon size={16} style={{ color }} />
    </span>
  );
}

function SentimentBadge({
  sentiment,
  score,
}: {
  sentiment: InteractionItem['sentiment'];
  score: number;
}) {
  const styles: Record<InteractionItem['sentiment'], string> = {
    positive: 'bg-green-100 text-green-700',
    neutral: 'bg-gray-100 text-gray-600',
    negative: 'bg-red-100 text-red-700',
  };
  const labels: Record<InteractionItem['sentiment'], string> = {
    positive: 'Positive',
    neutral: 'Neutral',
    negative: 'Negative',
  };
  return (
    <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', styles[sentiment])}>
      {labels[sentiment]} · {score}
    </span>
  );
}

function InteractionRow({ item }: { item: InteractionItem }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <li className="flex gap-3 py-3">
      <InteractionIcon type={item.type} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {formatDate(item.date)}
            </p>
            <p className="truncate text-sm font-semibold leading-snug">{item.subject}</p>
            <p className="mt-0.5 text-sm" style={{ color: 'var(--color-text-muted)' }}>
              {item.summary}
            </p>
          </div>
          <SentimentBadge sentiment={item.sentiment} score={item.sentimentScore} />
        </div>

        {item.participants && item.participants.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1">
            {item.participants.map((p) => (
              <span
                key={p}
                className="rounded-full px-2 py-0.5 text-xs"
                style={{
                  background: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text-muted)',
                }}
              >
                {p}
              </span>
            ))}
          </div>
        )}

        {item.snippet && (
          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-1.5 flex items-center gap-1 text-xs font-medium"
            style={{ color: 'var(--color-primary)' }}
          >
            {expanded ? (
              <>
                <ChevronUp size={12} /> Hide snippet
              </>
            ) : (
              <>
                <ChevronDown size={12} /> Show snippet
              </>
            )}
          </button>
        )}

        {expanded && item.snippet && (
          <p
            className="mt-1.5 rounded-md p-2 text-xs italic"
            style={{
              background: 'var(--color-bg)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            {item.snippet}
          </p>
        )}
      </div>
    </li>
  );
}

export function InteractionTimeline({ interactions }: InteractionTimelineProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const sorted = [...interactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const filtered =
    activeFilter === 'all' ? sorted : sorted.filter((i) => i.type === activeFilter);

  return (
    <div
      className="rounded-xl p-4"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
      }}
    >
      <div className="mb-3 flex items-center gap-2">
        <h3 className="text-sm font-semibold">Interaction History</h3>
        <span
          className="rounded-full px-2 py-0.5 text-xs font-medium"
          style={{ background: 'var(--color-bg)', color: 'var(--color-text-muted)' }}
        >
          {interactions.length}
        </span>
      </div>

      <div className="mb-3 flex gap-1">
        {FILTER_TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveFilter(key)}
            className="rounded-full px-3 py-1 text-xs font-medium transition-colors"
            style={
              activeFilter === key
                ? { background: 'var(--color-primary)', color: '#fff' }
                : {
                    background: 'var(--color-bg)',
                    color: 'var(--color-text-muted)',
                    border: '1px solid var(--color-border)',
                  }
            }
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-6 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
          No {activeFilter === 'all' ? '' : activeFilter} interactions found.
        </p>
      ) : (
        <ul className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
          {filtered.map((item) => (
            <InteractionRow key={item.id} item={item} />
          ))}
        </ul>
      )}
    </div>
  );
}
