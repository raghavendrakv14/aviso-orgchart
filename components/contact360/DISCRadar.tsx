'use client';

import { useEffect, useRef, useState } from 'react';
import { DISCProfile, DISCType } from '@/types/contact360';

interface DISCRadarProps {
  disc: DISCProfile;
}

const DISC_COLORS: Record<DISCType, string> = {
  D: '#DC2626',
  I: '#D97706',
  S: '#16A34A',
  C: '#2563EB',
};

const DISC_LABELS: Record<DISCType, string> = {
  D: 'Dominance',
  I: 'Influence',
  S: 'Steadiness',
  C: 'Conscientiousness',
};

const TYPE_BG: Record<DISCType, string> = {
  D: '#FEE2E2',
  I: '#FEF3C7',
  S: '#DCFCE7',
  C: '#DBEAFE',
};

// viewBox center and radius
const CX = 100;
const CY = 100;
const R = 72;

// Axis angles: D=top (270°), I=right (0°), S=bottom (90°), C=left (180°)
const AXES: { key: DISCType; angle: number }[] = [
  { key: 'D', angle: -90 },
  { key: 'I', angle: 0 },
  { key: 'S', angle: 90 },
  { key: 'C', angle: 180 },
];

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function axisPoint(angle: number, pct: number): { x: number; y: number } {
  return {
    x: CX + R * pct * Math.cos(toRad(angle)),
    y: CY + R * pct * Math.sin(toRad(angle)),
  };
}

function buildPolygonPoints(scores: DISCProfile['scores'], scale = 1): string {
  return AXES.map(({ key, angle }) => {
    const pct = (scores[key] / 100) * scale;
    const p = axisPoint(angle, pct);
    return `${p.x},${p.y}`;
  }).join(' ');
}

function buildGridPoints(pct: number): string {
  return AXES.map(({ angle }) => {
    const p = axisPoint(angle, pct);
    return `${p.x},${p.y}`;
  }).join(' ');
}

export function DISCRadar({ disc }: DISCRadarProps) {
  const [mounted, setMounted] = useState(false);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!hasAnimated.current) {
      hasAnimated.current = true;
      // Small delay so the CSS transition fires after first paint
      const id = setTimeout(() => setMounted(true), 30);
      return () => clearTimeout(id);
    }
  }, []);

  const scorePoints = buildPolygonPoints(disc.scores);
  const zeroPoints = buildPolygonPoints(disc.scores, 0);
  const typeColor = DISC_COLORS[disc.primary];
  const typeBg = TYPE_BG[disc.primary];

  return (
    <div className="flex flex-col items-center gap-2">
      <svg
        viewBox="0 0 200 200"
        className="w-full max-w-[220px]"
        aria-label="DISC radar chart"
      >
        {/* Background concentric grid polygons */}
        {[0.25, 0.5, 0.75, 1].map((pct) => (
          <polygon
            key={pct}
            points={buildGridPoints(pct)}
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="1"
          />
        ))}

        {/* Axis lines */}
        {AXES.map(({ key, angle }) => {
          const end = axisPoint(angle, 1);
          return (
            <line
              key={key}
              x1={CX}
              y1={CY}
              x2={end.x}
              y2={end.y}
              stroke="#E5E7EB"
              strokeWidth="1"
            />
          );
        })}

        {/* Score polygon — transitions from zero on mount */}
        <polygon
          points={mounted ? scorePoints : zeroPoints}
          fill="rgba(31,56,100,0.15)"
          stroke="#1F3864"
          strokeWidth="1.5"
          strokeLinejoin="round"
          style={{ transition: 'points 0.6s cubic-bezier(0.34,1.56,0.64,1)' }}
        />

        {/* Axis end circles + score labels */}
        {AXES.map(({ key, angle }) => {
          const tip = axisPoint(angle, 1);
          const score = disc.scores[key];
          const pct = score / 100;
          const scorePt = axisPoint(angle, pct);
          const color = DISC_COLORS[key];

          // Label offset: push text slightly past the tip
          const labelPct = 1.22;
          const labelPt = axisPoint(angle, labelPct);

          return (
            <g key={key}>
              {/* Axis tip circle */}
              <circle cx={tip.x} cy={tip.y} r="3" fill={color} opacity="0.25" />
              {/* Score dot */}
              <circle
                cx={mounted ? scorePt.x : CX}
                cy={mounted ? scorePt.y : CY}
                r="4"
                fill={color}
                style={{ transition: 'cx 0.6s ease, cy 0.6s ease' }}
              />
              {/* Score number next to dot */}
              <text
                x={mounted ? scorePt.x : CX}
                y={mounted ? scorePt.y - 6 : CY - 6}
                textAnchor="middle"
                fontSize="8"
                fontWeight="600"
                fill={color}
                style={{ transition: 'x 0.6s ease, y 0.6s ease' }}
              >
                {score}
              </text>
              {/* Axis label */}
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="7.5"
                fontWeight="500"
                fill="#6B7280"
              >
                {key}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Primary type badge */}
      <span
        className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
        style={{ color: typeColor, background: typeBg }}
      >
        {disc.primary} — {DISC_LABELS[disc.primary]}
      </span>
    </div>
  );
}
