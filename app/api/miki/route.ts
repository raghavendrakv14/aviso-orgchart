import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { message } = await req.json() as { message: string };
  await new Promise(r => setTimeout(r, 800 + Math.random() * 400));
  const lower = message.toLowerCase();

  if (lower.includes('buying committee') || lower.includes('committee')) {
    return NextResponse.json({
      success: true,
      data: {
        content: `Based on current signals, I've identified key buying committee gaps. Review the recommendations panel to assign missing roles.`,
        actionChips: [
          { label: 'View committee', action: '/orgchart/nvidia' },
          { label: 'See recommendations', action: '/orgchart/nvidia' },
        ],
      },
    });
  }

  return NextResponse.json({
    success: true,
    data: {
      content: `I analyzed "${message}" across all tracked accounts. Based on current signals, I recommend reviewing the accounts with pending updates first.`,
      actionChips: [
        { label: 'View accounts', action: '/' },
      ],
    },
  });
}
