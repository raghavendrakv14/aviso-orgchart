import { NextResponse } from 'next/server';
import { accounts } from '@/data/accounts';

export async function GET() {
  await new Promise(r => setTimeout(r, 120));
  return NextResponse.json({ success: true, data: accounts });
}
