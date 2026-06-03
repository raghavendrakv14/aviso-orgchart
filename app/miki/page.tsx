import { Sidebar } from '@/components/ui/Sidebar';
import { TopBar } from '@/components/ui/TopBar';
import { MikiChatWrapper } from '@/components/miki/MikiChatWrapper';

interface PageProps {
  searchParams: Promise<{ contact?: string; account?: string; intent?: string; role?: string }>;
}

export default async function MikiPage({ searchParams }: PageProps) {
  const { contact, account, intent, role } = await searchParams;

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBar
          title="MIKI"
          subtitle="AI org chart intelligence · Ask anything about your accounts"
        />
        <div className="flex-1 overflow-hidden" style={{ background: 'var(--color-surface)' }}>
          <MikiChatWrapper contactId={contact} accountId={account} intent={intent} role={role} />
        </div>
      </div>
    </div>
  );
}
