'use client';

import { Edit3, Save, RotateCcw, UserPlus, Layout, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OrgChartToolbarProps {
  isEditable: boolean;
  onToggleEdit: () => void;
  onSave: () => void;
  onReset: () => void;
  onAutoLayout: () => void;
  onAddContact: () => void;
  hasUnsavedChanges: boolean;
  showCommittee?: boolean;
  onToggleCommittee?: () => void;
}

export function OrgChartToolbar({
  isEditable,
  onToggleEdit,
  onSave,
  onReset,
  onAutoLayout,
  onAddContact,
  hasUnsavedChanges,
  showCommittee = false,
  onToggleCommittee,
}: OrgChartToolbarProps) {
  return (
    <div
      className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 px-2 py-1.5 rounded-xl border shadow-lg"
      style={{ background: 'white', borderColor: 'var(--color-border)' }}
    >
      <button
        onClick={onToggleEdit}
        title={isEditable ? 'Exit edit mode' : 'Enter edit mode'}
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
          isEditable
            ? 'text-white'
            : 'hover:bg-gray-100',
        )}
        style={isEditable ? { background: 'var(--color-primary)' } : { color: 'var(--color-text-muted)' }}
      >
        <Edit3 className="w-3.5 h-3.5" />
        {isEditable ? 'Editing' : 'Edit'}
      </button>

      <div className="w-px h-5 bg-gray-200 mx-0.5" />

      <button
        onClick={onAutoLayout}
        title="Reset to auto layout"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hover:bg-gray-100"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <Layout className="w-3.5 h-3.5" />
        Auto Layout
      </button>

      <button
        onClick={onAddContact}
        title="Add uncharted contact"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hover:bg-gray-100"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <UserPlus className="w-3.5 h-3.5" />
        Add
      </button>

      <div className="w-px h-5 bg-gray-200 mx-0.5" />

      <button
        onClick={onSave}
        title="Save chart state"
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
          hasUnsavedChanges ? 'text-[#16A34A] hover:bg-green-50' : 'hover:bg-gray-100',
        )}
        style={hasUnsavedChanges ? {} : { color: 'var(--color-text-muted)' }}
      >
        <Save className="w-3.5 h-3.5" />
        Save
      </button>

      <button
        onClick={onReset}
        title="Reset saved state"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hover:bg-red-50 hover:text-red-600"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Reset
      </button>

      {onToggleCommittee && (
        <>
          <div className="w-px h-5 bg-gray-200 mx-0.5" />
          <button
            onClick={onToggleCommittee}
            title="Toggle buying committee overlay"
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
              showCommittee ? 'text-white' : 'hover:bg-purple-50 hover:text-purple-700',
            )}
            style={showCommittee ? { background: '#7C3AED' } : { color: 'var(--color-text-muted)' }}
          >
            <Users className="w-3.5 h-3.5" />
            Committee
          </button>
        </>
      )}
    </div>
  );
}
