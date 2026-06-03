'use client';

import { useState, useCallback } from 'react';
import { X, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { OrgChartCanvas } from '@/components/orgchart/OrgChartCanvas';
import { contactsByAccount } from '@/data/contacts';
import { accountsMap } from '@/data/accounts';
import { Contact } from '@/types';
import { getEmotionColor, getEmotionBgColor, getEmotionLabel } from '@/lib/utils';

interface OrgChartArtifactPanelProps {
  accountId: string;
  onClose: () => void;
}

function ContactPopover({ contact, onClose }: { contact: Contact; onClose: () => void }) {
  const score = contact.emotionHistory[contact.emotionHistory.length - 1]?.score ?? 0;
  const emotionColor = getEmotionColor(contact.emotion);
  const emotionBg = getEmotionBgColor(contact.emotion);

  return (
    <div
      className="absolute bottom-4 left-4 z-20 w-64 rounded-xl border bg-white shadow-xl p-3"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div className="flex items-start gap-2 mb-2">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
          style={{ background: contact.avatarColor }}
        >
          {contact.initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-900">{contact.name}</p>
          <p className="text-[10px] text-gray-500 truncate">{contact.title}</p>
        </div>
        <button onClick={onClose} className="p-0.5 rounded hover:bg-gray-100">
          <X className="w-3 h-3 text-gray-400" />
        </button>
      </div>
      <div className="flex items-center justify-between">
        <span
          className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
          style={{ color: emotionColor, background: emotionBg }}
        >
          {getEmotionLabel(contact.emotion)}
        </span>
        <span className="text-sm font-bold" style={{ color: emotionColor }}>{score}/100</span>
      </div>
      {contact.roles.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-1">
          {contact.roles.map(r => (
            <span key={r} className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-600">
              {r.replace(/_/g, ' ')}
            </span>
          ))}
        </div>
      )}
      <a
        href={`/contact/${contact.id}`}
        className="mt-2 flex items-center gap-1 text-[10px] font-medium hover:underline"
        style={{ color: 'var(--color-primary)' }}
      >
        <ExternalLink className="w-2.5 h-2.5" />
        View full profile
      </a>
    </div>
  );
}

export function OrgChartArtifactPanel({ accountId, onClose }: OrgChartArtifactPanelProps) {
  const contacts = contactsByAccount[accountId] ?? [];
  const account = accountsMap[accountId];
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isNarrow, setIsNarrow] = useState(false);

  const handleContactClick = useCallback((contact: Contact) => {
    setSelectedContact(prev => prev?.id === contact.id ? null : contact);
  }, []);

  return (
    <div
      className="flex flex-col h-full border-l flex-shrink-0 transition-all duration-200"
      style={{
        width: isNarrow ? 320 : 520,
        borderColor: 'var(--color-border)',
        background: 'var(--color-bg)',
      }}
    >
      {/* Panel header */}
      <div
        className="flex items-center gap-2 px-3 py-2.5 border-b flex-shrink-0"
        style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}
      >
        <button
          onClick={() => setIsNarrow(p => !p)}
          className="p-1 rounded hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
          title={isNarrow ? 'Expand panel' : 'Narrow panel'}
        >
          {isNarrow ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        </button>

        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-800 truncate">
            {account?.name ?? accountId} Org Chart
          </p>
          <p className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
            {contacts.length} contacts · Click node for details
          </p>
        </div>

        <a
          href={`/orgchart/${accountId}`}
          className="flex items-center gap-1 text-[10px] font-medium px-2 py-1 rounded-md border transition-colors hover:bg-gray-50 flex-shrink-0"
          style={{ borderColor: 'var(--color-border)', color: 'var(--color-primary)' }}
          title="Open full chart page"
        >
          <ExternalLink className="w-3 h-3" />
          {!isNarrow && 'Full chart'}
        </a>

        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-gray-100 transition-colors flex-shrink-0"
        >
          <X className="w-3.5 h-3.5 text-gray-400" />
        </button>
      </div>

      {/* Chart canvas */}
      <div className="flex-1 relative overflow-hidden">
        <OrgChartCanvas
          contacts={contacts}
          onContactClick={handleContactClick}
          selectedContactId={selectedContact?.id}
        />

        {selectedContact && (
          <ContactPopover
            contact={selectedContact}
            onClose={() => setSelectedContact(null)}
          />
        )}
      </div>
    </div>
  );
}
