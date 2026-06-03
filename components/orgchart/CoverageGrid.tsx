'use client';

import { CheckCircle, XCircle } from 'lucide-react';
import { Contact, ContactRole } from '@/types';

interface CoverageGridProps {
  contacts: Contact[];
}

const committeeRoles: { role: ContactRole; label: string; color: string }[] = [
  { role: 'champion',        label: 'Champion',      color: '#16A34A' },
  { role: 'economic_buyer',  label: 'Econ. Buyer',   color: '#1D4ED8' },
  { role: 'technical_buyer', label: 'Tech. Buyer',   color: '#6D28D9' },
  { role: 'influencer',      label: 'Influencer',    color: '#7C3AED' },
  { role: 'coach',           label: 'Coach',         color: '#D97706' },
];

export function CoverageGrid({ contacts }: CoverageGridProps) {
  const coverageMap: Record<ContactRole, Contact[]> = {} as never;
  for (const r of committeeRoles) {
    coverageMap[r.role] = contacts.filter(c => c.roles.includes(r.role));
  }

  const covered = committeeRoles.filter(r => coverageMap[r.role].length > 0).length;
  const total = committeeRoles.length;

  return (
    <div className="bg-white rounded-lg border p-3" style={{ borderColor: 'var(--color-border)' }}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Coverage</span>
        <span className={`text-[10px] font-bold ${covered === total ? 'text-green-600' : covered >= 3 ? 'text-amber-600' : 'text-red-500'}`}>
          {covered}/{total}
        </span>
      </div>
      <div className="space-y-1.5">
        {committeeRoles.map(r => {
          const people = coverageMap[r.role];
          const filled = people.length > 0;
          return (
            <div key={r.role} className="flex items-center gap-2">
              {filled ? (
                <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: r.color }} />
              ) : (
                <XCircle className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
              )}
              <span className="text-[10px] font-medium" style={{ color: filled ? r.color : '#9CA3AF' }}>{r.label}</span>
              {filled ? (
                <span className="ml-auto text-[9px] text-gray-500 truncate max-w-[80px]">{people.map(p => p.name.split(' ')[0]).join(', ')}</span>
              ) : (
                <span className="ml-auto text-[9px] text-red-400 font-medium">Missing</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
