'use client';

import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Lock } from 'lucide-react';
import { Contact } from '@/types';
import { getEmotionColor, getEmotionBgColor, getEmotionLabel, formatRelativeDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

const roleColors: Record<string, string> = {
  champion:        '#16A34A',
  economic_buyer:  '#1D4ED8',
  blocker:         '#DC2626',
  influencer:      '#7C3AED',
  user:            '#0369A1',
  coach:           '#D97706',
  technical_buyer: '#6D28D9',
};

const roleLabels: Record<string, string> = {
  champion:        'Champion',
  economic_buyer:  'Econ. Buyer',
  blocker:         'Blocker',
  influencer:      'Influencer',
  user:            'User',
  coach:           'Coach',
  technical_buyer: 'Tech. Buyer',
};

interface ContactNodeData {
  contact: Contact;
  isSelected?: boolean;
  isHighlighted?: boolean;
  isBuyingCommittee?: boolean;
  isDimmed?: boolean;
}

export const ContactNode = memo(function ContactNode({ data }: NodeProps) {
  const { contact, isSelected, isBuyingCommittee, isDimmed } = data as unknown as ContactNodeData;
  const emotionColor = getEmotionColor(contact.emotion);
  const emotionBg = getEmotionBgColor(contact.emotion);

  return (
    <>
      <Handle type="target" position={Position.Top} style={{ opacity: 0 }} />
      <div
        className={cn(
          'relative w-[200px] rounded-lg border bg-white cursor-pointer transition-all duration-150',
          isSelected && 'ring-2 ring-[#1F3864]',
          !contact.isActive && 'opacity-60',
          isDimmed && 'opacity-30',
        )}
        style={{
          borderColor: isBuyingCommittee ? '#7C3AED' : isSelected ? '#1F3864' : 'var(--color-border)',
          boxShadow: isBuyingCommittee
            ? '0 0 0 2px rgba(124,58,237,0.25)'
            : isSelected ? '0 0 0 2px rgba(31,56,100,0.2)' : 'var(--shadow-card)',
        }}
      >
        {isBuyingCommittee && (
          <div className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-purple-600 border-2 border-white z-10" title="Buying Committee" />
        )}
        {/* Emotion stripe */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5 rounded-t-lg"
          style={{ background: emotionColor }}
        />

        <div className="p-3 pt-2.5">
          {/* Avatar row */}
          <div className="flex items-start gap-2 mb-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
              style={{ background: contact.avatarColor }}
            >
              {contact.initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-gray-900 truncate">{contact.name}</span>
                {contact.isLocked && (
                  <Lock className="w-2.5 h-2.5 text-[#E8590C] flex-shrink-0" />
                )}
              </div>
              <p className="text-[10px] text-gray-500 truncate leading-tight">{contact.title}</p>
            </div>
          </div>

          {/* Roles */}
          {contact.roles.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {contact.roles.map(role => (
                <span
                  key={role}
                  className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full uppercase tracking-wide"
                  style={{
                    color: roleColors[role] ?? '#6B7280',
                    background: roleColors[role] ? `${roleColors[role]}18` : '#F3F4F6',
                  }}
                >
                  {roleLabels[role]}
                </span>
              ))}
            </div>
          )}

          {/* Emotion pill + last touch */}
          <div className="flex items-center justify-between">
            <span
              className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full"
              style={{ color: emotionColor, background: emotionBg }}
            >
              {getEmotionLabel(contact.emotion)}
            </span>
            <span className="text-[9px] text-gray-400">
              {formatRelativeDate(contact.lastActivityDate)}
            </span>
          </div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0 }} />
    </>
  );
});
