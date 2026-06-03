import { Contact } from '@/types';
import { getEmotionColor } from '@/lib/utils';
import { Users, TrendingDown, Shield, Star, Target } from 'lucide-react';

interface AccountStatsBarProps {
  contacts: Contact[];
}

export function AccountStatsBar({ contacts }: AccountStatsBarProps) {
  const active = contacts.filter(c => c.isActive);
  const champions = contacts.filter(c => c.roles.includes('champion'));
  const blockers = contacts.filter(c => c.roles.includes('blocker'));
  const cooling = contacts.filter(c => c.emotion === 'cooling' || c.emotion === 'negative');
  const avgScore = active.length > 0
    ? Math.round(active.reduce((sum, c) => {
        const last = c.emotionHistory[c.emotionHistory.length - 1]?.score ?? 50;
        return sum + last;
      }, 0) / active.length)
    : 0;

  const scoreColor = avgScore >= 75 ? '#16A34A' : avgScore >= 55 ? '#D97706' : '#DC2626';

  const stats = [
    { icon: Users, label: 'Active contacts', value: String(active.length), color: '#1F3864' },
    { icon: Star, label: 'Champions', value: String(champions.length), color: '#16A34A' },
    { icon: Shield, label: 'Blockers', value: String(blockers.length), color: '#DC2626' },
    { icon: TrendingDown, label: 'At risk', value: String(cooling.length), color: '#EA580C' },
    { icon: Target, label: 'Avg sentiment', value: String(avgScore), color: scoreColor },
  ];

  return (
    <div
      className="flex items-center gap-0 border-b flex-shrink-0 overflow-x-auto"
      style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      {stats.map(({ icon: Icon, label, value, color }, i) => (
        <div
          key={label}
          className="flex items-center gap-2 px-4 py-2 flex-shrink-0"
          style={{ borderRight: i < stats.length - 1 ? '1px solid var(--color-border)' : 'none' }}
        >
          <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color }} />
          <div>
            <span className="text-sm font-bold" style={{ color }}>{value}</span>
            <span className="text-xs text-gray-400 ml-1.5">{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
