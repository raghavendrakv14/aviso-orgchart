import { Contact } from '@/types';

export const anthropicContacts: Contact[] = [
  {
    id: 'ant-001', accountId: 'anthropic', name: 'Dario Amodei', title: 'CEO & Co-Founder', department: 'Executive',
    email: 'damodei@anthropic.com', initials: 'DA', avatarColor: '#1F3864',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:87},{date:'2026-02-01',score:86},{date:'2026-02-15',score:88},{date:'2026-03-01',score:87},{date:'2026-03-15',score:89},{date:'2026-04-01',score:88}],
    roles: ['economic_buyer'], touches: 7, lastActivityDate: '2026-04-07', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: undefined, reportingConfidence: 'confirmed', reportingEvidence: []
  },
  {
    id: 'ant-002', accountId: 'anthropic', name: 'Daniela Amodei', title: 'President & Co-Founder', department: 'Executive',
    email: 'daniela@anthropic.com', initials: 'DA', avatarColor: '#7C3AED',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:81},{date:'2026-02-01',score:83},{date:'2026-02-15',score:84},{date:'2026-03-01',score:86},{date:'2026-03-15',score:87},{date:'2026-04-01',score:89}],
    roles: ['champion'], touches: 16, lastActivityDate: '2026-04-08', lastActivityType: 'call',
    isLocked: true, isActive: true, managerId: 'ant-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'call', label:'Call Apr 6', date:'2026-04-06', snippet:'Daniela strongly advocated for expanding the engagement in Q2.'}]
  },
  {
    id: 'ant-003', accountId: 'anthropic', name: 'Tom Brown', title: 'VP Research', department: 'Research',
    email: 'tbrown@anthropic.com', initials: 'TB', avatarColor: '#065F46',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:64},{date:'2026-02-01',score:63},{date:'2026-02-15',score:65},{date:'2026-03-01',score:64},{date:'2026-03-15',score:66},{date:'2026-04-01',score:64}],
    roles: [], touches: 5, lastActivityDate: '2026-03-25', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'ant-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'linkedin', label:'LinkedIn', date:'2026-01-15'}]
  },
  {
    id: 'ant-004', accountId: 'anthropic', name: 'Chris Olah', title: 'Research Scientist & Founding Member', department: 'Research',
    email: 'colah@anthropic.com', initials: 'CO', avatarColor: '#1D4ED8',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:77},{date:'2026-02-01',score:76},{date:'2026-02-15',score:78},{date:'2026-03-01',score:77},{date:'2026-03-15',score:79},{date:'2026-04-01',score:78}],
    roles: ['influencer'], touches: 6, lastActivityDate: '2026-04-01', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'ant-003', reportingConfidence: 'likely',
    reportingEvidence: [{type:'email', label:'Email Mar 28', date:'2026-03-28'}]
  },
  {
    id: 'ant-005', accountId: 'anthropic', name: 'Jack Clark', title: 'Co-Founder & Policy Lead', department: 'Legal',
    email: 'jclark@anthropic.com', initials: 'JC', avatarColor: '#B45309',
    emotion: 'cooling', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:72},{date:'2026-02-01',score:68},{date:'2026-02-15',score:64},{date:'2026-03-01',score:61},{date:'2026-03-15',score:57},{date:'2026-04-01',score:53}],
    roles: ['influencer'], touches: 8, lastActivityDate: '2026-04-04', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'ant-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'call', label:'Call Apr 4', date:'2026-04-04', snippet:'Jack mentioned his team has bandwidth constraints for the integration project.'}]
  },
  {
    id: 'ant-006', accountId: 'anthropic', name: 'Sam McCandlish', title: 'VP Engineering', department: 'Engineering',
    email: 'smccandlish@anthropic.com', initials: 'SM', avatarColor: '#DC2626',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:80},{date:'2026-02-01',score:81},{date:'2026-02-15',score:80},{date:'2026-03-01',score:82},{date:'2026-03-15',score:81},{date:'2026-04-01',score:83}],
    roles: ['champion'], touches: 17, lastActivityDate: '2026-04-07', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'ant-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'meeting', label:'Meeting Apr 5', date:'2026-04-05'},{type:'email', label:'Email Apr 7', date:'2026-04-07'}]
  },
  {
    id: 'ant-007', accountId: 'anthropic', name: 'Kevin Fischer', title: 'CFO', department: 'Finance',
    email: 'kfischer@anthropic.com', initials: 'KF', avatarColor: '#0F766E',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:59},{date:'2026-02-01',score:61},{date:'2026-02-15',score:60},{date:'2026-03-01',score:62},{date:'2026-03-15',score:61},{date:'2026-04-01',score:60}],
    roles: [], touches: 3, lastActivityDate: '2026-03-15', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'ant-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'linkedin', label:'LinkedIn', date:'2026-02-10'}]
  },
  {
    id: 'ant-008', accountId: 'anthropic', name: 'Zac Hatfield-Dodds', title: 'Director Safety Engineering', department: 'Engineering',
    email: 'zhatfield@anthropic.com', initials: 'ZH', avatarColor: '#4F46E5',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:78},{date:'2026-02-01',score:79},{date:'2026-02-15',score:77},{date:'2026-03-01',score:80},{date:'2026-03-15',score:79},{date:'2026-04-01',score:81}],
    roles: [], touches: 9, lastActivityDate: '2026-04-05', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'ant-006', reportingConfidence: 'likely',
    reportingEvidence: [{type:'call', label:'Call Apr 2', date:'2026-04-02'}]
  },
  {
    id: 'ant-009', accountId: 'anthropic', name: 'Liana Bhatt', title: 'Director of Operations', department: 'Operations',
    email: 'lbhatt@anthropic.com', initials: 'LB', avatarColor: '#9D174D',
    emotion: 'negative', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:53},{date:'2026-02-01',score:48},{date:'2026-02-15',score:43},{date:'2026-03-01',score:39},{date:'2026-03-15',score:34},{date:'2026-04-01',score:29}],
    roles: ['blocker'], touches: 4, lastActivityDate: '2026-04-02', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'ant-001', reportingConfidence: 'unlikely',
    reportingEvidence: [{type:'email', label:'Email Apr 2', date:'2026-04-02', snippet:'Liana flagged several blockers in the procurement process.'}]
  },
  {
    id: 'ant-010', accountId: 'anthropic', name: 'Clara Ott', title: 'Head of Enterprise Sales', department: 'Sales',
    email: 'cott@anthropic.com', initials: 'CO', avatarColor: '#0369A1',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:76},{date:'2026-02-01',score:78},{date:'2026-02-15',score:80},{date:'2026-03-01',score:81},{date:'2026-03-15',score:83},{date:'2026-04-01',score:84}],
    roles: ['champion'], touches: 18, lastActivityDate: '2026-04-08', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'ant-002', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'meeting', label:'Meeting Apr 7', date:'2026-04-07'}]
  },
];
