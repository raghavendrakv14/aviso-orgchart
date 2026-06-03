export type DISCType = 'D' | 'I' | 'S' | 'C';

export interface DISCProfile {
  primary: DISCType;
  scores: {
    D: number; // 0-100
    I: number;
    S: number;
    C: number;
  };
  description: string;
  communicationStyle: string;
  traits: string[];
  engagementTips: string[];
}

export interface InteractionItem {
  id: string;
  type: 'email' | 'call' | 'meeting';
  date: string;
  subject: string;
  summary: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  sentimentScore: number; // 0-100
  participants?: string[];
  snippet?: string;
}

export interface LinkedInProfile {
  headline: string;
  connections: number;
  experience: Array<{
    title: string;
    company: string;
    duration: string;
  }>;
  recentPosts: Array<{
    date: string;
    text: string;
    likes: number;
    comments: number;
  }>;
  skills: string[];
  mutualConnections: number;
}

export interface RiskSignal {
  severity: 'high' | 'medium' | 'low';
  signal: string;
  date: string;
  source: 'email' | 'call' | 'meeting' | 'linkedin';
}

export interface AIRecommendation {
  conversationStarters: string[];
  followUpActions: Array<{
    action: string;
    urgency: 'high' | 'medium' | 'low';
  }>;
  funFacts: string[];
  talkingPoints: string[];
}

export interface EngagementGradeBreakdown {
  reachFrequency: number;    // 0-100
  responsiveness: number;
  sentiment: number;
  executiveAccess: number;
  dealProgress: number;
}

export interface Contact360Data {
  contactId: string;
  disc: DISCProfile;
  interactions: InteractionItem[];
  linkedin: LinkedInProfile;
  riskSignals: RiskSignal[];
  recommendations: AIRecommendation;
  engagementGradeBreakdown?: EngagementGradeBreakdown;
}

export interface SavedChartState {
  accountId: string;
  customPositions: Record<string, { x: number; y: number }>;
  addedContactIds: string[];
  savedAt: string;
}
