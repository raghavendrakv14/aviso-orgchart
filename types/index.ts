export type EmotionLevel = 'positive' | 'neutral' | 'cooling' | 'negative';
export type ConfidenceLevel = 'confirmed' | 'likely' | 'unlikely';
export type ContactRole = 'champion' | 'economic_buyer' | 'blocker' | 'influencer' | 'user' | 'coach' | 'technical_buyer';
export type Department = 'Engineering' | 'Sales' | 'Finance' | 'Marketing' | 'Product' | 'Operations' | 'Legal' | 'HR' | 'Executive' | 'Research';
export type EngagementGrade = 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D+' | 'D' | 'D-';

export interface SellerConnection {
  sellerId: string;
  name: string;
  title: string;
  avatarColor: string;
  initials: string;
  lastInteractionType: 'email' | 'call' | 'meeting';
  lastInteractionDate: string;
  totalCount90d: number;
}

export interface OpenDeal {
  id: string;
  name: string;
  stage: string;
  closeDate: string;
  amount: number;
  contactGrade: EngagementGrade;
  contactRole: ContactRole;
  urgency?: 'high' | 'medium' | 'low';
}

export interface BuyingCommitteeRecommendation {
  id: string;
  contactId: string;
  accountId: string;
  suggestedRole: ContactRole;
  reasoning: string;
  confidence: ConfidenceLevel;
  evidence: EvidenceItem[];
  lastInteraction?: string;
  engagementGrade: EngagementGrade;
}

export interface EmotionDataPoint {
  date: string;
  score: number; // 0-100, higher = more positive
}

export interface EvidenceItem {
  type: 'email' | 'call' | 'meeting' | 'linkedin' | 'news' | 'web';
  label: string;
  date: string;
  snippet?: string;
  url?: string;
}

export interface Contact {
  id: string;
  accountId: string;
  name: string;
  title: string;
  department: Department;
  email: string;
  avatar?: string; // initials fallback
  initials: string;
  avatarColor: string;
  emotion: EmotionLevel;
  emotionTrend: 'improving' | 'stable' | 'declining';
  emotionHistory: EmotionDataPoint[];
  emotionConfidence: 'high' | 'medium' | 'low';
  roles: ContactRole[];
  touches: number;
  lastActivityDate: string; // ISO date
  lastActivityType: 'email' | 'call' | 'meeting';
  isLocked: boolean;
  isActive: boolean; // false = no activity 45d+
  managerId?: string; // null for CEO
  reportingConfidence?: ConfidenceLevel;
  reportingEvidence?: EvidenceItem[];
  notes?: string;
  engagementGrade?: EngagementGrade;
  avgResponseHours?: number;
  isBuyingCommittee?: boolean;
}

export interface OrgChartNode {
  id: string;
  contact: Contact;
}

export interface OrgChartEdge {
  id: string;
  sourceId: string;
  targetId: string;
  confidence: ConfidenceLevel;
  evidence: EvidenceItem[];
}

export interface OrgChart {
  accountId: string;
  nodes: OrgChartNode[];
  edges: OrgChartEdge[];
  version: number;
  lastUpdated: string;
  pendingDiffs: number;
  viewMode: 'account' | 'opportunity' | 'executive';
}

export interface Account {
  id: string;
  name: string;
  ticker?: string;
  industry: string;
  website: string;
  size: string;
  logo?: string;
  contacts: number;
  lastUpdated: string;
  hasChart: boolean;
  pendingDiffs: number;
}

export type DiffChangeType = 'new_contact' | 'title_change' | 'emotion_shift' | 'removal';

export interface DiffChange {
  id: string;
  type: DiffChangeType;
  contact: Partial<Contact>;
  previousValue?: string;
  newValue?: string;
  evidence: EvidenceItem[];
  impactNote?: string;
  emotionHistory?: EmotionDataPoint[];
  proposedParentId?: string;
  proposedParentName?: string;
  proposedConfidence?: ConfidenceLevel;
}

export interface BuildProgress {
  source: string;
  label: string;
  status: 'pending' | 'running' | 'done';
  detail?: string;
}

export interface MikiMessage {
  id: string;
  role: 'user' | 'miki';
  content: string;
  timestamp: string;
  agentActivity?: BuildProgress[];
  orgChartAccountId?: string; // triggers inline mini chart after activity completes
  actionChips?: { label: string; action: string }[];
}
