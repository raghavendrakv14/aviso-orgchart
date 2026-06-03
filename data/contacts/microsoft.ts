import { Contact } from '@/types';

export const microsoftContacts: Contact[] = [
  {
    id: 'ms-001', accountId: 'microsoft', name: 'Satya Nadella', title: 'CEO & Chairman', department: 'Executive',
    email: 'snadella@microsoft.com', initials: 'SN', avatarColor: '#1F3864',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:88},{date:'2026-02-01',score:87},{date:'2026-02-15',score:89},{date:'2026-03-01',score:88},{date:'2026-03-15',score:90},{date:'2026-04-01',score:89}],
    roles: ['economic_buyer'], touches: 5, lastActivityDate: '2026-04-05', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: undefined, reportingConfidence: 'confirmed', reportingEvidence: []
  },
  {
    id: 'ms-002', accountId: 'microsoft', name: 'Amy Hood', title: 'EVP & CFO', department: 'Finance',
    email: 'ahood@microsoft.com', initials: 'AH', avatarColor: '#0F766E',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:62},{date:'2026-02-01',score:61},{date:'2026-02-15',score:63},{date:'2026-03-01',score:62},{date:'2026-03-15',score:64},{date:'2026-04-01',score:62}],
    roles: [], touches: 6, lastActivityDate: '2026-03-30', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'ms-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'linkedin', label:'LinkedIn', date:'2026-01-10'},{type:'email', label:'Email Feb 8', date:'2026-02-08'}]
  },
  {
    id: 'ms-003', accountId: 'microsoft', name: 'Brad Smith', title: 'President & Vice Chair', department: 'Legal',
    email: 'bsmith@microsoft.com', initials: 'BS', avatarColor: '#B45309',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:76},{date:'2026-02-01',score:75},{date:'2026-02-15',score:77},{date:'2026-03-01',score:76},{date:'2026-03-15',score:78},{date:'2026-04-01',score:77}],
    roles: [], touches: 3, lastActivityDate: '2026-03-12', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'ms-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'linkedin', label:'LinkedIn', date:'2026-01-05'}]
  },
  {
    id: 'ms-004', accountId: 'microsoft', name: 'Scott Guthrie', title: 'EVP Cloud & AI', department: 'Engineering',
    email: 'sguthrie@microsoft.com', initials: 'SG', avatarColor: '#1D4ED8',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:78},{date:'2026-02-01',score:80},{date:'2026-02-15',score:82},{date:'2026-03-01',score:84},{date:'2026-03-15',score:86},{date:'2026-04-01',score:87}],
    roles: ['champion'], touches: 21, lastActivityDate: '2026-04-08', lastActivityType: 'meeting',
    isLocked: true, isActive: true, managerId: 'ms-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'meeting', label:'Meeting Mar 14', date:'2026-03-14', snippet:'Scott confirmed full alignment on the Q2 rollout.'}]
  },
  {
    id: 'ms-005', accountId: 'microsoft', name: 'Rajesh Jha', title: 'EVP Experiences & Devices', department: 'Product',
    email: 'rjha@microsoft.com', initials: 'RJ', avatarColor: '#7C3AED',
    emotion: 'cooling', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:74},{date:'2026-02-01',score:70},{date:'2026-02-15',score:66},{date:'2026-03-01',score:63},{date:'2026-03-15',score:60},{date:'2026-04-01',score:56}],
    roles: ['influencer'], touches: 11, lastActivityDate: '2026-04-04', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'ms-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'call', label:'Call Apr 4', date:'2026-04-04', snippet:'Rajesh expressed concerns about the implementation timeline.'}]
  },
  {
    id: 'ms-006', accountId: 'microsoft', name: 'Judson Althoff', title: 'EVP & Chief Commercial Officer', department: 'Sales',
    email: 'jalthoff@microsoft.com', initials: 'JA', avatarColor: '#065F46',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:82},{date:'2026-02-01',score:83},{date:'2026-02-15',score:82},{date:'2026-03-01',score:84},{date:'2026-03-15',score:83},{date:'2026-04-01',score:85}],
    roles: ['champion'], touches: 16, lastActivityDate: '2026-04-07', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'ms-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'email', label:'Email Apr 2', date:'2026-04-02'}]
  },
  {
    id: 'ms-007', accountId: 'microsoft', name: 'Kevin Scott', title: 'EVP & CTO', department: 'Engineering',
    email: 'kscott@microsoft.com', initials: 'KS', avatarColor: '#9D174D',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:63},{date:'2026-02-01',score:64},{date:'2026-02-15',score:62},{date:'2026-03-01',score:65},{date:'2026-03-15',score:63},{date:'2026-04-01',score:64}],
    roles: [], touches: 8, lastActivityDate: '2026-03-25', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'ms-004', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'linkedin', label:'LinkedIn', date:'2026-01-10'}]
  },
  {
    id: 'ms-008', accountId: 'microsoft', name: 'Sarah Bird', title: 'VP AI Platform', department: 'Engineering',
    email: 'sbird@microsoft.com', initials: 'SB', avatarColor: '#0369A1',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:76},{date:'2026-02-01',score:78},{date:'2026-02-15',score:80},{date:'2026-03-01',score:82},{date:'2026-03-15',score:83},{date:'2026-04-01',score:85}],
    roles: [], touches: 14, lastActivityDate: '2026-04-06', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'ms-007', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'call', label:'Call Mar 30', date:'2026-03-30'}]
  },
  {
    id: 'ms-009', accountId: 'microsoft', name: 'Loren Jarvis', title: 'Director of Enterprise Sales', department: 'Sales',
    email: 'ljarvis@microsoft.com', initials: 'LJ', avatarColor: '#92400E',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:58},{date:'2026-02-01',score:60},{date:'2026-02-15',score:59},{date:'2026-03-01',score:61},{date:'2026-03-15',score:60},{date:'2026-04-01',score:59}],
    roles: [], touches: 9, lastActivityDate: '2026-04-03', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'ms-006', reportingConfidence: 'likely',
    reportingEvidence: [{type:'email', label:'Email chain Mar 18', date:'2026-03-18'}]
  },
  {
    id: 'ms-010', accountId: 'microsoft', name: 'Michael Garza', title: 'Director Cloud Procurement', department: 'Finance',
    email: 'mgarza@microsoft.com', initials: 'MG', avatarColor: '#4F46E5',
    emotion: 'negative', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:50},{date:'2026-02-01',score:44},{date:'2026-02-15',score:40},{date:'2026-03-01',score:36},{date:'2026-03-15',score:31},{date:'2026-04-01',score:27}],
    roles: ['blocker'], touches: 5, lastActivityDate: '2026-04-02', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'ms-002', reportingConfidence: 'likely',
    reportingEvidence: [{type:'email', label:'Email Apr 2', date:'2026-04-02', snippet:'Michael flagged compliance concerns about the proposed data handling approach.'}]
  },
  {
    id: 'ms-011', accountId: 'microsoft', name: 'Erin Chapple', title: 'VP Azure Infrastructure', department: 'Engineering',
    email: 'echapple@microsoft.com', initials: 'EC', avatarColor: '#6D28D9',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:80},{date:'2026-02-01',score:81},{date:'2026-02-15',score:80},{date:'2026-03-01',score:82},{date:'2026-03-15',score:81},{date:'2026-04-01',score:82}],
    roles: ['influencer'], touches: 12, lastActivityDate: '2026-04-05', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'ms-004', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'meeting', label:'Meeting Apr 1', date:'2026-04-01'}]
  },
];
