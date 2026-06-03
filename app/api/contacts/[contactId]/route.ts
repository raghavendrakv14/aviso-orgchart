import { NextRequest, NextResponse } from 'next/server';
import { contactsMap } from '@/data/contacts';

interface Params {
  params: Promise<{ contactId: string }>;
}

export async function GET(_req: NextRequest, { params }: Params) {
  const { contactId } = await params;
  await new Promise(r => setTimeout(r, 100));
  const contact = contactsMap[contactId];
  if (!contact) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
  return NextResponse.json({ success: true, data: contact });
}
