import { notFound } from 'next/navigation';
import { contactsMap } from '@/data/contacts';
import { contact360Map } from '@/data/contact360';
import { accountsMap } from '@/data/accounts';
import { Contact360Page } from '@/components/contact360/Contact360Page';

interface PageProps {
  params: Promise<{ contactId: string }>;
}

export async function generateStaticParams() {
  return Object.keys(contactsMap).map(contactId => ({ contactId }));
}

export default async function ContactPage({ params }: PageProps) {
  const { contactId } = await params;
  const contact = contactsMap[contactId];
  const data = contact360Map[contactId];

  if (!contact || !data) notFound();

  const account = accountsMap[contact.accountId];

  return (
    <Contact360Page
      contact={contact}
      data={data}
      accountName={account?.name ?? contact.accountId}
    />
  );
}
