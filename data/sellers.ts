export interface Seller {
  id: string;
  name: string;
  title: string;
  avatarColor: string;
  initials: string;
  email: string;
}

export const sellers: Seller[] = [
  { id: 'sel-001', name: 'Marcus Webb', title: 'Account Executive', avatarColor: '#1F3864', initials: 'MW', email: 'mwebb@aviso.com' },
  { id: 'sel-002', name: 'Priya Nair', title: 'Solutions Engineer', avatarColor: '#0F766E', initials: 'PN', email: 'pnair@aviso.com' },
  { id: 'sel-003', name: 'Tyler Brooks', title: 'Customer Success Manager', avatarColor: '#7C3AED', initials: 'TB', email: 'tbrooks@aviso.com' },
  { id: 'sel-004', name: 'Leena Shah', title: 'VP Sales', avatarColor: '#B45309', initials: 'LS', email: 'lshah@aviso.com' },
  { id: 'sel-005', name: 'Derek Fong', title: 'Account Executive', avatarColor: '#DC2626', initials: 'DF', email: 'dfong@aviso.com' },
  { id: 'sel-006', name: 'Annika Johansson', title: 'Solutions Engineer', avatarColor: '#0369A1', initials: 'AJ', email: 'ajohansson@aviso.com' },
  { id: 'sel-007', name: 'Carlos Rivera', title: 'Customer Success Manager', avatarColor: '#065F46', initials: 'CR', email: 'crivera@aviso.com' },
  { id: 'sel-008', name: 'Yuki Tanaka', title: 'Solutions Architect', avatarColor: '#6D28D9', initials: 'YT', email: 'ytanaka@aviso.com' },
];

export const sellerById = Object.fromEntries(sellers.map(s => [s.id, s]));
