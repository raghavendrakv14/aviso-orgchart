import { Contact } from '@/types';

export const netappContacts: Contact[] = [
  {
    id: 'na-001', accountId: 'netapp', name: 'George Kurian', title: 'CEO', department: 'Executive',
    email: 'gkurian@netapp.com', initials: 'GK', avatarColor: '#1F3864',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:84},{date:'2026-02-01',score:83},{date:'2026-02-15',score:85},{date:'2026-03-01',score:84},{date:'2026-03-15',score:86},{date:'2026-04-01',score:85}],
    roles: ['economic_buyer'], touches: 5, lastActivityDate: '2026-04-04', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: undefined, reportingConfidence: 'confirmed', reportingEvidence: []
  },
  {
    id: 'na-002', accountId: 'netapp', name: 'Mike Berry', title: 'President & COO', department: 'Operations',
    email: 'mberry@netapp.com', initials: 'MB', avatarColor: '#065F46',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:82},{date:'2026-02-01',score:83},{date:'2026-02-15',score:81},{date:'2026-03-01',score:84},{date:'2026-03-15',score:83},{date:'2026-04-01',score:85}],
    roles: ['champion'], touches: 14, lastActivityDate: '2026-04-07', lastActivityType: 'call',
    isLocked: true, isActive: true, managerId: 'na-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'call', label:'Call Apr 5', date:'2026-04-05', snippet:'Mike indicated full leadership alignment for the deployment.'}]
  },
  {
    id: 'na-003', accountId: 'netapp', name: 'Cesar Cernuda', title: 'President Global Field & Partners', department: 'Sales',
    email: 'ccernuda@netapp.com', initials: 'CC', avatarColor: '#1D4ED8',
    emotion: 'positive', emotionTrend: 'improving', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:78},{date:'2026-02-01',score:80},{date:'2026-02-15',score:82},{date:'2026-03-01',score:83},{date:'2026-03-15',score:85},{date:'2026-04-01',score:86}],
    roles: ['champion'], touches: 21, lastActivityDate: '2026-04-08', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'na-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'meeting', label:'Meeting Apr 6', date:'2026-04-06'}]
  },
  {
    id: 'na-004', accountId: 'netapp', name: 'Jeff Baxter', title: 'SVP Engineering', department: 'Engineering',
    email: 'jbaxter@netapp.com', initials: 'JB', avatarColor: '#7C3AED',
    emotion: 'cooling', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:70},{date:'2026-02-01',score:66},{date:'2026-02-15',score:62},{date:'2026-03-01',score:59},{date:'2026-03-15',score:55},{date:'2026-04-01',score:51}],
    roles: ['influencer'], touches: 9, lastActivityDate: '2026-04-02', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'na-002', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'email', label:'Email Apr 2', date:'2026-04-02', snippet:'Jeff mentioned resource constraints impacting the project scope.'}]
  },
  {
    id: 'na-005', accountId: 'netapp', name: 'Rob Salmon', title: 'EVP Cloud Volumes', department: 'Product',
    email: 'rsalmon@netapp.com', initials: 'RS', avatarColor: '#B45309',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:79},{date:'2026-02-01',score:80},{date:'2026-02-15',score:78},{date:'2026-03-01',score:81},{date:'2026-03-15',score:80},{date:'2026-04-01',score:82}],
    roles: [], touches: 11, lastActivityDate: '2026-04-05', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'na-001', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'call', label:'Call Apr 3', date:'2026-04-03'}]
  },
  {
    id: 'na-006', accountId: 'netapp', name: 'Doug Gourlay', title: 'SVP Cloud GTM', department: 'Sales',
    email: 'dgourlay@netapp.com', initials: 'DG', avatarColor: '#0369A1',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:63},{date:'2026-02-01',score:64},{date:'2026-02-15',score:62},{date:'2026-03-01',score:65},{date:'2026-03-15',score:63},{date:'2026-04-01',score:64}],
    roles: [], touches: 8, lastActivityDate: '2026-03-28', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'na-003', reportingConfidence: 'confirmed',
    reportingEvidence: [{type:'email', label:'Email Mar 25', date:'2026-03-25'}]
  },
  {
    id: 'na-007', accountId: 'netapp', name: 'Matt Fawcett', title: 'SVP & CLO', department: 'Legal',
    email: 'mfawcett@netapp.com', initials: 'MF', avatarColor: '#92400E',
    emotion: 'negative', emotionTrend: 'declining', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:49},{date:'2026-02-01',score:44},{date:'2026-02-15',score:39},{date:'2026-03-01',score:35},{date:'2026-03-15',score:31},{date:'2026-04-01',score:27}],
    roles: ['blocker'], touches: 3, lastActivityDate: '2026-03-30', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'na-001', reportingConfidence: 'likely',
    reportingEvidence: [{type:'email', label:'Email Mar 30', date:'2026-03-30', snippet:'Matt raised data sovereignty concerns that need legal review.'}]
  },
  {
    id: 'na-008', accountId: 'netapp', name: 'Aimee Cardwell', title: 'SVP Cloud Infrastructure', department: 'Engineering',
    email: 'acardwell@netapp.com', initials: 'AC', avatarColor: '#9D174D',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'high',
    emotionHistory: [{date:'2026-01-15',score:81},{date:'2026-02-01',score:82},{date:'2026-02-15',score:80},{date:'2026-03-01',score:83},{date:'2026-03-15',score:82},{date:'2026-04-01',score:84}],
    roles: ['influencer'], touches: 12, lastActivityDate: '2026-04-06', lastActivityType: 'meeting',
    isLocked: false, isActive: true, managerId: 'na-004', reportingConfidence: 'likely',
    reportingEvidence: [{type:'meeting', label:'Meeting Apr 4', date:'2026-04-04'}]
  },
  {
    id: 'na-009', accountId: 'netapp', name: 'Karan Dhillon', title: 'Director Financial Systems', department: 'Finance',
    email: 'kdhillon@netapp.com', initials: 'KD', avatarColor: '#6D28D9',
    emotion: 'neutral', emotionTrend: 'stable', emotionConfidence: 'low',
    emotionHistory: [{date:'2026-01-15',score:57},{date:'2026-02-01',score:58},{date:'2026-02-15',score:57},{date:'2026-03-01',score:59},{date:'2026-03-15',score:58},{date:'2026-04-01',score:57}],
    roles: [], touches: 2, lastActivityDate: '2026-02-20', lastActivityType: 'email',
    isLocked: false, isActive: false, managerId: 'na-001', reportingConfidence: 'unlikely',
    reportingEvidence: [{type:'email', label:'Email Feb 20', date:'2026-02-20'}]
  },
  {
    id: 'na-010', accountId: 'netapp', name: 'Michelle Baiocchi', title: 'VP Marketing', department: 'Marketing',
    email: 'mbaiocchi@netapp.com', initials: 'MB', avatarColor: '#DC2626',
    emotion: 'positive', emotionTrend: 'stable', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:75},{date:'2026-02-01',score:74},{date:'2026-02-15',score:76},{date:'2026-03-01',score:75},{date:'2026-03-15',score:77},{date:'2026-04-01',score:76}],
    roles: [], touches: 5, lastActivityDate: '2026-03-24', lastActivityType: 'email',
    isLocked: false, isActive: true, managerId: 'na-003', reportingConfidence: 'likely',
    reportingEvidence: [{type:'email', label:'Email Mar 24', date:'2026-03-24'}]
  },
  {
    id: 'na-011', accountId: 'netapp', name: 'Andy Banta', title: 'VP Cloud Strategy', department: 'Product',
    email: 'abanta@netapp.com', initials: 'AB', avatarColor: '#0F766E',
    emotion: 'cooling', emotionTrend: 'declining', emotionConfidence: 'medium',
    emotionHistory: [{date:'2026-01-15',score:68},{date:'2026-02-01',score:65},{date:'2026-02-15',score:62},{date:'2026-03-01',score:60},{date:'2026-03-15',score:57},{date:'2026-04-01',score:54}],
    roles: [], touches: 7, lastActivityDate: '2026-04-03', lastActivityType: 'call',
    isLocked: false, isActive: true, managerId: 'na-005', reportingConfidence: 'likely',
    reportingEvidence: [{type:'call', label:'Call Apr 3', date:'2026-04-03', snippet:'Andy noted budget has been tightened for non-core initiatives.'}]
  },
];
