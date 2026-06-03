import { Sidebar } from '@/components/ui/Sidebar';
import { TopBar } from '@/components/ui/TopBar';
import { AccountsDashboard } from '@/components/ui/AccountsDashboard';

export default function HomePage() {
  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBar
          title="Accounts"
          subtitle="6 tracked accounts with AI-built org charts"
        />
        <main className="flex-1 overflow-y-auto p-6">
          <AccountsDashboard />
        </main>
      </div>
    </div>
  );
}
