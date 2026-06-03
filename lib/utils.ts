import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { EmotionLevel, ConfidenceLevel } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  const now = new Date('2026-04-09');
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return 'Today';
  if (days === 1) return '1d ago';
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

export function getEmotionColor(emotion: EmotionLevel): string {
  switch (emotion) {
    case 'positive': return '#16A34A';
    case 'neutral': return '#D97706';
    case 'cooling': return '#EA580C';
    case 'negative': return '#DC2626';
  }
}

export function getEmotionBgColor(emotion: EmotionLevel): string {
  switch (emotion) {
    case 'positive': return '#DCFCE7';
    case 'neutral': return '#FEF3C7';
    case 'cooling': return '#FFEDD5';
    case 'negative': return '#FEE2E2';
  }
}

export function getEmotionLabel(emotion: EmotionLevel): string {
  switch (emotion) {
    case 'positive': return 'Positive';
    case 'neutral': return 'Neutral';
    case 'cooling': return 'Cooling';
    case 'negative': return 'At Risk';
  }
}

export function getConfidenceLabel(confidence: ConfidenceLevel): string {
  switch (confidence) {
    case 'confirmed': return 'Confirmed';
    case 'likely': return 'Likely';
    case 'unlikely': return 'Unlikely';
  }
}

export function getConfidenceStroke(confidence: ConfidenceLevel): string {
  switch (confidence) {
    case 'confirmed': return 'solid';
    case 'likely': return 'dashed';
    case 'unlikely': return 'dotted';
  }
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function formatActivityType(type: 'email' | 'call' | 'meeting'): string {
  switch (type) {
    case 'email': return 'Email';
    case 'call': return 'Call';
    case 'meeting': return 'Meeting';
  }
}
