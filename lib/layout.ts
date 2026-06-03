import dagre from 'dagre';
import { Node, Edge } from '@xyflow/react';
import { Contact, OrgChartEdge } from '@/types';

const NODE_WIDTH = 200;
const NODE_HEIGHT = 100;

export interface LayoutNode extends Node {
  data: { contact: Contact };
}

export interface LayoutEdge extends Edge {
  data: { confidence: OrgChartEdge['confidence']; evidence: OrgChartEdge['evidence'] };
}

export function computeLayout(
  contacts: Contact[],
  edges: OrgChartEdge[],
): { nodes: LayoutNode[]; edges: LayoutEdge[] } {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: 'TB', nodesep: 40, ranksep: 80, marginx: 20, marginy: 20 });

  contacts.forEach(c => g.setNode(c.id, { width: NODE_WIDTH, height: NODE_HEIGHT }));
  edges.forEach(e => g.setEdge(e.sourceId, e.targetId));

  dagre.layout(g);

  const nodes: LayoutNode[] = contacts.map(c => {
    const pos = g.node(c.id);
    return {
      id: c.id,
      type: 'contactNode',
      position: { x: pos.x - NODE_WIDTH / 2, y: pos.y - NODE_HEIGHT / 2 },
      data: { contact: c },
    };
  });

  const layoutEdges: LayoutEdge[] = edges.map(e => ({
    id: `${e.sourceId}-${e.targetId}`,
    source: e.sourceId,
    target: e.targetId,
    type: 'reportingEdge',
    data: { confidence: e.confidence, evidence: e.evidence },
  }));

  return { nodes, edges: layoutEdges };
}

export function buildEdgesFromContacts(contacts: Contact[]): OrgChartEdge[] {
  return contacts
    .filter(c => c.managerId)
    .map(c => ({
      id: `${c.managerId}-${c.id}`,
      sourceId: c.managerId!,
      targetId: c.id,
      confidence: c.reportingConfidence ?? 'confirmed',
      evidence: c.reportingEvidence ?? [],
    }));
}
