'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { RefreshCw, AlertCircle, LayoutList, Network, Users } from 'lucide-react';
import { Contact, Account, ContactRole, BuyingCommitteeRecommendation } from '@/types';
import { DiffChange } from '@/types';
import { Sidebar } from '@/components/ui/Sidebar';
import { TopBar } from '@/components/ui/TopBar';
import { FilterBar } from '@/components/orgchart/FilterBar';
import { OrgChartCanvas } from '@/components/orgchart/OrgChartCanvas';
import { TabularView } from '@/components/orgchart/TabularView';
import { OrgChartToolbar } from '@/components/orgchart/OrgChartToolbar';
import { AddContactPanel } from '@/components/orgchart/AddContactPanel';
import { BuyingCommitteePanel } from '@/components/orgchart/BuyingCommitteePanel';
import { CoverageGrid } from '@/components/orgchart/CoverageGrid';
import { ContactDetailPanel } from '@/components/drawers/ContactDetailPanel';
import { AgentLoadingDrawer } from '@/components/drawers/AgentLoadingDrawer';
import { DiffReviewDrawer } from '@/components/drawers/DiffReviewDrawer';
import { ToastContainer, useToast, toast } from '@/components/ui/Toast';
import { AccountStatsBar } from '@/components/orgchart/AccountStatsBar';
import { accountsMap } from '@/data/accounts';
import { unchartedByAccount } from '@/data/unchartedContacts';
import { recsByAccount } from '@/data/buyingCommitteeRecs';
import { loadChartState, saveChartState, clearChartState } from '@/lib/chartState';

interface OrgChartViewProps {
  accountId: string;
  contacts: Contact[];
  diffs: DiffChange[];
}

type ViewMode = 'chart' | 'list' | 'committee';

