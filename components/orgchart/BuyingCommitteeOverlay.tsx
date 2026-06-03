'use client';

import { useReactFlow } from '@xyflow/react';
import { useMemo } from 'react';

interface BuyingCommitteeOverlayProps {
  committeeContactIds: Set<string>;
}

const legend = [
  { label: 'Champion', color: '#16A34A' },
  { label: 'Econ. Buyer', color: '#1D4ED8' },
  { label: 'Tech. Buyer', color: '#6D28D9' },
  { label: 'Influencer', color: '#7C3AED' },
  { label: 'Coach', color: '#D97706' },
];

export function BuyingCommitteeOverlay({ committeeContactIds }: BuyingCommitteeOverlayProps) {
  const { getNodes } = useReactFlow();

  const boundary = useMemo(() => {
    const nodes = getNodes().filter(n => committeeContactIds.has(n.id));
    if (nodes.length === 0) return null;

    const NODE_W = 200;
    const NODE_H = 90;
    const PAD = 24;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const n of nodes) {
      minX = Math.min(minX, n.position.x);
      minY = Math.min(minY, n.position.y);
      maxX = Math.max(maxX, n.position.x + NODE_W);
      maxY = Math.max(maxY, n.position.y + NODE_H);
    }

    return {
      x: minX - PAD,
      y: minY - PAD,
      w: maxX - minX + PAD * 2,
      h: maxY - minY + PAD * 2,
    };
  }, [getNodes, committeeContactIds]);

  if (!boundary) return null;

  return (
    <>
      {/* Dashed boundary rect — rendered as absolute overlay using React Flow viewport coordinates */}
      <svg
        className="absolute inset-0 pointer-events-none"
        style={{ overflow: 'visible', zIndex: 5 }}
      >
        <rect
          x={boundary.x}
          y={boundary.y}
          width={boundary.w}
          height={boundary.h}
          rx={12}
          fill="rgba(124,58,237,0.04)"
          stroke="#7C3AED"
          strokeWidth={1.5}
          strokeDasharray="6 4"
        />
        <text
          x={boundary.x + 10}
          y={boundary.y - 8}
          fontSize={10}
          fontWeight={600}
          fill="#7C3AED"
          fontFamily="system-ui,sans-serif"
        >
          Buying Committee
        </text>
      </svg>

      {/* Legend — bottom-left of canvas, not affected by viewport pan */}
      <div className="absolute bottom-20 left-4 z-10 bg-white border rounded-lg px-3 py-2 shadow-md flex items-center gap-3" style={{ borderColor: 'var(--color-border)' }}>
        <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide mr-1">Roles</span>
        {legend.map(l => (
          <div key={l.label} className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: l.color }} />
            <span className="text-[10px] text-gray-600">{l.label}</span>
          </div>
        ))}
      </div>
    </>
  );
}
