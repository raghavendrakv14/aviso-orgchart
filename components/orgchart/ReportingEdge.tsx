'use client';

import { memo } from 'react';
import { EdgeProps, getBezierPath, EdgeLabelRenderer } from '@xyflow/react';
import { ConfidenceLevel } from '@/types';

interface ReportingEdgeData {
  confidence: ConfidenceLevel;
}

const strokeDash: Record<ConfidenceLevel, string> = {
  confirmed: 'none',
  likely: '6 3',
  unlikely: '2 4',
};

const strokeColor: Record<ConfidenceLevel, string> = {
  confirmed: '#94A3B8',
  likely: '#CBD5E1',
  unlikely: '#E2E8F0',
};

export const ReportingEdge = memo(function ReportingEdge({
  id, sourceX, sourceY, targetX, targetY,
  sourcePosition, targetPosition, data,
}: EdgeProps) {
  const { confidence = 'confirmed' } = (data ?? {}) as unknown as ReportingEdgeData;
  const [path] = getBezierPath({ sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition });

  return (
    <path
      id={id}
      d={path}
      fill="none"
      stroke={strokeColor[confidence]}
      strokeWidth={confidence === 'confirmed' ? 1.5 : 1.5}
      strokeDasharray={strokeDash[confidence]}
      strokeLinecap="round"
    />
  );
});
