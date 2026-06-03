import { NextRequest, NextResponse } from 'next/server';
import { diffsByAccount } from '@/data/diffs';

interface Params {
  params: Promise<{ accountId: string }>;
}

export async function GET(_req: NextRequest, { params }: Params) {
  const { accountId } = await params;
  await new Promise(r => setTimeout(r, 150));
  const diffs = diffsByAccount[accountId] ?? [];
  return NextResponse.json({ success: true, data: diffs });
}
