import Link from 'next/link';
import { Users, GitBranch, AlertCircle, Clock, Building2 } from 'lucide-react';
import { Account } from '@/types';
import { formatRelativeDate, getEmotionColor } from '@/lib/utils';

interface AccountCardProps {
  account: Account;
}

const industryColors: Record<string, string> = {
  'Semiconductors & AI': '#7C3AED',
  'Cloud & Enterprise Software': '#0369A1',
  'AI Research & Products': '#065F46',
  'AI Safety & Research': '#1F3864',
  'Cloud Data Services': '#B45309',
  'Technology & Infrastructure': '#DC2626',
};

export function AccountCard({ account }: AccountCardProps) {
  const color = industryColors[account.industry] ?? '#1F3864';

  return (
    <Link href={`/orgchart/${account.id}`} className="block group">
      <div
        className="rounded-lg border bg-white p-5 hover:shadow-md transition-shadow cursor-pointer"
        style={{ borderColor: 'var(--color-border)' }}
      >
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-white text-sm font-bold"
            style={{ background: color }}
          >
            <Building2 className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-gray-900 text-sm group-hover:text-[#1F3864] transition-colors">
                {account.name}
              </h3>
              {account.ticker && (
                <span className="text-xs text-gray-400 font-mono">{account.ticker}</span>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-0.5 truncate">{account.industry}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="flex flex-col items-center py-2 rounded-md bg-gray-50">
            <Users className="w-3.5 h-3.5 text-gray-400 mb-0.5" />
            <span className="text-sm font-semibold text-gray-900">{account.contacts}</span>
            <span className="text-xs text-gray-400">Contacts</span>
          </div>
          <div className="flex flex-col items-center py-2 rounded-md bg-gray-50">
            <GitBranch className="w-3.5 h-3.5 text-gray-400 mb-0.5" />
            <span className="text-sm font-semibold text-gray-900">{account.hasChart ? '1' : '0'}</span>
            <span className="text-xs text-gray-400">Chart</span>
          </div>
          <div
            className="flex flex-col items-center py-2 rounded-md"
            style={{
              background: account.pendingDiffs > 0 ? '#FFF7ED' : '#F9FAFB',
            }}
          >
            <AlertCircle
              className="w-3.5 h-3.5 mb-0.5"
              style={{ color: account.pendingDiffs > 0 ? '#EA580C' : '#9CA3AF' }}
            />
            <span
              className="text-sm font-semibold"
              style={{ color: account.pendingDiffs > 0 ? '#EA580C' : '#111827' }}
            >
              {account.pendingDiffs}
            </span>
            <span className="text-xs text-gray-400">Updates</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">{account.size}</span>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Clock className="w-3 h-3" />
            <span>{formatRelativeDate(account.lastUpdated)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
