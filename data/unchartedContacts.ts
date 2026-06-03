import { Contact } from '@/types';

// Contacts not yet in the org chart — can be added via the Add Contact panel
export const unchartedContacts: Contact[] = [
  // NVIDIA
  {
    id: 'nv-u001', accountId: 'nvidia', name: 'David Hung', title: 'VP AI Infrastructure',
    department: 'Engineering', email: 'dhung@nvidia.com', initials: 'DH', avatarColor: '#0369A1',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'low',
    emotionHistory: [
      { date: '2026-03-15', score: 72 }, { date: '2026-04-01', score: 76 }, { date: '2026-04-10', score: 79 },
    ],
    roles: [], touches: 2, lastActivityDate: '2026-04-08', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'nv-005',
    reportingConfidence: 'likely', reportingEvidence: [],
  },
  {
    id: 'nv-u002', accountId: 'nvidia', name: 'Sandy Abed', title: 'Director Cloud Partnerships',
    department: 'Sales', email: 'sabed@nvidia.com', initials: 'SA', avatarColor: '#7C3AED',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'low',
    emotionHistory: [
      { date: '2026-03-20', score: 58 }, { date: '2026-04-05', score: 61 },
    ],
    roles: [], touches: 1, lastActivityDate: '2026-04-05', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'nv-005',
    reportingConfidence: 'unlikely', reportingEvidence: [],
  },
  // Microsoft
  {
    id: 'ms-u001', accountId: 'microsoft', name: 'Priya Misra', title: 'Director AI Strategy',
    department: 'Product', email: 'pmisra@microsoft.com', initials: 'PM', avatarColor: '#0891B2',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'low',
    emotionHistory: [
      { date: '2026-03-18', score: 70 }, { date: '2026-04-03', score: 74 }, { date: '2026-04-09', score: 77 },
    ],
    roles: [], touches: 3, lastActivityDate: '2026-04-09', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'ms-004',
    reportingConfidence: 'likely', reportingEvidence: [],
  },
  {
    id: 'ms-u002', accountId: 'microsoft', name: 'Tom Keane', title: 'VP Government Cloud',
    department: 'Sales', email: 'tkeane@microsoft.com', initials: 'TK', avatarColor: '#B45309',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'low',
    emotionHistory: [
      { date: '2026-03-25', score: 60 }, { date: '2026-04-07', score: 62 },
    ],
    roles: [], touches: 2, lastActivityDate: '2026-04-07', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'ms-006',
    reportingConfidence: 'unlikely', reportingEvidence: [],
  },
  // OpenAI
  {
    id: 'oai-u001', accountId: 'openai', name: 'Kayla Thompson', title: 'Director of Partnerships',
    department: 'Sales', email: 'kthompson@openai.com', initials: 'KT', avatarColor: '#16A34A',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'low',
    emotionHistory: [
      { date: '2026-03-20', score: 74 }, { date: '2026-04-04', score: 76 },
    ],
    roles: [], touches: 2, lastActivityDate: '2026-04-04', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'oai-009',
    reportingConfidence: 'likely', reportingEvidence: [],
  },
  {
    id: 'oai-u002', accountId: 'openai', name: 'Russ Cohn', title: 'VP Legal & Compliance',
    department: 'Legal', email: 'rcohn@openai.com', initials: 'RC', avatarColor: '#DC2626',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'low',
    emotionHistory: [
      { date: '2026-03-10', score: 55 }, { date: '2026-04-01', score: 57 },
    ],
    roles: [], touches: 1, lastActivityDate: '2026-04-01', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'oai-001',
    reportingConfidence: 'unlikely', reportingEvidence: [],
  },
  // Anthropic
  {
    id: 'ant-u001', accountId: 'anthropic', name: 'Maya Goldberg', title: 'Director of Product',
    department: 'Product', email: 'mgoldberg@anthropic.com', initials: 'MG', avatarColor: '#7C3AED',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'low',
    emotionHistory: [
      { date: '2026-03-22', score: 71 }, { date: '2026-04-06', score: 75 },
    ],
    roles: [], touches: 2, lastActivityDate: '2026-04-06', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'ant-001',
    reportingConfidence: 'likely', reportingEvidence: [],
  },
  // NetApp
  {
    id: 'na-u001', accountId: 'netapp', name: 'Brian Wong', title: 'Director Cloud Architecture',
    department: 'Engineering', email: 'bwong@netapp.com', initials: 'BW', avatarColor: '#0F766E',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'low',
    emotionHistory: [
      { date: '2026-03-25', score: 68 }, { date: '2026-04-05', score: 71 },
    ],
    roles: [], touches: 2, lastActivityDate: '2026-04-05', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'na-008',
    reportingConfidence: 'likely', reportingEvidence: [],
  },
  // Lenovo
  {
    id: 'lv-u001', accountId: 'lenovo', name: 'Steven Park', title: 'VP AI Solutions',
    department: 'Product', email: 'spark@lenovo.com', initials: 'SP', avatarColor: '#0369A1',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'low',
    emotionHistory: [
      { date: '2026-03-18', score: 70 }, { date: '2026-04-02', score: 74 }, { date: '2026-04-09', score: 77 },
    ],
    roles: [], touches: 3, lastActivityDate: '2026-04-09', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'lv-002',
    reportingConfidence: 'likely', reportingEvidence: [],
  },
];

export const unchartedByAccount: Record<string, Contact[]> = {
  nvidia: unchartedContacts.filter(c => c.accountId === 'nvidia'),
  microsoft: unchartedContacts.filter(c => c.accountId === 'microsoft'),
  openai: unchartedContacts.filter(c => c.accountId === 'openai'),
  anthropic: unchartedContacts.filter(c => c.accountId === 'anthropic'),
  netapp: unchartedContacts.filter(c => c.accountId === 'netapp'),
  lenovo: unchartedContacts.filter(c => c.accountId === 'lenovo'),
};