export function OrgChartView({ accountId, contacts, diffs: initialDiffs }: OrgChartViewProps) {
  const router = useRouter();
  const account = accountsMap[accountId];
  const { toasts, dismiss } = useToast();

  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [showAgentLoader, setShowAgentLoader] = useState(false);
  const [showDiffReview, setShowDiffReview] = useState(false);
  const [pendingDiffs, setPendingDiffs] = useState(initialDiffs);
  const [filterEmotion, setFilterEmotion] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterDept, setFilterDept] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('chart');

  // Committee state
  const [showCommitteeOverlay, setShowCommitteeOverlay] = useState(false);
  const [showCommitteePanel, setShowCommitteePanel] = useState(false);
  const [committeeRecs, setCommitteeRecs] = useState<BuyingCommitteeRecommendation[]>(
    recsByAccount[accountId] ?? []
  );
  const [promotedCommitteeIds, setPromotedCommitteeIds] = useState<Set<string>>(new Set());

  // Editable chart state
  const [isEditable, setIsEditable] = useState(false);
  const [customPositions, setCustomPositions] = useState<Record<string, { x: number; y: number }>>({});
  const [addedContactIds, setAddedContactIds] = useState<string[]>([]);
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    const saved = loadChartState(accountId);
    if (saved) {
      setCustomPositions(saved.customPositions);
      setAddedContactIds(saved.addedContactIds);
    }
  }, [accountId]);

  const unchartedPool = unchartedByAccount[accountId] ?? [];
  const addedUncharted = unchartedPool.filter(c => addedContactIds.includes(c.id));
  const allChartContacts = useMemo(() => [...contacts, ...addedUncharted], [contacts, addedUncharted]);

  // Contacts with promoted committee members applied
  const allContactsWithCommittee = useMemo<Contact[]>(() => {
    return allChartContacts.map(c => ({
      ...c,
      isBuyingCommittee: promotedCommitteeIds.has(c.id) || c.isBuyingCommittee,
    }));
  }, [allChartContacts, promotedCommitteeIds]);

  const filteredContacts = useMemo(() => {
    return allContactsWithCommittee.filter(c => {
      if (filterEmotion && c.emotion !== filterEmotion) return false;
      if (filterRole && !c.roles.includes(filterRole as never)) return false;
      if (filterDept && c.department !== filterDept) return false;
      return true;
    });
  }, [allContactsWithCommittee, filterEmotion, filterRole, filterDept]);

  const committeeContactIds = useMemo<Set<string>>(() => {
    return new Set(
      allContactsWithCommittee
        .filter(c => c.isBuyingCommittee || c.roles.some(r => ['champion', 'economic_buyer', 'technical_buyer'].includes(r)))
        .map(c => c.id)
    );
  }, [allContactsWithCommittee]);

  // Committee view contacts
  const committeeViewContacts = useMemo(() => {
    return allContactsWithCommittee.filter(c =>
      committeeContactIds.has(c.id) ||
      committeeRecs.some(r => r.contactId === c.id)
    );
  }, [allContactsWithCommittee, committeeContactIds, committeeRecs]);

  const handleContactClick = useCallback((contact: Contact) => {
    setSelectedContact(prev => prev?.id === contact.id ? null : contact);
  }, []);

  const handleAcceptDiff = useCallback((diffId: string) => {
    const diff = pendingDiffs.find(d => d.id === diffId);
    setPendingDiffs(prev => prev.filter(d => d.id !== diffId));
    toast(`Accepted: ${diff?.contact.name ?? 'change'}`, 'success');
  }, [pendingDiffs]);

  const handleRejectDiff = useCallback((diffId: string) => {
    const diff = pendingDiffs.find(d => d.id === diffId);
    setPendingDiffs(prev => prev.filter(d => d.id !== diffId));
    toast(`Dismissed: ${diff?.contact.name ?? 'change'}`, 'info');
  }, [pendingDiffs]);

  const handleAcceptAll = useCallback(() => {
    const count = pendingDiffs.length;
    setPendingDiffs([]);
    setShowDiffReview(false);
    toast(`Accepted all ${count} changes`, 'success');
  }, [pendingDiffs.length]);

  const handleAskMiki = useCallback((contact: Contact) => {
    router.push(`/miki?contact=${contact.id}&account=${accountId}`);
  }, [router, accountId]);

  const handlePositionsChange = useCallback((positions: Record<string, { x: number; y: number }>) => {
    setCustomPositions(positions);
    setHasUnsavedChanges(true);
  }, []);

  const handleAddContact = useCallback((contactId: string, _parentId: string) => {
    setAddedContactIds(prev => [...prev, contactId]);
    setHasUnsavedChanges(true);
    setShowAddPanel(false);
    toast('Contact added to chart', 'success');
  }, []);

  const handleSave = useCallback(() => {
    saveChartState({
      accountId,
      customPositions,
      addedContactIds,
      savedAt: new Date().toISOString(),
    });
    setHasUnsavedChanges(false);
    toast('Chart layout saved', 'success');
  }, [accountId, customPositions, addedContactIds]);

  const handleReset = useCallback(() => {
    clearChartState(accountId);
    setCustomPositions({});
    setAddedContactIds([]);
    setHasUnsavedChanges(false);
    setIsEditable(false);
    toast('Chart reset to default layout', 'info');
  }, [accountId]);

  const handleAutoLayout = useCallback(() => {
    setCustomPositions({});
    setHasUnsavedChanges(true);
    toast('Auto layout applied', 'info');
  }, []);

  const handleAcceptRec = useCallback((recId: string, contactId: string, role: ContactRole) => {
    setPromotedCommitteeIds(prev => new Set([...prev, contactId]));
    setCommitteeRecs(prev => prev.filter(r => r.id !== recId));
    toast(`Role accepted — ${role.replace(/_/g, ' ')} assigned`, 'success');
    router.push(`/miki?contact=${contactId}&intent=writeback&role=${role}&account=${accountId}`);
  }, [router, accountId]);

  const handleRejectRec = useCallback((recId: string) => {
    setCommitteeRecs(prev => prev.filter(r => r.id !== recId));
    toast('Recommendation dismissed', 'info');
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (showCommitteePanel) { setShowCommitteePanel(false); return; }
      if (showAddPanel) { setShowAddPanel(false); return; }
      if (showDiffReview) { setShowDiffReview(false); return; }
      if (showAgentLoader) { setShowAgentLoader(false); return; }
      if (selectedContact) { setSelectedContact(null); return; }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [showCommitteePanel, showAddPanel, showDiffReview, showAgentLoader, selectedContact]);

  const chartedContactIds = new Set(allChartContacts.map(c => c.id));

  const canvasContacts = viewMode === 'committee' ? committeeViewContacts : filteredContacts;

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBar
          title={account?.name ?? accountId}
          subtitle={`${allChartContacts.length} contacts · ${account?.industry}`}
          actions={
            <div className="flex items-center gap-2">
              {/* View toggle */}
              <div
                className="flex items-center rounded-md border p-0.5 gap-0.5"
                style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg)' }}
              >
                {(['chart', 'list', 'committee'] as ViewMode[]).map(mode => {
                  const icons = {
                    chart: <Network className="w-3.5 h-3.5" />,
                    list: <LayoutList className="w-3.5 h-3.5" />,
                    committee: <Users className="w-3.5 h-3.5" />,
                  };
                  const labels = { chart: 'Chart', list: 'List', committee: 'Committee' };
                  const active = viewMode === mode;
                  return (
                    <button
                      key={mode}
                      onClick={() => setViewMode(mode)}
                      className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded font-medium transition-colors"
                      style={{
                        background: active ? 'white' : 'transparent',
                        color: active ? (mode === 'committee' ? '#7C3AED' : 'var(--color-primary)') : 'var(--color-text-muted)',
                        boxShadow: active ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                      }}
                    >
                      {icons[mode]}
                      {labels[mode]}
                    </button>
                  );
                })}
              </div>

              {pendingDiffs.length > 0 && (
                <button
                  onClick={() => setShowDiffReview(true)}
                  className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md transition-colors"
                  style={{ background: '#FFF7ED', color: '#EA580C', border: '1px solid #FED7AA' }}
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  {pendingDiffs.length} update{pendingDiffs.length !== 1 ? 's' : ''}
                </button>
              )}

              <button
                onClick={() => setShowAgentLoader(true)}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md text-white transition-colors hover:opacity-90"
                style={{ background: 'var(--color-primary)' }}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Rebuild
              </button>
            </div>
          }
        />

        <AccountStatsBar contacts={allChartContacts} />

        {viewMode !== 'committee' && (
          <FilterBar
            emotion={filterEmotion}
            role={filterRole}
            dept={filterDept}
            onEmotionChange={setFilterEmotion}
            onRoleChange={setFilterRole}
            onDeptChange={setFilterDept}
            onClearAll={() => { setFilterEmotion(''); setFilterRole(''); setFilterDept(''); }}
            contactCount={filteredContacts.length}
          />
        )}

        {/* Canvas / list area */}
        <div className="flex-1 relative overflow-hidden flex flex-col">
          {viewMode === 'committee' ? (
            <div className="flex-1 flex gap-4 overflow-hidden">
              {/* Committee canvas */}
              <div className="flex-1 relative overflow-hidden">
                <OrgChartCanvas
                  contacts={committeeViewContacts}
                  onContactClick={handleContactClick}
                  selectedContactId={selectedContact?.id}
                  isEditable={false}
                  customPositions={customPositions}
                  onPositionsChange={handlePositionsChange}
                  committeeContactIds={committeeContactIds}
                  showCommitteeOverlay={true}
                />
              </div>
              {/* Coverage sidebar */}
              <div className="w-72 flex-shrink-0 overflow-y-auto border-l py-4 px-3 space-y-4" style={{ borderColor: 'var(--color-border)' }}>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Coverage</p>
                <CoverageGrid contacts={committeeViewContacts} />

                {committeeRecs.length > 0 && (
                  <div>
                    <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">AI Recommendations</p>
                    <button
                      onClick={() => setShowCommitteePanel(true)}
                      className="w-full text-xs font-medium py-2 rounded-md border text-purple-700 hover:bg-purple-50 transition-colors"
                      style={{ borderColor: '#C4B5FD' }}
                    >
                      View {committeeRecs.length} recommendation{committeeRecs.length !== 1 ? 's' : ''}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : viewMode === 'chart' ? (
            <>
              <OrgChartCanvas
                contacts={canvasContacts}
                onContactClick={handleContactClick}
                selectedContactId={selectedContact?.id}
                filterEmotion={filterEmotion || undefined}
                filterRole={filterRole || undefined}
                filterDept={filterDept || undefined}
                isEditable={isEditable}
                customPositions={customPositions}
                onPositionsChange={handlePositionsChange}
                committeeContactIds={committeeContactIds}
                showCommitteeOverlay={showCommitteeOverlay}
              />
              <OrgChartToolbar
                isEditable={isEditable}
                onToggleEdit={() => setIsEditable(p => !p)}
                onSave={handleSave}
                onReset={handleReset}
                onAutoLayout={handleAutoLayout}
                onAddContact={() => setShowAddPanel(true)}
                hasUnsavedChanges={hasUnsavedChanges}
                showCommittee={showCommitteeOverlay}
                onToggleCommittee={() => setShowCommitteeOverlay(v => !v)}
              />
            </>
          ) : (
            <TabularView
              contacts={filteredContacts}
              onContactClick={handleContactClick}
              selectedContactId={selectedContact?.id}
            />
          )}

          {/* Right panels */}
          {!showCommitteePanel && (
            <ContactDetailPanel
              contact={selectedContact}
              onClose={() => setSelectedContact(null)}
              onAskMiki={handleAskMiki}
            />
          )}

          {showCommitteePanel && (
            <BuyingCommitteePanel
              accountId={accountId}
              contacts={allContactsWithCommittee}
              recommendations={committeeRecs}
              onClose={() => setShowCommitteePanel(false)}
              onAcceptRec={handleAcceptRec}
              onRejectRec={handleRejectRec}
            />
          )}

          {showAddPanel && (
            <AddContactPanel
              contacts={unchartedPool}
              chartedContactIds={chartedContactIds}
              onAdd={handleAddContact}
              onClose={() => setShowAddPanel(false)}
              allContacts={allChartContacts}
            />
          )}

          <AgentLoadingDrawer
            isOpen={showAgentLoader}
            accountName={account?.name ?? accountId}
            onComplete={() => setTimeout(() => setShowAgentLoader(false), 1200)}
            onClose={() => setShowAgentLoader(false)}
          />

          {showDiffReview && (
            <DiffReviewDrawer
              isOpen={showDiffReview}
              accountName={account?.name ?? accountId}
              diffs={pendingDiffs}
              onAccept={handleAcceptDiff}
              onReject={handleRejectDiff}
              onAcceptAll={handleAcceptAll}
              onClose={() => setShowDiffReview(false)}
            />
          )}
        </div>
      </div>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
