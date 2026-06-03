import { Contact } from '@/types';

export const lenovoContacts: Contact[] = [
  {
    id: 'lv-001', accountId: 'lenovo', name: 'Yang Yuanqing', title: 'CEO & Chairman', department: 'Executive',
    email: 'yyuanqing@lenovo.com', initials: 'YY', avatarColor: '#1F3864',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:83},{date:'2026-02-01',score:84},{date:'2026-02-15',score:82},{date:'2026-03-01',score:85},{date:'2026-03-15',score:84},{date:'2026-04-01',score:86}],
    roles: ['economic_buyer'], touches: 4, lastActivityDate: '2026-04-03', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: undefined, reportingConfidence: 'confirmed', reportingEvidence: []
  },
  {
    id: 'lv-002', accountId: 'lenovo', name: 'Luca Rossi', title: 'President Infrastructure Solutions Group', department: 'Engineering',
    email: 'lrossi@lenovo.com', initials: 'LR', avatarColor: '#1D4ED8',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:77},{date:'2026-02-01',score:79},{date:'2026-02-15',score:81},{date:'2026-03-01',score:82},{date:'2026-03-15',score:84},{date:'2026-04-01',score:85}],
    roles: ['champion'], touches: 18, lastActivityDate: '2026-04-08', lastActivityType: 'meeting',
    isLocked: true, isActive: true, managerId: 'lv-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'meeting', label:'Meeting Apr 6', date:'2026-04-06', snippet:'Luca confirmed full budget allocation for the project.'}]
  },
  {
    id: 'lv-003', accountId: 'lenovo', name: 'Matt Zielinski', title: 'President North America', department: 'Sales',
    email: 'mzielinski@lenovo.com', initials: 'MZ', avatarColor: '#065F46',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:80},{date:'2026-02-01',score:81},{date:'2026-02-15',score:79},{date:'2026-03-01',score:82},{date:'2026-03-15',score:81},{date:'2026-04-01',score:83}],
    roles: ['influencer'], touches: 13, lastActivityDate: '2026-04-07', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'lv-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'call', label:'Call Apr 5', date:'2026-04-05'}]
  },
  {
    id: 'lv-004', accountId: 'lenovo', name: 'Milko van Duijl', title: 'President Asia Pacific', department: 'Sales',
    email: 'mduijl@lenovo.com', initials: 'MD', avatarColor: '#B45309',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:61},{date:'2026-02-01',score:62},{date:'2026-02-15',score:60},{date:'2026-03-01',score:63},{date:'2026-03-15',score:61},{date:'2026-04-01',score:62}],
    roles: [], touches: 5, lastActivityDate: '2026-03-20', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'lv-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'linkedin', label:'LinkedIn', date:'2026-01-20'}]
  },
  {
    id: 'lv-005', accountId: 'lenovo', name: 'Ken Wong', title: 'President Solutions & Services', department: 'Product',
    email: 'kwong@lenovo.com', initials: 'KW', avatarColor: '#7C3AED',
    emotion: 'cooling', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:71},{date:'2026-02-01',score:67},{date:'2026-02-15',score:63},{date:'2026-03-01',score:60},{date:'2026-03-15',score:56},{date:'2026-04-01',score:52}],
    roles: ['influencer'], touches: 10, lastActivityDate: '2026-04-04', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'lv-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'call', label:'Call Apr 4', date:'2026-04-04', snippet:'Ken mentioned concerns about implementation scope creep.'}]
  },
  {
    id: 'lv-006', accountId: 'lenovo', name: 'Wai Ming Wong', title: 'CFO', department: 'Finance',
    email: 'wmwong@lenovo.com', initials: 'WW', avatarColor: '#0F766E',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:60},{date:'2026-02-01',score:61},{date:'2026-02-15',score:59},{date:'2026-03-01',score:62},{date:'2026-03-15',score:60},{date:'2026-04-01',score:61}],
    roles: [], touches: 3, lastActivityDate: '2026-03-10', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'lv-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'linkedin', label:'LinkedIn', date:'2026-02-01'}]
  },
  {
    id: 'lv-007', accountId: 'lenovo', name: 'Arthur Hu', title: 'SVP & CIO', department: 'Engineering',
    email: 'ahu@lenovo.com', initials: 'AH', avatarColor: '#DC2626',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:79},{date:'2026-02-01',score:80},{date:'2026-02-15',score:78},{date:'2026-03-01',score:81},{date:'2026-03-15',score:80},{date:'2026-04-01',score:82}],
    roles: ['champion'], touches: 15, lastActivityDate: '2026-04-06', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'lv-002', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'meeting', label:'Meeting Apr 4', date:'2026-04-04'}]
  },
  {
    id: 'lv-008', accountId: 'lenovo', name: 'Christian Teismann', title: 'President Commercial Solutions', department: 'Product',
    email: 'cteismann@lenovo.com', initials: 'CT', avatarColor: '#4F46E5',
    emotion: 'negative', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:51},{date:'2026-02-01',score:45},{date:'2026-02-15',score:40},{date:'2026-03-01',score:36},{date:'2026-03-15',score:31},{date:'2026-04-01',score:26}],
    roles: ['blocker'], touches: 5, lastActivityDate: '2026-04-02', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'lv-001', reportingConfidence: 'likely',
    reportingEvidence: [{type:'email', label:'Email Apr 2', date:'2026-04-02', snippet:'Christian raised significant concerns about the ROI model presented.'}]
  },
  {
    id: 'lv-009', accountId: 'lenovo', name: 'David Rabin', title: 'VP Global Marketing', department: 'Marketing',
    email: 'drabin@lenovo.com', initials: 'DR', avatarColor: '#92400E',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:64},{date:'2026-02-01',score:65},{date:'2026-02-15',score:63},{date:'2026-03-01',score:66},{date:'2026-03-15',score:64},{date:'2026-04-01',score:65}],
    roles: [], touches: 6, lastActivityDate: '2026-03-22', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'lv-003', reportingConfidence: 'likely',
    reportingEvidence: [{type:'email', label:'Email Mar 20', date:'2026-03-20'}]
  },
  {
    id: 'lv-010', accountId: 'lenovo', name: 'Yolanda Lee', title: 'Director Cloud Procurement', department: 'Operations',
    email: 'ylee@lenovo.com', initials: 'YL', avatarColor: '#6D28D9',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'low',
    emotionHistory: [{date:'2026-01-15',score:58},{date:'2026-02-01',score:59},{date:'2026-02-15',score:58},{date:'2026-03-01',score:60},{date:'2026-03-15',score:59},{date:'2026-04-01',score:58}],
    roles: [], touches: 4, lastActivityDate: '2026-03-18', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'lv-002', reportingConfidence: 'unlikely',
    reportingEvidence: [{type:'email', label:'Email Mar 15', date:'2026-03-15'}]
  },
  {
    id: 'lv-011', accountId: 'lenovo', name: 'Jennifer Xue', title: 'VP AI & Research', department: 'Research',
    email: 'jxue@lenovo.com', initials: 'JX', avatarColor: '#9D174D',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:74},{date:'2026-02-01',score:76},{date:'2026-02-15',score:78},{date:'2026-03-01',score:79},{date:'2026-03-15',score:81},{date:'2026-04-01',score:82}],
    roles: ['influencer'], touches: 11, lastActivityDate: '2026-04-07', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'lv-007', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'meeting', label:'Meeting Apr 5', date:'2026-04-05'}]
  },
];
