import { notFound } from 'next/navigation';
import { contactsByAccount } from '@/data/contacts';
import { diffsByAccount } from '@/data/diffs';
import { accountsMap } from '@/data/accounts';
import { OrgChartView } from './OrgChartView';

interface PageProps {
  params: Promise<{ accountId: string }>;
}

export default async function OrgChartPage({ params }: PageProps) {
  const { accountId } = await params;

  if (!accountsMap[accountId]) notFound();

  const contacts = contactsByAccount[accountId] ?? [];
  const diffs = diffsByAccount[accountId] ?? [];

  return (
    <OrgChartView
      accountId={accountId}
      contacts={contacts}
      diffs={diffs}
    />
  );
}

export function generateStaticParams() {
  return Object.keys(accountsMap).map(id => ({ accountId: id }));
}
