'use client';

import { Search, RefreshCw } from 'lucide-react';
import { useState } from 'react';

interface TopBarProps {
  title: string;
  subtitle?: string;
  onSearch?: (q: string) => void;
  actions?: React.ReactNode;
}

export function TopBar({ title, subtitle, onSearch, actions }: TopBarProps) {
  const [q, setQ] = useState('');

  return (
    <header
      className="flex items-center gap-4 px-6 h-14 border-b flex-shrink-0"
      style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      {/* Title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-sm font-semibold text-gray-900 truncate">{title}</h1>
        {subtitle && <p className="text-xs text-gray-500 truncate">{subtitle}</p>}
      </div>

      {/* Search */}
      {onSearch && (
        <div className="relative w-64">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search contacts..."
            value={q}
            onChange={e => { setQ(e.target.value); onSearch(e.target.value); }}
            className="w-full pl-8 pr-3 py-1.5 text-sm rounded-md border outline-none focus:ring-2 focus:ring-[#1F3864]/20"
            style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg)' }}
          />
        </div>
      )}

      {actions}
    </header>
  );
}
