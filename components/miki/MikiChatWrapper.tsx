'use client';

import { useRef } from 'react';
import { MikiChat } from './MikiChat';
import { contactsMap } from '@/data/contacts';
import { accountsMap } from '@/data/accounts';
import { contact360Map } from '@/data/contact360';
import { engagementGradeByContactId } from '@/data/engagementGrades';
import { MikiMessage } from '@/types';

interface MikiChatWrapperProps {
  contactId?: string;
  accountId?: string;
  intent?: string;
  role?: string;
}

function buildDraftEmailSeed(contactId: string, accountId?: string): MikiMessage[] {
  const contact = contactsMap[contactId];
  const account = accountId ? accountsMap[accountId] : null;
  const c360 = contact360Map[contactId];
  if (!contact) return [];

  const disc = c360?.disc;
  const grade = engagementGradeByContactId[contactId];
  const discHint = disc
    ? `Their DISC type is **${disc.primary}** — ${disc.communicationStyle.slice(0, 80)}.`
    : '';
  const recentInteraction = c360?.interactions[c360.interactions.length - 1];

  const userMsg: MikiMessage = {
    id: `seed-u-${Date.now()}`,
    role: 'user',
    content: `Draft a follow-up email to ${contact.name} at ${account?.name ?? 'their company'}.`,
    timestamp: new Date().toISOString(),
  };

  const draft = `Subject: Following up on our conversation${recentInteraction ? ` — ${recentInteraction.subject}` : ''}\n\nHi ${contact.name.split(' ')[0]},\n\nI wanted to follow up on our recent discussion and share a few thoughts on next steps for ${account?.name ?? 'your team'}.\n\n${recentInteraction?.snippet ? `You mentioned: _"${recentInteraction.snippet}"_ — I've put together a brief response to that below.\n\n` : ''}Based on the progress we've made so far, I believe the next logical step is scheduling a focused review to address any remaining questions on timeline and scope.\n\nI'm available this week — please let me know what works best for you.\n\nBest regards,\nYour Name`;

  const agentMsg: MikiMessage = {
    id: `seed-m-${Date.now()}`,
    role: 'miki',
    content: `Here's a DISC-tuned draft email for **${contact.name}** (Engagement Grade: **${grade ?? 'N/A'}**):\n\n${discHint}\n\n---\n\n${draft}\n\n---\n\nWould you like to edit this draft or send it as-is?`,
    timestamp: new Date().toISOString(),
    actionChips: [
      { label: 'Send email', action: `mailto:${contact.email}` },
      { label: 'Edit draft', action: 'edit_draft' },
      { label: 'View profile', action: `/contact/${contactId}` },
    ],
  };

  return [userMsg, agentMsg];
}

function buildWritebackSeed(contactId: string, role?: string, accountId?: string): MikiMessage[] {
  const contact = contactsMap[contactId];
  const account = accountId ? accountsMap[accountId] : null;
  if (!contact || !role) return [];

  const roleLabel = role.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  const userMsg: MikiMessage = {
    id: `seed-u-wb-${Date.now()}`,
    role: 'user',
    content: `Accept recommendation: assign ${contact.name} as ${roleLabel} for ${account?.name ?? 'this account'}.`,
    timestamp: new Date().toISOString(),
  };

  const agentMsg: MikiMessage = {
    id: `seed-m-wb-${Date.now()}`,
    role: 'miki',
    content: `I'm updating the CRM record for **${contact.name}** at **${account?.name ?? 'this account'}**.\n\n**Role assignment:** ${roleLabel}\n\nRunning the update now…`,
    timestamp: new Date().toISOString(),
    agentActivity: [
      { source: 'CRM', label: 'Updating contact record in Salesforce', status: 'pending' },
      { source: 'ARI', label: 'Logging role change in ARI audit trail', status: 'pending' },
      { source: 'AI', label: 'Re-scoring buying committee coverage', status: 'pending' },
    ],
  };

  const confirmMsg: MikiMessage = {
    id: `seed-m-wb2-${Date.now()}`,
    role: 'miki',
    content: `✅ **Role updated in CRM**\n\n**${contact.name}** is now assigned as **${roleLabel}** for **${account?.name ?? 'this account'}**.\n\nThe org chart will reflect this change on the next refresh. Buying committee coverage has been re-scored — you now have ${roleLabel} coverage confirmed.`,
    timestamp: new Date(Date.now() + 4000).toISOString(),
    actionChips: [
      { label: 'View org chart', action: `/orgchart/${accountId ?? contact.accountId}` },
      { label: 'View buying committee', action: `/orgchart/${accountId ?? contact.accountId}` },
    ],
  };

  return [userMsg, agentMsg, confirmMsg];
}

export function MikiChatWrapper({ contactId, accountId, intent, role }: MikiChatWrapperProps) {
  const initialPrompt = useRef<string | undefined>(undefined);
  const seededMessages = useRef<MikiMessage[] | undefined>(undefined);

  if (!seededMessages.current) {
    if (intent === 'draft_email' && contactId) {
      seededMessages.current = buildDraftEmailSeed(contactId, accountId);
    } else if (intent === 'writeback' && contactId) {
      seededMessages.current = buildWritebackSeed(contactId, role, accountId);
    } else if (contactId) {
      const contact = contactsMap[contactId];
      const account = accountId ? accountsMap[accountId] : null;
      if (contact) {
        initialPrompt.current = `Tell me about ${contact.name}${account ? ` at ${account.name}` : ''}`;
      }
    }
  }

  return <MikiChat initialPrompt={initialPrompt.current} seededMessages={seededMessages.current} />;
}
