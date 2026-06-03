'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, Loader2, Circle, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import { contact360Map } from '@/data/contact360';
import { contactsMap } from '@/data/contacts';
import { BuildProgress } from '@/types';
import { BehavioralAnalysis } from './BehavioralAnalysis';
import { SentimentChart } from './SentimentChart';
import { InteractionTimeline } from './InteractionTimeline';
import { LinkedInCard } from './LinkedInCard';
import { AIRecommendations } from './AIRecommendations';

interface Contact360AgentPanelProps {
  contactId: string;
  onBack: () => void;
}

const agentSteps: BuildProgress[] = [
  { source: 'CRM', label: 'Loading CRM interactions', status: 'pending', detail: 'Salesforce + HubSpot' },
  { source: 'Email', label: 'Analyzing email sentiment', status: 'pending', detail: 'NLP pipeline' },
  { source: 'Calendar', label: 'Processing meeting data', status: 'pending', detail: 'Calendar API' },
  { source: 'LinkedIn', label: 'Enriching LinkedIn profile', status: 'pending', detail: 'Sales Navigator' },
  { source: 'AI', label: 'Building DISC profile', status: 'pending', detail: 'Behavioral AI model' },
  { source: 'AI', label: 'Generating recommendations', status: 'pending', detail: 'LLM synthesis' },
];

interface Section {
  id: string;
  title: string;
}

const sections: Section[] = [
  { id: 'disc', title: 'DISC Behavioral Profile' },
  { id: 'sentiment', title: 'Sentiment Trend' },
  { id: 'interactions', title: 'Interaction History' },
  { id: 'linkedin', title: 'LinkedIn Intelligence' },
  { id: 'recommendations', title: 'AI Recommendations' },
];

export function Contact360AgentPanel({ contactId, onBack }: Contact360AgentPanelProps) {
  const [steps, setSteps] = useState<BuildProgress[]>(agentSteps.map(s => ({ ...s })));
  const [isRunning, setIsRunning] = useState(true);
  const [isDone, setIsDone] = useState(false);
  const [runCount, setRunCount] = useState(0);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const data = contact360Map[contactId];
  const contact = contactsMap[contactId];

  function toggleSection(id: string) {
    setCollapsed(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function runAgent() {
    setSteps(agentSteps.map(s => ({ ...s })));
    setIsRunning(true);
    setIsDone(false);
    setRunCount(c => c + 1);
  }

  useEffect(() => {
    if (!isRunning) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    agentSteps.forEach((_, idx) => {
      timers.push(setTimeout(() => {
        setSteps(prev => prev.map((s, i) => i === idx ? { ...s, status: 'running' } : s));
      }, idx * 900));

      timers.push(setTimeout(() => {
        setSteps(prev => prev.map((s, i) => i === idx ? { ...s, status: 'done' } : s));
        if (idx === agentSteps.length - 1) {
          setTimeout(() => { setIsDone(true); setIsRunning(false); }, 400);
        }
      }, idx * 900 + 700));
    });

    return () => timers.forEach(clearTimeout);
  }, [isRunning, runCount]);

  if (!data || !contact) {
    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <p className="text-xs text-gray-400">No data available for this contact.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Agent progress */}
      <div className="px-4 py-3 border-b bg-gray-50" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">
            {isRunning ? 'Running Contact 360 Agent…' : isDone ? 'Analysis Complete' : 'Ready'}
          </span>
          {isDone && (
            <button
              onClick={runAgent}
              className="flex items-center gap-1 text-[10px] text-blue-600 hover:underline font-medium"
            >
              <RefreshCw className="w-3 h-3" /> Refresh
            </button>
          )}
        </div>
        <div className="space-y-1">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              {step.status === 'done' ? (
                <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
              ) : step.status === 'running' ? (
                <Loader2 className="w-3 h-3 text-blue-500 flex-shrink-0 animate-spin" />
              ) : (
                <Circle className="w-3 h-3 text-gray-300 flex-shrink-0" />
              )}
              <span className={`text-[10px] leading-tight ${step.status === 'pending' ? 'text-gray-300' : step.status === 'running' ? 'text-blue-600 font-medium' : 'text-gray-600'}`}>
                {step.label}
              </span>
              {step.status === 'running' && step.detail && (
                <span className="text-[9px] text-gray-400 ml-auto">{step.detail}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sections — only shown after complete */}
      {isDone && (
        <div>
          {sections.map(sec => (
            <div key={sec.id} className="border-b" style={{ borderColor: 'var(--color-border)' }}>
              <button
                className="w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-gray-50 transition-colors"
                onClick={() => toggleSection(sec.id)}
              >
                <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">{sec.title}</span>
                {collapsed[sec.id] ? <ChevronDown className="w-3.5 h-3.5 text-gray-400" /> : <ChevronUp className="w-3.5 h-3.5 text-gray-400" />}
              </button>
              {!collapsed[sec.id] && (
                <div className="px-2 pb-3">
                  {sec.id === 'disc' && (
                    <div className="scale-[0.88] origin-top-left -mx-1">
                      <BehavioralAnalysis disc={data.disc} riskSignals={data.riskSignals} />
                    </div>
                  )}
                  {sec.id === 'sentiment' && (
                    <div className="scale-[0.88] origin-top-left -mx-1">
                      <SentimentChart emotionHistory={contact.emotionHistory} interactions={data.interactions} />
                    </div>
                  )}
                  {sec.id === 'interactions' && (
                    <div className="scale-[0.88] origin-top-left -mx-1">
                      <InteractionTimeline interactions={data.interactions} />
                    </div>
                  )}
                  {sec.id === 'linkedin' && (
                    <div className="scale-[0.88] origin-top-left -mx-1">
                      <LinkedInCard linkedin={data.linkedin} contactName={contact.name} />
                    </div>
                  )}
                  {sec.id === 'recommendations' && (
                    <div className="scale-[0.88] origin-top-left -mx-1">
                      <AIRecommendations recommendations={data.recommendations} contactName={contact.name} />
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
