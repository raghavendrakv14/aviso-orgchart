'use client';

import { EmotionDataPoint } from '@/types';
import { getEmotionColor } from '@/lib/utils';

interface EngagementSparklineProps {
  history: EmotionDataPoint[];
  color?: string;
  width?: number;
  height?: number;
}

export function EngagementSparkline({ history, color = '#1F3864', width = 180, height = 40 }: EngagementSparklineProps) {
  if (history.length < 2) return null;

  const pts = history.map((d, i) => {
    const x = (i / (history.length - 1)) * (width - 8) + 4;
    const y = height - 4 - ((d.score / 100) * (height - 8));
    return { x, y, score: d.score };
  });

  const pointsStr = pts.map(p => `${p.x},${p.y}`).join(' ');

  // Filled area
  const areaPath = [
    `M${pts[0].x},${height - 2}`,
    ...pts.map(p => `L${p.x},${p.y}`),
    `L${pts[pts.length - 1].x},${height - 2}`,
    'Z',
  ].join(' ');

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id={`sg-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#sg-${color.replace('#', '')})`} />
      <polyline
        points={pointsStr}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="2" fill={color} />
      ))}
    </svg>
  );
}
