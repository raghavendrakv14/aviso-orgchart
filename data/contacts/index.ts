import { Contact } from '@/types';
import { nvidiaContacts } from './nvidia';
import { microsoftContacts } from './microsoft';
import { openaiContacts } from './openai';
import { anthropicContacts } from './anthropic';
import { netappContacts } from './netapp';
import { lenovoContacts } from './lenovo';

export const allContacts: Contact[] = [
  ...nvidiaContacts,
  ...microsoftContacts,
  ...openaiContacts,
  ...anthropicContacts,
  ...netappContacts,
  ...lenovoContacts,
];

export const contactsByAccount: Record<string, Contact[]> = {
  nvidia: nvidiaContacts,
  microsoft: microsoftContacts,
  openai: openaiContacts,
  anthropic: anthropicContacts,
  netapp: netappContacts,
  lenovo: lenovoContacts,
};

export const contactsMap = Object.fromEntries(allContacts.map(c => [c.id, c]));
