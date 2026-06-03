'use client';

import { OpenDeal } from '@/types';
import { EngagementGradeBadge } from '@/components/ui/EngagementGradeBadge';

interface OpenDealsListProps {
  deals: OpenDeal[];
  contactName: string;
}

const stageColor: Record<string, string> = {
  'Discovery': '#6B7280',
  'Proposal': '#0284C7',
  'Negotiation': '#7C3AED',
  'Closed Won': '#059669',
  'Closed Lost': '#DC2626',
};

const urgencyDot: Record<string, string> = {
  high: '#DC2626',
  medium: '#F59E0B',
  low: '#6B7280',
};

export function OpenDealsList({ deals, contactName }: OpenDealsListProps) {
  const top = deals.slice(0, 2);
  const rest = deals.length - 2;

  if (deals.length === 0) {
    return <p className="text-xs text-gray-400 italic">No open deals found.</p>;
  }

  return (
    <div className="space-y-2">
      {top.map(deal => (
        <div key={deal.id} className="rounded-md bg-gray-50 p-2.5">
          <div className="flex items-start gap-2">
            {deal.urgency && (
              <span
                className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                style={{ background: urgencyDot[deal.urgency] }}
              />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-900 leading-tight truncate">{deal.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full"
                  style={{ color: stageColor[deal.stage] ?? '#6B7280', background: `${stageColor[deal.stage] ?? '#6B7280'}18` }}
                >
                  {deal.stage}
                </span>
                <span className="text-[9px] text-gray-400">Close {deal.closeDate}</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
              <span className="text-xs font-semibold text-gray-700">${(deal.amount / 1_000).toFixed(0)}K</span>
              <EngagementGradeBadge grade={deal.contactGrade} size="sm" />
            </div>
          </div>
        </div>
      ))}
      {rest > 0 && (
        <p className="text-[10px] text-gray-400 font-medium">+{rest} more deal{rest > 1 ? 's' : ''}</p>
      )}
    </div>
  );
}
