'use client';

import { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import { AccountCard } from './AccountCard';
import { accounts } from '@/data/accounts';

export function AccountsDashboard() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'with_updates'>('all');

  const filtered = useMemo(() =>
    accounts.filter(a => {
      const matchesQuery = a.name.toLowerCase().includes(query.toLowerCase()) ||
        a.industry.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === 'all' || (filter === 'with_updates' && a.pendingDiffs > 0);
      return matchesQuery && matchesFilter;
    }),
    [query, filter],
  );

  const totalUpdates = accounts.reduce((sum, a) => sum + a.pendingDiffs, 0);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Summary banner */}
      {totalUpdates > 0 && (
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-lg mb-5 text-sm"
          style={{ background: '#FFF7ED', border: '1px solid #FED7AA' }}
        >
          <div className="w-2 h-2 rounded-full bg-[#EA580C] animate-pulse flex-shrink-0" />
          <span className="text-[#9A3412] font-medium">
            {totalUpdates} pending org chart updates across {accounts.filter(a => a.pendingDiffs > 0).length} accounts
          </span>
          <button
            onClick={() => setFilter('with_updates')}
            className="ml-auto text-xs font-medium text-[#EA580C] hover:underline"
          >
            View accounts with updates
          </button>
        </div>
      )}

      {/* Filter bar */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search accounts..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-sm rounded-md border outline-none focus:ring-2 focus:ring-[#1F3864]/20"
            style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}
          />
        </div>
        <div className="flex items-center gap-1 rounded-md border p-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}>
          {(['all', 'with_updates'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3 py-1 text-xs rounded font-medium transition-colors"
              style={{
                background: filter === f ? 'var(--color-primary)' : 'transparent',
                color: filter === f ? '#fff' : 'var(--color-text-muted)',
              }}
            >
              {f === 'all' ? 'All' : 'Has Updates'}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(account => (
          <AccountCard key={account.id} account={account} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-sm">No accounts match your search.</p>
        </div>
      )}
    </div>
  );
}
