import { SavedChartState } from '@/types/contact360';

const KEY_PREFIX = 'aviso-chart-state-';

export function loadChartState(accountId: string): SavedChartState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(`${KEY_PREFIX}${accountId}`);
    if (!raw) return null;
    return JSON.parse(raw) as SavedChartState;
  } catch {
    return null;
  }
}

export function saveChartState(state: SavedChartState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(
    `${KEY_PREFIX}${state.accountId}`,
    JSON.stringify(state),
  );
}

export function clearChartState(accountId: string): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(`${KEY_PREFIX}${accountId}`);
}
