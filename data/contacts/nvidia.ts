import { Contact } from '@/types';

export const nvidiaContacts: Contact[] = [
  {
    id: 'nv-001', accountId: 'nvidia', name: 'Jensen Huang', title: 'CEO & Co-Founder', department: 'Executive',
    email: 'jhuang@nvidia.com', initials: 'JH', avatarColor: '#1F3864',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [
      {date:'2026-01-15',score:85},{date:'2026-02-01',score:82},{date:'2026-02-15',score:86},
      {date:'2026-03-01',score:84},{date:'2026-03-15',score:87},{date:'2026-04-01',score:85}
    ],
    roles: ['economic_buyer'], touches: 8, lastActivityDate: '2026-04-07', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: undefined,
    reportingConfidence: 'confirmed',
    reportingEvidence: []
  },
  {
    id: 'nv-002', accountId: 'nvidia', name: 'Colette Kress', title: 'EVP & CFO', department: 'Finance',
    email: 'ckress@nvidia.com', initials: 'CK', avatarColor: '#0F766E',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [
      {date:'2026-01-15',score:60},{date:'2026-02-01',score:58},{date:'2026-02-15',score:62},
      {date:'2026-03-01',score:61},{date:'2026-03-15',score:59},{date:'2026-04-01',score:60}
    ],
    roles: ['influencer'], touches: 5, lastActivityDate: '2026-03-28', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'nv-001',
    reportingConfidence: 'confirmed',
    reportingEvidence: [
      {type:'linkedin', label:'LinkedIn profile', date:'2026-01-05'},
      {type:'email', label:'Email thread Feb 12', date:'2026-02-12'}
    ]
  },
  {
    id: 'nv-003', accountId: 'nvidia', name: 'Debora Shoquist', title: 'EVP Operations', department: 'Operations',
    email: 'dshoquist@nvidia.com', initials: 'DS', avatarColor: '#7C3AED',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'high',
    emotionHistory: [
      {date:'2026-01-15',score:70},{date:'2026-02-01',score:73},{date:'2026-02-15',score:76},
      {date:'2026-03-01',score:79},{date:'2026-03-15',score:81},{date:'2026-04-01',score:83}
    ],
    roles: ['champion'], touches: 14, lastActivityDate: '2026-04-06', lastActivityType: 'meeting',
    isLocked: true, isActive: true, managerId: 'nv-001',
    reportingConfidence: 'confirmed',
    reportingEvidence: [
      {type:'email', label:'Email thread Mar 8', date:'2026-03-08', snippet:'Debora confirmed she reports directly to Jensen on this initiative.'},
      {type:'linkedin', label:'LinkedIn', date:'2026-01-10'}
    ]
  },
  {
    id: 'nv-004', accountId: 'nvidia', name: 'Tim Teter', title: 'EVP General Counsel', department: 'Legal',
    email: 'tteter@nvidia.com', initials: 'TT', avatarColor: '#B45309',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [
      {date:'2026-01-15',score:55},{date:'2026-02-01',score:54},{date:'2026-02-15',score:57},
      {date:'2026-03-01',score:55},{date:'2026-03-15',score:56},{date:'2026-04-01',score:55}
    ],
    roles: [], touches: 3, lastActivityDate: '2026-03-05', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'nv-001',
    reportingConfidence: 'likely',
    reportingEvidence: [
      {type:'linkedin', label:'LinkedIn', date:'2026-02-01'}
    ]
  },
  {
    id: 'nv-005', accountId: 'nvidia', name: 'Jay Puri', title: 'EVP Worldwide Field Operations', department: 'Sales',
    email: 'jpuri@nvidia.com', initials: 'JP', avatarColor: '#DC2626',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'high',
    emotionHistory: [
      {date:'2026-01-15',score:72},{date:'2026-02-01',score:75},{date:'2026-02-15',score:78},
      {date:'2026-03-01',score:80},{date:'2026-03-15',score:82},{date:'2026-04-01',score:84}
    ],
    roles: ['champion'], touches: 18, lastActivityDate: '2026-04-08', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'nv-001',
    reportingConfidence: 'confirmed',
    reportingEvidence: [
      {type:'call', label:'Call transcript Mar 22', date:'2026-03-22', snippet:'Jay confirmed his team is the key decision-making unit.'},
      {type:'email', label:'Email Apr 2', date:'2026-04-02'}
    ]
  },
  {
    id: 'nv-006', accountId: 'nvidia', name: 'Bill Dally', title: 'SVP Research & Chief Scientist', department: 'Research',
    email: 'bdally@nvidia.com', initials: 'BD', avatarColor: '#0369A1',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'low',
    emotionHistory: [
      {date:'2026-01-15',score:58},{date:'2026-02-01',score:60},{date:'2026-02-15',score:59},
      {date:'2026-03-01',score:61},{date:'2026-03-15',score:60},{date:'2026-04-01',score:59}
    ],
    roles: [], touches: 2, lastActivityDate: '2026-02-14', lastActivityType: 'email',
    isLocked: false, isActive: false, managerId: 'nv-001',
    reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'linkedin', label:'LinkedIn', date:'2026-01-08'}]
  },
  {
    id: 'nv-007', accountId: 'nvidia', name: 'Chris Malachowsky', title: 'Co-Founder & Fellow', department: 'Research',
    email: 'cmalachowsky@nvidia.com', initials: 'CM', avatarColor: '#6D28D9',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [
      {date:'2026-01-15',score:75},{date:'2026-02-01',score:74},{date:'2026-02-15',score:76},
      {date:'2026-03-01',score:75},{date:'2026-03-15',score:77},{date:'2026-04-01',score:76}
    ],
    roles: [], touches: 4, lastActivityDate: '2026-03-20', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'nv-001',
    reportingConfidence: 'likely',
    reportingEvidence: [{type:'web', label:'Press release Mar 10', date:'2026-03-10'}]
  },
  {
    id: 'nv-008', accountId: 'nvidia', name: 'Manuvir Das', title: 'VP Enterprise Computing', department: 'Engineering',
    email: 'mdas@nvidia.com', initials: 'MD', avatarColor: '#065F46',
    emotion: 'cooling', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [
      {date:'2026-01-15',score:74},{date:'2026-02-01',score:70},{date:'2026-02-15',score:65},
      {date:'2026-03-01',score:61},{date:'2026-03-15',score:57},{date:'2026-04-01',score:52}
    ],
    roles: ['influencer'], touches: 9, lastActivityDate: '2026-04-03', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'nv-003',
    reportingConfidence: 'confirmed',
    reportingEvidence: [
      {type:'call', label:'Call transcript Mar 28', date:'2026-03-28', snippet:'Manuvir mentioned they are reviewing vendor options for Q3.'},
      {type:'email', label:'Email Mar 15', date:'2026-03-15'}
    ]
  },
  {
    id: 'nv-009', accountId: 'nvidia', name: 'Aarti Shah', title: 'VP IT & CIO', department: 'Engineering',
    email: 'ashah@nvidia.com', initials: 'AS', avatarColor: '#9D174D',
    emotion: 'negative', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [
      {date:'2026-01-15',score:55},{date:'2026-02-01',score:48},{date:'2026-02-15',score:43},
      {date:'2026-03-01',score:38},{date:'2026-03-15',score:32},{date:'2026-04-01',score:28}
    ],
    roles: ['blocker'], touches: 6, lastActivityDate: '2026-04-01', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'nv-003',
    reportingConfidence: 'likely',
    reportingEvidence: [
      {type:'email', label:'Email Apr 1', date:'2026-04-01', snippet:'Aarti raised concerns about the integration timeline and cost overruns.'}
    ]
  },
  {
    id: 'nv-010', accountId: 'nvidia', name: 'Brittany Turner', title: 'Director of Procurement', department: 'Operations',
    email: 'bturner@nvidia.com', initials: 'BT', avatarColor: '#92400E',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [
      {date:'2026-01-15',score:60},{date:'2026-02-01',score:61},{date:'2026-02-15',score:62},
      {date:'2026-03-01',score:60},{date:'2026-03-15',score:61},{date:'2026-04-01',score:60}
    ],
    roles: [], touches: 7, lastActivityDate: '2026-04-02', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'nv-003',
    reportingConfidence: 'likely',
    reportingEvidence: [{type:'email', label:'Email chain Feb 20', date:'2026-02-20'}]
  },
  {
    id: 'nv-011', accountId: 'nvidia', name: 'Tony Paikeday', title: 'VP AI Systems', department: 'Engineering',
    email: 'tpaikeday@nvidia.com', initials: 'TP', avatarColor: '#1D4ED8',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [
      {date:'2026-01-15',score:80},{date:'2026-02-01',score:82},{date:'2026-02-15',score:81},
      {date:'2026-03-01',score:83},{date:'2026-03-15',score:82},{date:'2026-04-01',score:84}
    ],
    roles: ['champion'], touches: 22, lastActivityDate: '2026-04-08', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'nv-008',
    reportingConfidence: 'confirmed',
    reportingEvidence: [
      {type:'meeting', label:'Meeting Mar 5', date:'2026-03-05'},
      {type:'email', label:'Email thread Apr 1', date:'2026-04-01'}
    ]
  },
  {
    id: 'nv-012', accountId: 'nvidia', name: 'Kimberly Powell', title: 'VP Healthcare AI', department: 'Engineering',
    email: 'kpowell@nvidia.com', initials: 'KP', avatarColor: '#4F46E5',
    emotion: 'cooling', emotionTrend: 'declining', emotionConfidence: 'medium',
    emotionHistory: [
      {date:'2026-01-15',score:72},{date:'2026-02-01',score:68},{date:'2026-02-15',score:65},
      {date:'2026-03-01',score:62},{date:'2026-03-15',score:59},{date:'2026-04-01',score:55}
    ],
    roles: [], touches: 8, lastActivityDate: '2026-04-04', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'nv-008',
    reportingConfidence: 'likely',
    reportingEvidence: [
      {type:'call', label:'Call Mar 25', date:'2026-03-25', snippet:'Kimberly seemed hesitant about the expanded scope.'}
    ]
  },
  {
    id: 'nv-013', accountId: 'nvidia', name: 'Rachel Weston', title: 'Director Financial Planning', department: 'Finance',
    email: 'rweston@nvidia.com', initials: 'RW', avatarColor: '#0F766E',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [
      {date:'2026-01-15',score:58},{date:'2026-02-01',score:60},{date:'2026-02-15',score:59},
      {date:'2026-03-01',score:61},{date:'2026-03-15',score:60},{date:'2026-04-01',score:59}
    ],
    roles: [], touches: 4, lastActivityDate: '2026-03-18', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'nv-002',
    reportingConfidence: 'unlikely',
    reportingEvidence: [{type:'email', label:'Email Mar 10', date:'2026-03-10'}]
  },
];
