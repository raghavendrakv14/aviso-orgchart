'use client';

import { useState } from 'react';
import { SellerConnection } from '@/types';

interface SellerConnectionsListProps {
  connections: SellerConnection[];
}

const interactionIcon: Record<string, string> = {
  email: '✉️',
  call: '📞',
  meeting: '📅',
};

export function SellerConnectionsList({ connections }: SellerConnectionsListProps) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? connections : connections.slice(0, 3);

  if (connections.length === 0) {
    return <p className="text-xs text-gray-400 italic">No seller connections logged.</p>;
  }

  return (
    <div className="space-y-2">
      {visible.map(sc => (
        <div key={sc.sellerId} className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
            style={{ background: sc.avatarColor }}
          >
            {sc.initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-900 leading-tight">{sc.name}</p>
            <p className="text-[10px] text-gray-400">{sc.title}</p>
          </div>
          <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
            <span className="text-xs font-semibold text-gray-700">{sc.totalCount90d}×</span>
            <span className="text-[9px] text-gray-400">
              {interactionIcon[sc.lastInteractionType]} 90d
            </span>
          </div>
        </div>
      ))}
      {connections.length > 3 && (
        <button
          onClick={() => setExpanded(v => !v)}
          className="text-[10px] text-blue-600 hover:underline font-medium"
        >
          {expanded ? 'Show less' : `+${connections.length - 3} more`}
        </button>
      )}
    </div>
  );
}
