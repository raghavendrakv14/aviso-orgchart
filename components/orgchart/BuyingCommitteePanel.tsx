'use client';

import { X, Users, Lightbulb } from 'lucide-react';
import { Contact, BuyingCommitteeRecommendation, ContactRole } from '@/types';
import { CoverageGrid } from './CoverageGrid';
import { RecommendationCard } from './RecommendationCard';
import { contactsMap } from '@/data/contacts';

interface BuyingCommitteePanelProps {
  accountId: string;
  contacts: Contact[];
  recommendations: BuyingCommitteeRecommendation[];
  onClose: () => void;
  onAcceptRec: (recId: string, contactId: string, role: ContactRole) => void;
  onRejectRec: (recId: string) => void;
}

export function BuyingCommitteePanel({
  contacts, recommendations, onClose, onAcceptRec, onRejectRec,
}: BuyingCommitteePanelProps) {
  const committeeContacts = contacts.filter(c =>
    c.isBuyingCommittee || c.roles.some(r => ['champion', 'economic_buyer', 'technical_buyer'].includes(r))
  );

  const pendingRecs = recommendations.filter(r => {
    const c = contactsMap[r.contactId];
    return c && !c.isBuyingCommittee;
  });

  return (
    <div className="absolute top-0 right-0 bottom-0 w-80 bg-white border-l shadow-xl z-20 flex flex-col overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-purple-600" />
          <span className="text-sm font-semibold text-gray-900">Buying Committee</span>
        </div>
        <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 transition-colors">
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Coverage Grid */}
        <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Role Coverage</p>
          <CoverageGrid contacts={committeeContacts} />
        </div>

        {/* Current Members */}
        <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">
            Members <span className="font-normal text-gray-500 normal-case">({committeeContacts.length})</span>
          </p>
          {committeeContacts.length === 0 ? (
            <p className="text-xs text-gray-400 italic">No committee members assigned yet.</p>
          ) : (
            <div className="space-y-2">
              {committeeContacts.map(c => (
                <div key={c.id} className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0" style={{ background: c.avatarColor }}>
                    {c.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-900 truncate">{c.name}</p>
                    <div className="flex flex-wrap gap-1 mt-0.5">
                      {c.roles.map(r => (
                        <span key={r} className="text-[8px] font-semibold px-1 py-0.5 rounded-full uppercase" style={{ color: '#7C3AED', background: '#F3E8FF' }}>
                          {r.replace(/_/g, ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* AI Recommendations */}
        {pendingRecs.length > 0 && (
          <div className="px-4 py-3">
            <div className="flex items-center gap-1.5 mb-2">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
                AI Recommendations <span className="font-normal text-gray-500 normal-case">({pendingRecs.length})</span>
              </p>
            </div>
            <div className="space-y-2">
              {pendingRecs.map(rec => {
                const c = contactsMap[rec.contactId];
                if (!c) return null;
                return (
                  <RecommendationCard
                    key={rec.id}
                    rec={rec}
                    contactName={c.name}
                    contactTitle={c.title}
                    contactInitials={c.initials}
                    contactAvatarColor={c.avatarColor}
                    onAccept={(recId, role) => onAcceptRec(recId, rec.contactId, role)}
                    onReject={onRejectRec}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
