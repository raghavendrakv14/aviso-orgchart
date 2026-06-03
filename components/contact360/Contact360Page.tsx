'use client';

import { Mail, Phone, Calendar, RefreshCw } from 'lucide-react';
import { Sidebar } from '@/components/ui/Sidebar';
import { ProfileHeader } from '@/components/contact360/ProfileHeader';
import { BehavioralAnalysis } from '@/components/contact360/BehavioralAnalysis';
import { InteractionTimeline } from '@/components/contact360/InteractionTimeline';
import { AIRecommendations } from '@/components/contact360/AIRecommendations';
import { SentimentChart } from '@/components/contact360/SentimentChart';
import { LinkedInCard } from '@/components/contact360/LinkedInCard';
import type { Contact } from '@/types';
import type { Contact360Data } from '@/types/contact360';

interface Contact360PageProps {
  contact: Contact;
  data: Contact360Data;
  accountName: string;
}

interface InteractionCounts {
  emails: number;
  calls: number;
  meetings: number;
}

function computeInteractionCounts(data: Contact360Data): InteractionCounts {
  return data.interactions.reduce<InteractionCounts>(
    (acc, item) => {
      if (item.type === 'email') return { ...acc, emails: acc.emails + 1 };
      if (item.type === 'call') return { ...acc, calls: acc.calls + 1 };
      if (item.type === 'meeting') return { ...acc, meetings: acc.meetings + 1 };
      return acc;
    },
    { emails: 0, calls: 0, meetings: 0 },
  );
}

export function Contact360Page({ contact, data, accountName }: Contact360PageProps) {
  const counts = computeInteractionCounts(data);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      <Sidebar />

      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Sticky profile header */}
        <div className="flex-shrink-0">
          <ProfileHeader
              contact={contact}
              disc={data.disc}
              accountName={accountName}
              accountId={contact.accountId}
            />
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-6">
            {/* Left column — lg:col-span-2 */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <BehavioralAnalysis disc={data.disc} riskSignals={data.riskSignals} />
              <InteractionTimeline interactions={data.interactions} />
              <AIRecommendations
                recommendations={data.recommendations}
                contactName={contact.name}
              />

              {/* Data Sources card */}
              <div
                className="rounded-xl border px-5 py-4"
                style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <RefreshCw className="w-3.5 h-3.5" style={{ color: 'var(--color-text-muted)' }} />
                  <h3 className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--color-text-muted)' }}>
                    Data Sources
                  </h3>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-slate-700">{counts.emails} emails analyzed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm text-slate-700">{counts.calls} calls</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-violet-500" />
                    <span className="text-sm text-slate-700">{counts.meetings} meetings</span>
                  </div>
                </div>
                <p className="text-xs mt-3" style={{ color: 'var(--color-text-muted)' }}>
                  Last refreshed: Apr 10, 2026
                </p>
              </div>
            </div>

            {/* Right column — lg:col-span-1 */}
            <div className="lg:col-span-1 flex flex-col gap-4">
              <SentimentChart
                interactions={data.interactions}
                emotionHistory={contact.emotionHistory}
              />
              <LinkedInCard linkedin={data.linkedin} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
