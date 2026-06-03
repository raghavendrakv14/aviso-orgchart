import { SellerConnection } from '@/types';

// Derived from existing interactions[].participants — "Aviso AE", "Aviso CEO" etc. map to named sellers
export const sellerConnectionsByContactId: Record<string, SellerConnection[]> = {
  // NVIDIA — nv-001 Jensen Huang
  'nv-001': [
    { sellerId: 'sel-001', name: 'Marcus Webb', title: 'Account Executive', avatarColor: '#1F3864', initials: 'MW', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-07', totalCount90d: 6 },
    { sellerId: 'sel-004', name: 'Leena Shah', title: 'VP Sales', avatarColor: '#B45309', initials: 'LS', lastInteractionType: 'email', lastInteractionDate: '2026-03-18', totalCount90d: 3 },
    { sellerId: 'sel-002', name: 'Priya Nair', title: 'Solutions Engineer', avatarColor: '#0F766E', initials: 'PN', lastInteractionType: 'meeting', lastInteractionDate: '2026-03-18', totalCount90d: 2 },
  ],
  // NVIDIA — nv-002 Colette Kress
  'nv-002': [
    { sellerId: 'sel-001', name: 'Marcus Webb', title: 'Account Executive', avatarColor: '#1F3864', initials: 'MW', lastInteractionType: 'call', lastInteractionDate: '2026-03-28', totalCount90d: 4 },
    { sellerId: 'sel-003', name: 'Tyler Brooks', title: 'Customer Success Manager', avatarColor: '#7C3AED', initials: 'TB', lastInteractionType: 'email', lastInteractionDate: '2026-03-10', totalCount90d: 2 },
  ],
  // NVIDIA — nv-003 Debora Shoquist
  'nv-003': [
    { sellerId: 'sel-001', name: 'Marcus Webb', title: 'Account Executive', avatarColor: '#1F3864', initials: 'MW', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-06', totalCount90d: 8 },
    { sellerId: 'sel-002', name: 'Priya Nair', title: 'Solutions Engineer', avatarColor: '#0F766E', initials: 'PN', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-06', totalCount90d: 5 },
    { sellerId: 'sel-003', name: 'Tyler Brooks', title: 'Customer Success Manager', avatarColor: '#7C3AED', initials: 'TB', lastInteractionType: 'call', lastInteractionDate: '2026-03-20', totalCount90d: 3 },
  ],
  // NVIDIA — nv-005 Jay Puri
  'nv-005': [
    { sellerId: 'sel-001', name: 'Marcus Webb', title: 'Account Executive', avatarColor: '#1F3864', initials: 'MW', lastInteractionType: 'call', lastInteractionDate: '2026-04-08', totalCount90d: 10 },
    { sellerId: 'sel-002', name: 'Priya Nair', title: 'Solutions Engineer', avatarColor: '#0F766E', initials: 'PN', lastInteractionType: 'call', lastInteractionDate: '2026-04-01', totalCount90d: 6 },
    { sellerId: 'sel-004', name: 'Leena Shah', title: 'VP Sales', avatarColor: '#B45309', initials: 'LS', lastInteractionType: 'meeting', lastInteractionDate: '2026-03-22', totalCount90d: 4 },
  ],
  // Microsoft — ms-001 Satya Nadella
  'ms-001': [
    { sellerId: 'sel-005', name: 'Derek Fong', title: 'Account Executive', avatarColor: '#DC2626', initials: 'DF', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-05', totalCount90d: 7 },
    { sellerId: 'sel-004', name: 'Leena Shah', title: 'VP Sales', avatarColor: '#B45309', initials: 'LS', lastInteractionType: 'meeting', lastInteractionDate: '2026-03-20', totalCount90d: 4 },
    { sellerId: 'sel-006', name: 'Annika Johansson', title: 'Solutions Engineer', avatarColor: '#0369A1', initials: 'AJ', lastInteractionType: 'call', lastInteractionDate: '2026-03-15', totalCount90d: 3 },
  ],
  // Microsoft — ms-002
  'ms-002': [
    { sellerId: 'sel-005', name: 'Derek Fong', title: 'Account Executive', avatarColor: '#DC2626', initials: 'DF', lastInteractionType: 'call', lastInteractionDate: '2026-04-02', totalCount90d: 5 },
    { sellerId: 'sel-006', name: 'Annika Johansson', title: 'Solutions Engineer', avatarColor: '#0369A1', initials: 'AJ', lastInteractionType: 'meeting', lastInteractionDate: '2026-03-28', totalCount90d: 4 },
  ],
  // Microsoft — ms-005
  'ms-005': [
    { sellerId: 'sel-005', name: 'Derek Fong', title: 'Account Executive', avatarColor: '#DC2626', initials: 'DF', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-08', totalCount90d: 9 },
    { sellerId: 'sel-006', name: 'Annika Johansson', title: 'Solutions Engineer', avatarColor: '#0369A1', initials: 'AJ', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-05', totalCount90d: 6 },
    { sellerId: 'sel-007', name: 'Carlos Rivera', title: 'Customer Success Manager', avatarColor: '#065F46', initials: 'CR', lastInteractionType: 'call', lastInteractionDate: '2026-03-28', totalCount90d: 3 },
  ],
  // OpenAI — oai-001 Sam Altman
  'oai-001': [
    { sellerId: 'sel-008', name: 'Yuki Tanaka', title: 'Solutions Architect', avatarColor: '#6D28D9', initials: 'YT', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-04', totalCount90d: 5 },
    { sellerId: 'sel-004', name: 'Leena Shah', title: 'VP Sales', avatarColor: '#B45309', initials: 'LS', lastInteractionType: 'call', lastInteractionDate: '2026-03-25', totalCount90d: 3 },
  ],
  // OpenAI — oai-002
  'oai-002': [
    { sellerId: 'sel-008', name: 'Yuki Tanaka', title: 'Solutions Architect', avatarColor: '#6D28D9', initials: 'YT', lastInteractionType: 'call', lastInteractionDate: '2026-04-03', totalCount90d: 6 },
    { sellerId: 'sel-001', name: 'Marcus Webb', title: 'Account Executive', avatarColor: '#1F3864', initials: 'MW', lastInteractionType: 'email', lastInteractionDate: '2026-03-28', totalCount90d: 4 },
  ],
  // OpenAI — oai-005
  'oai-005': [
    { sellerId: 'sel-008', name: 'Yuki Tanaka', title: 'Solutions Architect', avatarColor: '#6D28D9', initials: 'YT', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-07', totalCount90d: 7 },
    { sellerId: 'sel-002', name: 'Priya Nair', title: 'Solutions Engineer', avatarColor: '#0F766E', initials: 'PN', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-01', totalCount90d: 4 },
    { sellerId: 'sel-007', name: 'Carlos Rivera', title: 'Customer Success Manager', avatarColor: '#065F46', initials: 'CR', lastInteractionType: 'email', lastInteractionDate: '2026-03-20', totalCount90d: 2 },
  ],
  // Anthropic — ant-001
  'ant-001': [
    { sellerId: 'sel-008', name: 'Yuki Tanaka', title: 'Solutions Architect', avatarColor: '#6D28D9', initials: 'YT', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-05', totalCount90d: 6 },
    { sellerId: 'sel-004', name: 'Leena Shah', title: 'VP Sales', avatarColor: '#B45309', initials: 'LS', lastInteractionType: 'call', lastInteractionDate: '2026-03-22', totalCount90d: 3 },
  ],
  // Anthropic — ant-002
  'ant-002': [
    { sellerId: 'sel-008', name: 'Yuki Tanaka', title: 'Solutions Architect', avatarColor: '#6D28D9', initials: 'YT', lastInteractionType: 'call', lastInteractionDate: '2026-04-04', totalCount90d: 5 },
    { sellerId: 'sel-006', name: 'Annika Johansson', title: 'Solutions Engineer', avatarColor: '#0369A1', initials: 'AJ', lastInteractionType: 'email', lastInteractionDate: '2026-03-30', totalCount90d: 3 },
  ],
  // Anthropic — ant-003
  'ant-003': [
    { sellerId: 'sel-008', name: 'Yuki Tanaka', title: 'Solutions Architect', avatarColor: '#6D28D9', initials: 'YT', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-06', totalCount90d: 8 },
    { sellerId: 'sel-006', name: 'Annika Johansson', title: 'Solutions Engineer', avatarColor: '#0369A1', initials: 'AJ', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-02', totalCount90d: 5 },
    { sellerId: 'sel-007', name: 'Carlos Rivera', title: 'Customer Success Manager', avatarColor: '#065F46', initials: 'CR', lastInteractionType: 'call', lastInteractionDate: '2026-03-25', totalCount90d: 2 },
  ],
  // NetApp — na-001
  'na-001': [
    { sellerId: 'sel-005', name: 'Derek Fong', title: 'Account Executive', avatarColor: '#DC2626', initials: 'DF', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-06', totalCount90d: 8 },
    { sellerId: 'sel-007', name: 'Carlos Rivera', title: 'Customer Success Manager', avatarColor: '#065F46', initials: 'CR', lastInteractionType: 'call', lastInteractionDate: '2026-03-28', totalCount90d: 4 },
  ],
  // NetApp — na-005
  'na-005': [
    { sellerId: 'sel-005', name: 'Derek Fong', title: 'Account Executive', avatarColor: '#DC2626', initials: 'DF', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-08', totalCount90d: 10 },
    { sellerId: 'sel-006', name: 'Annika Johansson', title: 'Solutions Engineer', avatarColor: '#0369A1', initials: 'AJ', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-03', totalCount90d: 6 },
    { sellerId: 'sel-007', name: 'Carlos Rivera', title: 'Customer Success Manager', avatarColor: '#065F46', initials: 'CR', lastInteractionType: 'call', lastInteractionDate: '2026-03-25', totalCount90d: 3 },
  ],
  // Lenovo — lv-001
  'lv-001': [
    { sellerId: 'sel-001', name: 'Marcus Webb', title: 'Account Executive', avatarColor: '#1F3864', initials: 'MW', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-05', totalCount90d: 5 },
    { sellerId: 'sel-003', name: 'Tyler Brooks', title: 'Customer Success Manager', avatarColor: '#7C3AED', initials: 'TB', lastInteractionType: 'call', lastInteractionDate: '2026-03-30', totalCount90d: 3 },
  ],
  // Lenovo — lv-002
  'lv-002': [
    { sellerId: 'sel-001', name: 'Marcus Webb', title: 'Account Executive', avatarColor: '#1F3864', initials: 'MW', lastInteractionType: 'call', lastInteractionDate: '2026-04-07', totalCount90d: 7 },
    { sellerId: 'sel-002', name: 'Priya Nair', title: 'Solutions Engineer', avatarColor: '#0F766E', initials: 'PN', lastInteractionType: 'meeting', lastInteractionDate: '2026-04-04', totalCount90d: 5 },
    { sellerId: 'sel-003', name: 'Tyler Brooks', title: 'Customer Success Manager', avatarColor: '#7C3AED', initials: 'TB', lastInteractionType: 'email', lastInteractionDate: '2026-03-28', totalCount90d: 2 },
  ],
};
