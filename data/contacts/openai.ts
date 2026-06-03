import { Contact } from '@/types';

export const openaiContacts: Contact[] = [
  {
    id: 'oai-001', accountId: 'openai', name: 'Sam Altman', title: 'CEO', department: 'Executive',
    email: 'saltman@openai.com', initials: 'SA', avatarColor: '#1F3864',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:86},{date:'2026-02-01',score:85},{date:'2026-02-15',score:87},{date:'2026-03-01',score:86},{date:'2026-03-15',score:88},{date:'2026-04-01',score:87}],
    roles: ['economic_buyer'], touches: 6, lastActivityDate: '2026-04-06', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: undefined, reportingConfidence: 'confirmed', reportingEvidence: []
  },
  {
    id: 'oai-002', accountId: 'openai', name: 'Greg Brockman', title: 'President', department: 'Executive',
    email: 'gbrockman@openai.com', initials: 'GB', avatarColor: '#0F766E',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:78},{date:'2026-02-01',score:80},{date:'2026-02-15',score:82},{date:'2026-03-01',score:83},{date:'2026-03-15',score:85},{date:'2026-04-01',score:86}],
    roles: ['champion'], touches: 19, lastActivityDate: '2026-04-08', lastActivityType: 'call',
    isLocked: true, isActive: true, managerId: 'oai-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'linkedin', label:'LinkedIn', date:'2026-01-10'},{type:'call', label:'Call Mar 25', date:'2026-03-25', snippet:'Greg personally endorsed the initiative during the exec call.'}]
  },
  {
    id: 'oai-003', accountId: 'openai', name: 'Mira Murati', title: 'CTO', department: 'Engineering',
    email: 'mmurati@openai.com', initials: 'MM', avatarColor: '#7C3AED',
    emotion: 'cooling', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:73},{date:'2026-02-01',score:69},{date:'2026-02-15',score:65},{date:'2026-03-01',score:62},{date:'2026-03-15',score:58},{date:'2026-04-01',score:54}],
    roles: ['influencer'], touches: 10, lastActivityDate: '2026-04-03', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'oai-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'email', label:'Email Apr 3', date:'2026-04-03', snippet:'Mira noted concerns about the integration complexity.'}]
  },
  {
    id: 'oai-004', accountId: 'openai', name: 'Brad Lightcap', title: 'COO', department: 'Operations',
    email: 'blightcap@openai.com', initials: 'BL', avatarColor: '#1D4ED8',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:80},{date:'2026-02-01',score:81},{date:'2026-02-15',score:80},{date:'2026-03-01',score:82},{date:'2026-03-15',score:81},{date:'2026-04-01',score:83}],
    roles: ['champion'], touches: 15, lastActivityDate: '2026-04-07', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'oai-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'meeting', label:'Meeting Apr 5', date:'2026-04-05'}]
  },
  {
    id: 'oai-005', accountId: 'openai', name: 'Sarah Friar', title: 'CFO', department: 'Finance',
    email: 'sfriar@openai.com', initials: 'SF', avatarColor: '#065F46',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:61},{date:'2026-02-01',score:60},{date:'2026-02-15',score:62},{date:'2026-03-01',score:61},{date:'2026-03-15',score:63},{date:'2026-04-01',score:61}],
    roles: [], touches: 4, lastActivityDate: '2026-03-22', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'oai-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'linkedin', label:'LinkedIn', date:'2026-02-05'}]
  },
  {
    id: 'oai-006', accountId: 'openai', name: 'Jakub Pachocki', title: 'Chief Research Officer', department: 'Research',
    email: 'jpachocki@openai.com', initials: 'JP', avatarColor: '#B45309',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:79},{date:'2026-02-01',score:78},{date:'2026-02-15',score:80},{date:'2026-03-01',score:79},{date:'2026-03-15',score:81},{date:'2026-04-01',score:80}],
    roles: [], touches: 7, lastActivityDate: '2026-04-02', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'oai-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'linkedin', label:'LinkedIn', date:'2026-01-12'}]
  },
  {
    id: 'oai-007', accountId: 'openai', name: 'Kevin Weil', title: 'Chief Product Officer', department: 'Product',
    email: 'kweil@openai.com', initials: 'KW', avatarColor: '#DC2626',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:74},{date:'2026-02-01',score:76},{date:'2026-02-15',score:78},{date:'2026-03-01',score:80},{date:'2026-03-15',score:82},{date:'2026-04-01',score:83}],
    roles: ['influencer'], touches: 13, lastActivityDate: '2026-04-07', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'oai-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'call', label:'Call Apr 7', date:'2026-04-07'}]
  },
  {
    id: 'oai-008', accountId: 'openai', name: 'Liam Fedus', title: 'VP Engineering', department: 'Engineering',
    email: 'lfedus@openai.com', initials: 'LF', avatarColor: '#4F46E5',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:64},{date:'2026-02-01',score:63},{date:'2026-02-15',score:65},{date:'2026-03-01',score:64},{date:'2026-03-15',score:66},{date:'2026-04-01',score:64}],
    roles: [], touches: 6, lastActivityDate: '2026-03-28', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'oai-003', reportingConfidence: 'likely',
    reportingEvidence: [{type:'email', label:'Email Mar 20', date:'2026-03-20'}]
  },
  {
    id: 'oai-009', accountId: 'openai', name: 'Diana Wu', title: 'VP Enterprise Sales', department: 'Sales',
    email: 'dwu@openai.com', initials: 'DW', avatarColor: '#9D174D',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:82},{date:'2026-02-01',score:83},{date:'2026-02-15',score:81},{date:'2026-03-01',score:84},{date:'2026-03-15',score:82},{date:'2026-04-01',score:85}],
    roles: ['champion'], touches: 20, lastActivityDate: '2026-04-08', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'oai-004', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'meeting', label:'Meeting Apr 5', date:'2026-04-05'},{type:'email', label:'Email Apr 7', date:'2026-04-07'}]
  },
  {
    id: 'oai-010', accountId: 'openai', name: 'Marcus Reid', title: 'Director of Procurement', department: 'Operations',
    email: 'mreid@openai.com', initials: 'MR', avatarColor: '#0369A1',
    emotion: 'negative', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:52},{date:'2026-02-01',score:47},{date:'2026-02-15',score:42},{date:'2026-03-01',score:38},{date:'2026-03-15',score:34},{date:'2026-04-01',score:29}],
    roles: ['blocker'], touches: 4, lastActivityDate: '2026-04-01', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'oai-004', reportingConfidence: 'likely',
    reportingEvidence: [{type:'email', label:'Email Apr 1', date:'2026-04-01', snippet:'Marcus raised questions about budget approval cycle timing.'}]
  },
  {
    id: 'oai-011', accountId: 'openai', name: 'Anna Chen', title: 'Senior Director ML Platform', department: 'Engineering',
    email: 'achen@openai.com', initials: 'AC', avatarColor: '#6D28D9',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:81},{date:'2026-02-01',score:82},{date:'2026-02-15',score:80},{date:'2026-03-01',score:83},{date:'2026-03-15',score:82},{date:'2026-04-01',score:84}],
    roles: ['influencer'], touches: 11, lastActivityDate: '2026-04-06', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'oai-008', reportingConfidence: 'likely',
    reportingEvidence: [{type:'call', label:'Call Apr 3', date:'2026-04-03'}]
  },
];
