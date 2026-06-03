'use client';

import { useMemo } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { ContactNode } from '@/components/orgchart/ContactNode';
import { ReportingEdge } from '@/components/orgchart/ReportingEdge';
import { computeLayout, buildEdgesFromContacts } from '@/lib/layout';
import { contactsByAccount } from '@/data/contacts';
import { accountsMap } from '@/data/accounts';
import { Contact } from '@/types';
import { Maximize2 } from 'lucide-react';

const nodeTypes = { contactNode: ContactNode };
const edgeTypes = { reportingEdge: ReportingEdge };

interface MiniOrgChartProps {
  accountId: string;
  onOpenPanel: (accountId: string) => void;
  onContactClick?: (contact: Contact) => void;
}

export function MiniOrgChart({ accountId, onOpenPanel, onContactClick }: MiniOrgChartProps) {
  const contacts = contactsByAccount[accountId] ?? [];
  const account = accountsMap[accountId];

  const { nodes, edges } = useMemo(() => {
    const orgEdges = buildEdgesFromContacts(contacts);
    if (contacts.length === 0) return { nodes: [], edges: [] };
    const result = computeLayout(contacts, orgEdges);
    return {
      nodes: result.nodes.map(n => ({
        ...n,
        data: {
          ...n.data,
          onClick: onContactClick ?? (() => {}),
        },
      })),
      edges: result.edges,
    };
  }, [contacts, onContactClick]);

  return (
    <div
      className="mt-3 rounded-xl border overflow-hidden"
      style={{ borderColor: 'var(--color-border)' }}
    >
      {/* Header bar */}
      <div
        className="flex items-center justify-between px-3 py-2 border-b"
        style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: 'var(--color-primary)' }}
          />
          <span className="text-xs font-semibold text-gray-700">
            {account?.name ?? accountId} Org Chart
          </span>
          <span
            className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
            style={{ background: '#DCFCE7', color: '#16A34A' }}
          >
            {contacts.length} contacts
          </span>
        </div>
        <button
          onClick={() => onOpenPanel(accountId)}
          title="Open in side panel"
          className="flex items-center gap-1.5 text-[10px] font-medium px-2 py-1 rounded-md transition-colors hover:bg-gray-100"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <Maximize2 className="w-3 h-3" />
          Expand
        </button>
      </div>

      {/* Mini chart canvas */}
      <div style={{ height: 300, background: '#FAFBFC' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 0.1 }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          panOnScroll={false}
          zoomOnScroll={false}
          panOnDrag={true}
          minZoom={0.1}
          maxZoom={1.5}
          proOptions={{ hideAttribution: true }}
        >
          <Background variant={BackgroundVariant.Dots} gap={16} size={0.8} color="#E2E8F0" />
        </ReactFlow>
      </div>
    </div>
  );
}
