'use client';

import { AlertTriangle } from 'lucide-react';
import { DISCProfile, DISCType, RiskSignal } from '@/types/contact360';
import { formatDate } from '@/lib/utils';
import { DISCRadar } from './DISCRadar';

interface BehavioralAnalysisProps {
  disc: DISCProfile;
  riskSignals: RiskSignal[];
}

const TYPE_COLOR: Record<DISCType, string> = {
  D: '#DC2626',
  I: '#D97706',
  S: '#16A34A',
  C: '#2563EB',
};

const TYPE_BG: Record<DISCType, string> = {
  D: '#FEE2E2',
  I: '#FEF3C7',
  S: '#DCFCE7',
  C: '#DBEAFE',
};

const SEVERITY_STYLES = {
  high: {
    bg: '#FEE2E2',
    text: '#DC2626',
    border: '#FECACA',
    iconColor: '#DC2626',
  },
  medium: {
    bg: '#FEF3C7',
    text: '#92400E',
    border: '#FDE68A',
    iconColor: '#D97706',
  },
  low: {
    bg: '#F3F4F6',
    text: '#374151',
    border: '#E5E7EB',
    iconColor: '#9CA3AF',
  },
};

const SOURCE_LABELS: Record<RiskSignal['source'], string> = {
  email: 'Email',
  call: 'Call',
  meeting: 'Meeting',
  linkedin: 'LinkedIn',
};

export function BehavioralAnalysis({ disc, riskSignals }: BehavioralAnalysisProps) {
  const typeColor = TYPE_COLOR[disc.primary];
  const typeBg = TYPE_BG[disc.primary];

  return (
    <div
      className="rounded-xl border bg-white overflow-hidden"
      style={{ borderColor: 'var(--color-border)' }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-3.5 border-b"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <h3 className="text-sm font-semibold text-gray-900">Behavioral Analysis</h3>
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{ color: typeColor, background: typeBg }}
        >
          {disc.primary} Type
        </span>
      </div>

      {/* Two-column body */}
      <div className="grid grid-cols-[auto_1fr] gap-6 p-5">
        {/* Left: radar chart */}
        <div className="flex-shrink-0 w-[180px]">
          <DISCRadar disc={disc} />
        </div>

        {/* Right: details */}
        <div className="flex flex-col gap-4 min-w-0">
          {/* Communication Style */}
          <section>
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">
              Communication Style
            </p>
            <p className="text-xs text-gray-700 leading-relaxed">{disc.communicationStyle}</p>
          </section>

          {/* Personality Traits */}
          {disc.traits.length > 0 && (
            <section>
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                Personality Traits
              </p>
              <div className="flex flex-wrap gap-1.5">
                {disc.traits.map((trait) => (
                  <span
                    key={trait}
                    className="text-xs px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 font-medium"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Engagement Tips */}
          {disc.engagementTips.length > 0 && (
            <section>
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                Engagement Tips
              </p>
              <ol className="space-y-1">
                {disc.engagementTips.slice(0, 4).map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                    <span
                      className="flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold mt-0.5"
                      style={{ color: typeColor, background: typeBg }}
                    >
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </div>

      {/* Risk Signals */}
      {riskSignals.length > 0 && (
        <div
          className="px-5 pb-5 pt-0 border-t space-y-2"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide pt-4 mb-2">
            Risk Signals
          </p>
          {riskSignals.map((signal, idx) => {
            const styles = SEVERITY_STYLES[signal.severity];
            return (
              <div
                key={idx}
                className="flex items-start gap-2.5 rounded-lg px-3 py-2.5 border"
                style={{ background: styles.bg, borderColor: styles.border }}
              >
                <AlertTriangle
                  className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                  style={{ color: styles.iconColor }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium leading-snug" style={{ color: styles.text }}>
                    {signal.signal}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px]" style={{ color: styles.text, opacity: 0.7 }}>
                      {formatDate(signal.date)}
                    </span>
                    <span
                      className="text-[9px] font-semibold px-1.5 py-0.5 rounded uppercase tracking-wide"
                      style={{ background: 'rgba(0,0,0,0.08)', color: styles.text }}
                    >
                      {SOURCE_LABELS[signal.source]}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
