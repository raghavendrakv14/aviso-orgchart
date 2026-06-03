'use client';

import { Contact } from '@/types';
import { EngagementGradeBadge } from '@/components/ui/EngagementGradeBadge';
import { formatRelativeDate } from '@/lib/utils';
import { engagementGradeByContactId } from '@/data/engagementGrades';

interface InteractionMetricsRowProps {
  contact: Contact;
}

export function InteractionMetricsRow({ contact }: InteractionMetricsRowProps) {
  const grade = contact.engagementGrade ?? engagementGradeByContactId[contact.id];
  const history = contact.emotionHistory;
  const trendLabel = contact.emotionTrend === 'improving' ? '↑' : contact.emotionTrend === 'declining' ? '↓' : '→';
  const trendColor = contact.emotionTrend === 'improving' ? '#059669' : contact.emotionTrend === 'declining' ? '#DC2626' : '#6B7280';

  return (
    <div className="grid grid-cols-5 gap-1.5">
      <div className="rounded-md bg-gray-50 p-2 flex flex-col items-center text-center">
        <span className="text-base font-bold text-gray-900">{contact.touches}</span>
        <span className="text-[9px] text-gray-500 leading-tight mt-0.5">Total</span>
      </div>
      <div className="rounded-md bg-gray-50 p-2 flex flex-col items-center text-center">
        <span className="text-[10px] font-semibold text-gray-900 leading-tight">{formatRelativeDate(contact.lastActivityDate)}</span>
        <span className="text-[9px] text-gray-500 leading-tight mt-0.5">Last</span>
      </div>
      <div className="rounded-md bg-gray-50 p-2 flex flex-col items-center text-center">
        <span className="text-base font-bold text-gray-900">{contact.avgResponseHours ?? '—'}</span>
        <span className="text-[9px] text-gray-500 leading-tight mt-0.5">Avg hrs</span>
      </div>
      <div className="rounded-md bg-gray-50 p-2 flex flex-col items-center text-center">
        <span className="text-base font-bold" style={{ color: trendColor }}>{trendLabel}</span>
        <span className="text-[9px] text-gray-500 leading-tight mt-0.5">Trend</span>
      </div>
      <div className="rounded-md bg-gray-50 p-2 flex flex-col items-center text-center">
        {grade ? <EngagementGradeBadge grade={grade} size="sm" /> : <span className="text-[10px] text-gray-400">—</span>}
        <span className="text-[9px] text-gray-500 leading-tight mt-0.5">Grade</span>
      </div>
    </div>
  );
}
