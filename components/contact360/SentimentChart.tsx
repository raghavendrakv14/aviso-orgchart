'use client';

import { useMemo, useRef, useState } from 'react';
import { EmotionDataPoint } from '@/types';
import { InteractionItem } from '@/types/contact360';

interface SentimentChartProps {
  emotionHistory: EmotionDataPoint[];
  interactions?: InteractionItem[];
}

const VW = 600;
const VH = 200;
const PAD = { top: 16, right: 72, bottom: 32, left: 36 };
const CW = VW - PAD.left - PAD.right;
const CH = VH - PAD.top - PAD.bottom;

const ZONES = [
  { min: 0, max: 30, fill: '#FEE2E2', label: 'At Risk' },
  { min: 30, max: 55, fill: '#FED7AA', label: 'Cooling' },
  { min: 55, max: 75, fill: '#FEF9C3', label: 'Neutral' },
  { min: 75, max: 100, fill: '#DCFCE7', label: 'Positive' },
] as const;

function toY(score: number) {
  return PAD.top + CH - (score / 100) * CH;
}

function zoneColor(score: number): string {
  if (score < 30) return '#EF4444';
  if (score < 55) return '#F97316';
  if (score < 75) return '#EAB308';
  return '#22C55E';
}

interface Tooltip {
  x: number;
  y: number;
  label: string;
  score: number;
}

export function SentimentChart({ emotionHistory, interactions }: SentimentChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);

  const points = useMemo(() => {
    const sorted = [...emotionHistory].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    if (sorted.length === 0) return [];
    const step = sorted.length > 1 ? CW / (sorted.length - 1) : 0;
    return sorted.map((pt, i) => ({
      cx: PAD.left + i * step,
      cy: toY(pt.score),
      score: pt.score,
      label: new Date(pt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    }));
  }, [emotionHistory]);

  const monthLabels = useMemo(() => {
    const sorted = [...emotionHistory].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    const seen = new Set<string>();
    return sorted.reduce<{ label: string; x: number }[]>((acc, pt, i) => {
      const d = new Date(pt.date);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      const step = sorted.length > 1 ? CW / (sorted.length - 1) : 0;
      if (!seen.has(key)) {
        seen.add(key);
        acc.push({ label: d.toLocaleDateString('en-US', { month: 'short' }), x: PAD.left + i * step });
      }
      return acc;
    }, []);
  }, [emotionHistory]);

  const polyline = points.map((p) => `${p.cx},${p.cy}`).join(' ');
  const currentScore = points.length > 0 ? points[points.length - 1].score : null;
  const interactionCount = interactions?.length ?? 0;

  function handleMouseMove(e: React.MouseEvent<SVGSVGElement>) {
    if (!svgRef.current || points.length === 0) return;
    const rect = svgRef.current.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * VW;
    const closest = points.reduce((best, p) =>
      Math.abs(p.cx - mx) < Math.abs(best.cx - mx) ? p : best
    );
    setTooltip({ x: closest.cx, y: closest.cy, label: closest.label, score: closest.score });
  }

  return (
    <div
      className="rounded-xl p-4"
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Sentiment Trend</h3>
        <div className="flex items-center gap-2">
          {interactionCount > 0 && (
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {interactionCount} interactions
            </span>
          )}
          {currentScore !== null && (
            <span
              className="rounded-full px-2.5 py-0.5 text-sm font-bold"
              style={{ background: zoneColor(currentScore) + '22', color: zoneColor(currentScore) }}
            >
              {currentScore}
            </span>
          )}
        </div>
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${VW} ${VH}`}
        className="w-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTooltip(null)}
      >
        {ZONES.map((z) => (
          <rect key={z.label} x={PAD.left} y={toY(z.max)} width={CW} height={toY(z.min) - toY(z.max)} fill={z.fill} />
        ))}
        {ZONES.map((z) => (
          <text key={`lbl-${z.label}`} x={PAD.left + CW + 6} y={(toY(z.min) + toY(z.max)) / 2 + 4} fontSize={9} fill="#6B7280">
            {z.label}
          </text>
        ))}

        {/* Threshold at 55 */}
        <line x1={PAD.left} y1={toY(55)} x2={PAD.left + CW} y2={toY(55)} stroke="#F97316" strokeWidth={1} strokeDasharray="4 3" />

        {/* Y-axis */}
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={PAD.left - 4} y1={toY(v)} x2={PAD.left} y2={toY(v)} stroke="#D1D5DB" strokeWidth={1} />
            <text x={PAD.left - 6} y={toY(v) + 4} fontSize={9} fill="#9CA3AF" textAnchor="end">{v}</text>
          </g>
        ))}

        {/* X-axis month labels */}
        {monthLabels.map(({ label, x }) => (
          <text key={`ml-${label}-${x}`} x={x} y={PAD.top + CH + 14} fontSize={9} fill="#9CA3AF" textAnchor="middle">{label}</text>
        ))}

        {points.length > 1 && (
          <polyline points={polyline} fill="none" stroke="#1F3864" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        )}
        {points.map((p, i) => (
          <circle key={i} cx={p.cx} cy={p.cy} r={4} fill={zoneColor(p.score)} stroke="#fff" strokeWidth={1.5} />
        ))}

        {tooltip && (
          <g>
            <line x1={tooltip.x} y1={PAD.top} x2={tooltip.x} y2={PAD.top + CH} stroke="#1F3864" strokeWidth={1} strokeDasharray="3 2" strokeOpacity={0.4} />
            <rect x={tooltip.x - 36} y={tooltip.y - 28} width={72} height={22} rx={4} fill="#1F3864" />
            <text x={tooltip.x} y={tooltip.y - 13} fontSize={10} fill="#fff" textAnchor="middle">
              {tooltip.label} · {tooltip.score}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
