'use client';

import { EngagementGrade } from '@/types';
import { gradeColor, gradeBg } from '@/data/engagementGrades';

interface EngagementGradeBadgeProps {
  grade: EngagementGrade;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

export function EngagementGradeBadge({ grade, size = 'sm', showLabel = false }: EngagementGradeBadgeProps) {
  const color = gradeColor[grade];
  const bg = gradeBg[grade];

  if (size === 'md') {
    return (
      <div className="flex items-center gap-1.5">
        <span
          className="text-sm font-bold px-2 py-0.5 rounded"
          style={{ color, background: bg, border: `1px solid ${color}22` }}
        >
          {grade}
        </span>
        {showLabel && <span className="text-xs text-gray-500">Engagement Grade</span>}
      </div>
    );
  }

  return (
    <span
      className="text-[10px] font-bold px-1.5 py-0.5 rounded"
      style={{ color, background: bg, border: `1px solid ${color}22` }}
      title={`Engagement Grade: ${grade}`}
    >
      {grade}
    </span>
  );
}
