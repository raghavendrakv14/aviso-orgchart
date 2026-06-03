'use client';

import { useCallback, useMemo, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ReactFlow,
  Background,
  Controls,
  BackgroundVariant,
  Node,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Contact } from '@/types';
import { ContactNode } from './ContactNode';
import { ReportingEdge } from './ReportingEdge';
import { ChartLegend } from './ChartLegend';
import { computeLayout, buildEdgesFromContacts } from '@/lib/layout';

const nodeTypes = { contactNode: ContactNode };
const edgeTypes = { reportingEdge: ReportingEdge };

interface OrgChartCanvasProps {
  contacts: Contact[];
  onContactClick: (contact: Contact) => void;
  selectedContactId?: string;
  filterEmotion?: string;
  filterRole?: string;
  filterDept?: string;
  isEditable?: boolean;
  customPositions?: Record<string, { x: number; y: number }>;
  onPositionsChange?: (positions: Record<string, { x: number; y: number }>) => void;
  committeeContactIds?: Set<string>;
  showCommitteeOverlay?: boolean;
}

export function OrgChartCanvas({
  contacts,
  onContactClick,
  selectedContactId,
  filterEmotion,
  filterRole,
  filterDept,
  isEditable = false,
  customPositions,
  onPositionsChange,
  committeeContactIds,
  showCommitteeOverlay = false,
}: OrgChartCanvasProps) {
  const filtered = useMemo(() => {
    return contacts.filter(c => {
      if (filterEmotion && c.emotion !== filterEmotion) return false;
      if (filterRole && !c.roles.includes(filterRole as never)) return false;
      if (filterDept && c.department !== filterDept) return false;
      return true;
    });
  }, [contacts, filterEmotion, filterRole, filterDept]);

  const hasFilter = Boolean(filterEmotion || filterRole || filterDept);

  const { layoutNodes, layoutEdges } = useMemo(() => {
    const orgEdges = buildEdgesFromContacts(contacts);
    const filteredIds = new Set(filtered.map(c => c.id));
    const validEdges = hasFilter
      ? orgEdges.filter(e => filteredIds.has(e.sourceId) && filteredIds.has(e.targetId))
      : orgEdges;

    if (filtered.length === 0) return { layoutNodes: [], layoutEdges: [] };
    const result = computeLayout(filtered, validEdges);
    return { layoutNodes: result.nodes, layoutEdges: result.edges };
  }, [contacts, filtered, hasFilter]);

  // Controlled node state — starts from dagre layout, allows drag overrides
  const [nodes, setNodes] = useState<Node[]>([]);

  useEffect(() => {
    const mappedNodes = layoutNodes.map(n => {
      const isCommittee = committeeContactIds?.has(n.id) ?? false;
      const isDimmed = showCommitteeOverlay && committeeContactIds != null && !isCommittee;
      return {
        ...n,
        position: customPositions?.[n.id] ?? n.position,
        data: {
          ...n.data,
          isSelected: n.id === selectedContactId,
          isBuyingCommittee: isCommittee,
          isDimmed,
        },
      };
    });
    setNodes(mappedNodes);
  }, [layoutNodes, selectedContactId, customPositions, committeeContactIds, showCommitteeOverlay]);

  const router = useRouter();

  const handleNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    const contact = (node.data as { contact?: Contact })?.contact;
    if (contact) onContactClick(contact);
  }, [onContactClick]);

  const handleNodeDoubleClick = useCallback((_event: React.MouseEvent, node: Node) => {
    const contact = (node.data as { contact?: Contact })?.contact;
    if (contact) router.push(`/contact/${contact.id}`);
  }, [router]);

  const onNodeDragStop = useCallback((_event: React.MouseEvent, _node: Node, allNodes: Node[]) => {
    const positions: Record<string, { x: number; y: number }> = {};
    allNodes.forEach((n: Node) => {
      positions[n.id] = { x: n.position.x, y: n.position.y };
    });
    onPositionsChange?.(positions);
  }, [onPositionsChange]);

  if (nodes.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-sm font-medium text-gray-600">No contacts match the current filters</p>
          <p className="text-xs text-gray-400 mt-1">Try clearing some filters to see the full org chart</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={layoutEdges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        nodesDraggable={isEditable}
        nodesConnectable={false}
        elementsSelectable={true}
        selectNodesOnDrag={false}
        panOnScroll
        zoomOnScroll
        minZoom={0.3}
        maxZoom={2}
        onNodeClick={handleNodeClick}
        onNodeDoubleClick={handleNodeDoubleClick}
        onNodeDragStop={onNodeDragStop}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#E2E8F0" />
        <Controls
          showInteractive={false}
          style={{
            bottom: 16,
            right: 16,
            top: 'auto',
            left: 'auto',
            borderRadius: 8,
            border: '1px solid #E2E8F0',
            boxShadow: 'var(--shadow-card)',
          }}
        />
        <ChartLegend />
      </ReactFlow>
    </div>
  );
}
