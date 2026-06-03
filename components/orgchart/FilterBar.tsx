'use client';

import { ChevronDown, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  emotion: string;
  role: string;
  dept: string;
  onEmotionChange: (v: string) => void;
  onRoleChange: (v: string) => void;
  onDeptChange: (v: string) => void;
  onClearAll: () => void;
  contactCount: number;
}

const emotions = ['positive', 'neutral', 'cooling', 'negative'];
const roles = ['champion', 'economic_buyer', 'blocker', 'influencer', 'user', 'coach'];
const depts = ['Engineering', 'Sales', 'Finance', 'Marketing', 'Product', 'Operations', 'Legal', 'Executive', 'Research'];

function FilterSelect({
  label, value, options, onChange,
}: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  const displayLabel = (s: string) => s.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className={cn(
          'appearance-none text-xs rounded-md border px-2.5 pr-6 py-1.5 outline-none cursor-pointer transition-colors',
          value
            ? 'border-[#1F3864] bg-[#EBF0F8] text-[#1F3864] font-medium'
            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300',
        )}
      >
        <option value="">{label}</option>
        {options.map(o => (
          <option key={o} value={o}>{displayLabel(o)}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
    </div>
  );
}

export function FilterBar({
  emotion, role, dept,
  onEmotionChange, onRoleChange, onDeptChange,
  onClearAll, contactCount,
}: FilterBarProps) {
  const hasFilters = Boolean(emotion || role || dept);

  return (
    <div
      className="flex items-center gap-2 px-4 py-2 border-b flex-shrink-0 flex-wrap"
      style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <span className="text-xs text-gray-400 font-medium mr-1">Filter:</span>
      <FilterSelect label="Emotion" value={emotion} options={emotions} onChange={onEmotionChange} />
      <FilterSelect label="Role" value={role} options={roles} onChange={onRoleChange} />
      <FilterSelect label="Department" value={dept} options={depts} onChange={onDeptChange} />

      {hasFilters && (
        <button
          onClick={onClearAll}
          className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 ml-1"
        >
          <X className="w-3 h-3" />
          Clear
        </button>
      )}

      <div className="ml-auto text-xs text-gray-400">
        {contactCount} contacts
      </div>
    </div>
  );
}
