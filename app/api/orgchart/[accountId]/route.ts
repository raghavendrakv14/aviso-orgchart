import { NextRequest, NextResponse } from 'next/server';
import { contactsByAccount } from '@/data/contacts';
import { accountsMap } from '@/data/accounts';
import { buildEdgesFromContacts } from '@/lib/layout';

interface Params {
  params: Promise<{ accountId: string }>;
}

export async function GET(_req: NextRequest, { params }: Params) {
  const { accountId } = await params;
  const account = accountsMap[accountId];
  if (!account) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

  await new Promise(r => setTimeout(r, 180));

  const contacts = contactsByAccount[accountId] ?? [];
  const edges = buildEdgesFromContacts(contacts);

  return NextResponse.json({
    success: true,
    data: {
      accountId,
      nodes: contacts.map(c => ({ id: c.id, contact: c })),
      edges,
      version: 3,
      lastUpdated: account.lastUpdated,
      pendingDiffs: account.pendingDiffs,
      viewMode: 'account',
    },
  });
}
