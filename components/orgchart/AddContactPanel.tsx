'use client';

import { X, UserPlus } from 'lucide-react';
import { Contact } from '@/types';
import { getEmotionColor, getEmotionBgColor, getEmotionLabel } from '@/lib/utils';

interface AddContactPanelProps {
  contacts: Contact[];
  chartedContactIds: Set<string>;
  onAdd: (contactId: string, parentId: string) => void;
  onClose: () => void;
  allContacts: Contact[];
}

export function AddContactPanel({
  contacts,
  chartedContactIds,
  onAdd,
  onClose,
  allContacts,
}: AddContactPanelProps) {
  const available = contacts.filter(c => !chartedContactIds.has(c.id));
  const chartedContacts = allContacts.filter(c => chartedContactIds.has(c.id));

  return (
    <div
      className="absolute top-0 right-0 bottom-0 w-72 bg-white border-l shadow-xl z-20 flex flex-col"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div
        className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <span className="text-sm font-semibold text-gray-900">Add Contact</span>
        <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 transition-colors">
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3">
        {available.length === 0 ? (
          <div className="text-center py-8">
            <UserPlus className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-500">All known contacts are already in the chart.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-gray-400 mb-2">
              Select a contact to add and choose their manager.
            </p>
            {available.map(contact => (
              <AddContactCard
                key={contact.id}
                contact={contact}
                chartedContacts={chartedContacts}
                onAdd={onAdd}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function AddContactCard({
  contact,
  chartedContacts,
  onAdd,
}: {
  contact: Contact;
  chartedContacts: Contact[];
  onAdd: (contactId: string, parentId: string) => void;
}) {
  const emotionColor = getEmotionColor(contact.emotion);
  const emotionBg = getEmotionBgColor(contact.emotion);

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parentId = fd.get('parentId') as string;
    if (parentId) onAdd(contact.id, parentId);
  };

  return (
    <div
      className="rounded-lg border p-3"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div className="flex items-start gap-2 mb-2">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
          style={{ background: contact.avatarColor }}
        >
          {contact.initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-900 truncate">{contact.name}</p>
          <p className="text-[10px] text-gray-500 truncate">{contact.title}</p>
          <span
            className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full"
            style={{ color: emotionColor, background: emotionBg }}
          >
            {getEmotionLabel(contact.emotion)}
          </span>
        </div>
      </div>

      <form onSubmit={handleAdd} className="flex gap-1.5">
        <select
          name="parentId"
          required
          className="flex-1 text-xs border rounded px-2 py-1 bg-white outline-none"
          style={{ borderColor: 'var(--color-border)' }}
          defaultValue=""
        >
          <option value="" disabled>Reports to...</option>
          {chartedContacts.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <button
          type="submit"
          className="text-xs px-2.5 py-1 rounded text-white font-medium transition-colors hover:opacity-90 flex-shrink-0"
          style={{ background: 'var(--color-primary)' }}
        >
          Add
        </button>
      </form>
    </div>
  );
}
