'use client';

import { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Mail, Lock, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Contact } from '@/types';
import { getEmotionColor, getEmotionBgColor, getEmotionLabel, formatRelativeDate } from '@/lib/utils';

interface TabularViewProps {
  contacts: Contact[];
  onContactClick: (contact: Contact) => void;
  selectedContactId?: string;
}

type SortKey = 'name' | 'title' | 'emotion' | 'touches' | 'lastActivityDate';
type SortDir = 'asc' | 'desc';

const roleColors: Record<string, string> = {
  champion: '#16A34A',
  economic_buyer: '#1D4ED8',
  blocker: '#DC2626',
  influencer: '#7C3AED',
  user: '#0369A1',
  coach: '#D97706',
};

const roleLabels: Record<string, string> = {
  champion: 'Champion',
  economic_buyer: 'Econ. Buyer',
  blocker: 'Blocker',
  influencer: 'Influencer',
  user: 'User',
  coach: 'Coach',
};

export function TabularView({ contacts, onContactClick, selectedContactId }: TabularViewProps) {
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  const sorted = useMemo(() => {
    const arr = [...contacts];
    arr.sort((a, b) => {
      let av: string | number, bv: string | number;
      switch (sortKey) {
        case 'name': av = a.name; bv = b.name; break;
        case 'title': av = a.title; bv = b.title; break;
        case 'emotion': {
          const order = { positive: 0, neutral: 1, cooling: 2, negative: 3 };
          av = order[a.emotion]; bv = order[b.emotion]; break;
        }
        case 'touches': av = a.touches; bv = b.touches; break;
        case 'lastActivityDate': av = a.lastActivityDate; bv = b.lastActivityDate; break;
        default: av = a.name; bv = b.name;
      }
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [contacts, sortKey, sortDir]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ChevronUp className="w-3 h-3 text-gray-300" />;
    return sortDir === 'asc'
      ? <ChevronUp className="w-3 h-3 text-gray-600" />
      : <ChevronDown className="w-3 h-3 text-gray-600" />;
  };

  const TrendIcon = ({ trend }: { trend: Contact['emotionTrend'] }) => {
    if (trend === 'improving') return <TrendingUp className="w-3 h-3 text-green-500" />;
    if (trend === 'declining') return <TrendingDown className="w-3 h-3 text-red-500" />;
    return <Minus className="w-3 h-3 text-gray-300" />;
  };

  return (
    <div className="flex-1 overflow-auto">
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr style={{ background: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}>
            {[
              { key: 'name' as SortKey, label: 'Name', width: 'w-48' },
              { key: 'title' as SortKey, label: 'Title', width: 'w-56' },
              { key: null, label: 'Roles', width: 'w-32' },
              { key: 'emotion' as SortKey, label: 'Sentiment', width: 'w-28' },
              { key: 'touches' as SortKey, label: 'Touches', width: 'w-16' },
              { key: 'lastActivityDate' as SortKey, label: 'Last Activity', width: 'w-24' },
              { key: null, label: 'Reporting', width: 'w-24' },
            ].map(({ key, label, width }) => (
              <th
                key={label}
                className={`text-left px-3 py-2.5 font-semibold text-gray-500 uppercase tracking-wide text-[10px] sticky top-0 ${width}`}
                style={{ background: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}
              >
                {key ? (
                  <button
                    onClick={() => handleSort(key)}
                    className="flex items-center gap-1 hover:text-gray-700"
                  >
                    {label}
                    <SortIcon col={key} />
                  </button>
                ) : label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((contact, i) => {
            const emotionColor = getEmotionColor(contact.emotion);
            const emotionBg = getEmotionBgColor(contact.emotion);
            const isSelected = contact.id === selectedContactId;
            const lastScore = contact.emotionHistory[contact.emotionHistory.length - 1]?.score;

            return (
              <tr
                key={contact.id}
                onClick={() => onContactClick(contact)}
                className="cursor-pointer border-b transition-colors"
                style={{
                  borderColor: 'var(--color-border)',
                  background: isSelected ? '#EBF0F8' : i % 2 === 0 ? 'white' : '#FAFBFC',
                }}
                onMouseEnter={e => {
                  if (!isSelected) (e.currentTarget as HTMLTableRowElement).style.background = '#F5F7FF';
                }}
                onMouseLeave={e => {
                  if (!isSelected) (e.currentTarget as HTMLTableRowElement).style.background = i % 2 === 0 ? 'white' : '#FAFBFC';
                }}
              >
                {/* Name */}
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0"
                      style={{ background: contact.avatarColor }}
                    >
                      {contact.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-gray-900 truncate max-w-[120px]">{contact.name}</span>
                        {contact.isLocked && <Lock className="w-2.5 h-2.5 text-[#E8590C] flex-shrink-0" />}
                      </div>
                      {!contact.isActive && (
                        <span className="text-[9px] text-gray-400">Inactive</span>
                      )}
                    </div>
                  </div>
                </td>

                {/* Title */}
                <td className="px-3 py-2.5">
                  <span className="text-gray-700 truncate block max-w-[200px]">{contact.title}</span>
                  <span className="text-gray-400 text-[10px]">{contact.department}</span>
                </td>

                {/* Roles */}
                <td className="px-3 py-2.5">
                  <div className="flex flex-wrap gap-0.5">
                    {contact.roles.length === 0 ? (
                      <span className="text-gray-300">—</span>
                    ) : contact.roles.map(r => (
                      <span
                        key={r}
                        className="text-[9px] px-1 py-0.5 rounded font-medium"
                        style={{ color: roleColors[r] ?? '#6B7280', background: roleColors[r] ? `${roleColors[r]}15` : '#F3F4F6' }}
                      >
                        {roleLabels[r] ?? r}
                      </span>
                    ))}
                  </div>
                </td>

                {/* Sentiment */}
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full"
                      style={{ color: emotionColor, background: emotionBg }}
                    >
                      {getEmotionLabel(contact.emotion)}
                    </span>
                    <TrendIcon trend={contact.emotionTrend} />
                    {lastScore !== undefined && (
                      <span className="text-gray-400">{lastScore}</span>
                    )}
                  </div>
                </td>

                {/* Touches */}
                <td className="px-3 py-2.5">
                  <span className="font-semibold text-gray-700">{contact.touches}</span>
                </td>

                {/* Last activity */}
                <td className="px-3 py-2.5">
                  <div>
                    <span className="text-gray-700">{formatRelativeDate(contact.lastActivityDate)}</span>
                    <p className="text-gray-400 capitalize text-[10px]">{contact.lastActivityType}</p>
                  </div>
                </td>

                {/* Reporting confidence */}
                <td className="px-3 py-2.5">
                  <span
                    className="text-[9px] font-medium px-1.5 py-0.5 rounded capitalize"
                    style={{
                      background: contact.reportingConfidence === 'confirmed' ? '#DCFCE7' :
                                  contact.reportingConfidence === 'likely' ? '#FEF3C7' : '#FEE2E2',
                      color: contact.reportingConfidence === 'confirmed' ? '#16A34A' :
                             contact.reportingConfidence === 'likely' ? '#D97706' : '#DC2626',
                    }}
                  >
                    {contact.reportingConfidence ?? 'unknown'}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
