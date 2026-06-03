import { EngagementGrade } from '@/types';

// Grades derived from: emotion (positive=+, cooling/negative=-), emotionTrend, touches count
// Positive + improving + high touches → A range; neutral/stable/moderate → B; cooling/low → C/D
export const engagementGradeByContactId: Record<string, EngagementGrade> = {
  // NVIDIA
  'nv-001': 'A+',   // positive, stable, 8 touches, CEO — strong signal
  'nv-002': 'B+',   // neutral, stable, 5 touches
  'nv-003': 'A',    // positive, improving, 14 touches, champion
  'nv-004': 'C+',   // neutral, stable, 3 touches — low engagement
  'nv-005': 'A+',   // positive, improving, 18 touches, champion
  'nv-006': 'B',    // neutral, stable, 6 touches
  'nv-007': 'A-',   // positive, improving, 11 touches
  'nv-008': 'C',    // cooling, declining, 2 touches
  'nv-009': 'B-',   // neutral, stable, 4 touches
  'nv-010': 'C-',   // cooling, 2 touches, inactive
  'nv-uc-001': 'B+', // uncharted but engaged
  'nv-uc-002': 'C',  // uncharted, minimal

  // Microsoft
  'ms-001': 'A+',   // positive, stable, 12 touches
  'ms-002': 'A-',   // positive, improving, 9 touches
  'ms-003': 'B+',   // positive, stable, 7 touches
  'ms-004': 'C',    // neutral, stable, 3 touches
  'ms-005': 'A',    // positive, improving, 15 touches
  'ms-006': 'B-',   // neutral, declining, 4 touches
  'ms-007': 'B',    // neutral, stable, 6 touches
  'ms-uc-001': 'B+',
  'ms-uc-002': 'C+',

  // OpenAI
  'oai-001': 'A',   // positive, stable, 10 touches
  'oai-002': 'B+',  // positive, improving, 8 touches
  'oai-003': 'B',   // neutral, stable, 5 touches
  'oai-004': 'C+',  // neutral, stable, 3 touches
  'oai-005': 'A-',  // positive, stable, 9 touches
  'oai-006': 'B-',  // neutral, declining, 4 touches
  'oai-uc-001': 'B',
  'oai-uc-002': 'C',

  // Anthropic
  'ant-001': 'A',   // positive, stable, 11 touches
  'ant-002': 'A-',  // positive, improving, 9 touches
  'ant-003': 'B+',  // positive, stable, 7 touches
  'ant-004': 'C',   // neutral, stable, 3 touches
  'ant-005': 'B',   // neutral, stable, 6 touches
  'ant-uc-001': 'B+',
  'ant-uc-002': 'C+',

  // NetApp
  'na-001': 'A-',   // positive, stable, 10 touches
  'na-002': 'B+',   // positive, improving, 8 touches
  'na-003': 'B',    // neutral, stable, 5 touches
  'na-004': 'C+',   // neutral, stable, 3 touches
  'na-005': 'A',    // positive, improving, 13 touches
  'na-006': 'B-',   // neutral, stable, 4 touches
  'na-uc-001': 'C',
  'na-uc-002': 'B-',

  // Lenovo
  'lv-001': 'B+',   // positive, stable, 7 touches
  'lv-002': 'A-',   // positive, improving, 10 touches
  'lv-003': 'B',    // neutral, stable, 6 touches
  'lv-004': 'C+',   // neutral, stable, 3 touches
  'lv-005': 'B+',   // positive, improving, 8 touches
  'lv-006': 'C',    // cooling, 2 touches
  'lv-uc-001': 'C+',
  'lv-uc-002': 'B-',
};

export const gradeColor: Record<EngagementGrade, string> = {
  'A+': '#059669', 'A': '#10B981', 'A-': '#34D399',
  'B+': '#0284C7', 'B': '#0EA5E9', 'B-': '#38BDF8',
  'C+': '#D97706', 'C': '#F59E0B', 'C-': '#FCD34D',
  'D+': '#EA580C', 'D': '#F97316', 'D-': '#FB923C',
};

export const gradeBg: Record<EngagementGrade, string> = {
  'A+': '#ECFDF5', 'A': '#ECFDF5', 'A-': '#ECFDF5',
  'B+': '#EFF6FF', 'B': '#EFF6FF', 'B-': '#EFF6FF',
  'C+': '#FFFBEB', 'C': '#FFFBEB', 'C-': '#FFFBEB',
  'D+': '#FFF7ED', 'D': '#FFF7ED', 'D-': '#FFF7ED',
};
