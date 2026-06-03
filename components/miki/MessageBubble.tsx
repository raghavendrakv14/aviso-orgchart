'use client';

import { Bot, User, CheckCircle, Loader2, Circle } from 'lucide-react';
import { MikiMessage, BuildProgress } from '@/types';
import { MiniOrgChart } from './MiniOrgChart';
import { Contact } from '@/types';

interface MessageBubbleProps {
  message: MikiMessage;
  onChipClick: (action: string, label: string) => void;
  onOpenPanel?: (accountId: string) => void;
}

function renderMarkdown(text: string): React.ReactNode {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    const parts = line.split(/\*\*([^*]+)\*\*/g);
    const rendered = parts.map((part, j) =>
      j % 2 === 1 ? <strong key={j} className="font-semibold text-gray-900">{part}</strong> : part
    );

    if (line.startsWith('•') || line.startsWith('- ')) {
      return (
        <div key={i} className="flex items-start gap-1.5 py-0.5">
          <span className="text-gray-400 mt-0.5 flex-shrink-0">•</span>
          <span>{rendered}</span>
        </div>
      );
    }
    if (line.match(/^\d+\.\s/)) {
      const numMatch = line.match(/^(\d+)\.\s(.+)/);
      if (numMatch) {
        return (
          <div key={i} className="flex items-start gap-1.5 py-0.5">
            <span className="text-gray-400 mt-0.5 flex-shrink-0 font-medium text-xs">{numMatch[1]}.</span>
            <span>{numMatch[2].split(/\*\*([^*]+)\*\*/g).map((p, j) =>
              j % 2 === 1 ? <strong key={j} className="font-semibold text-gray-900">{p}</strong> : p
            )}</span>
          </div>
        );
      }
    }

    if (line.trim() === '') return <div key={i} className="h-1.5" />;
    return <div key={i}>{rendered}</div>;
  });
}

function AgentActivityCard({ steps }: { steps: BuildProgress[] }) {
  const doneCount = steps.filter(s => s.status === 'done').length;
  const total = steps.length;
  const allDone = doneCount === total;

  return (
    <div
      className="mt-2 rounded-lg border overflow-hidden text-xs"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div
        className="px-3 py-2 flex items-center justify-between border-b"
        style={{ background: allDone ? '#F0FDF4' : 'var(--color-surface)', borderColor: 'var(--color-border)' }}
      >
        <span className="font-semibold" style={{ color: allDone ? '#16A34A' : 'var(--color-text-muted)' }}>
          {allDone ? 'Agent activity complete' : 'Agent activity'}
        </span>
        <span
          className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
          style={{
            background: allDone ? '#DCFCE7' : '#EFF6FF',
            color: allDone ? '#16A34A' : '#2563EB',
          }}
        >
          {doneCount}/{total}
        </span>
      </div>
      <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-2 px-3 py-1.5">
            {step.status === 'done' ? (
              <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
            ) : step.status === 'running' ? (
              <Loader2 className="w-3 h-3 text-blue-500 animate-spin flex-shrink-0" />
            ) : (
              <Circle className="w-3 h-3 text-gray-300 flex-shrink-0" />
            )}
            <span className={step.status === 'pending' ? 'text-gray-400' : 'text-gray-700'}>
              {step.label}
            </span>
            <span className="ml-auto text-[9px] font-mono px-1 py-0.5 rounded bg-gray-100 text-gray-500">
              {step.source}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MessageBubble({ message, onChipClick, onOpenPanel }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex items-start gap-2.5 flex-row-reverse mb-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 bg-gray-200">
          <User className="w-3.5 h-3.5 text-gray-500" />
        </div>
        <div
          className="max-w-[75%] px-3 py-2 rounded-xl text-sm text-white"
          style={{ background: 'var(--color-primary)' }}
        >
          {message.content}
        </div>
      </div>
    );
  }

  const agentDone = message.agentActivity?.every(s => s.status === 'done') ?? false;
  const showChart = agentDone && Boolean(message.orgChartAccountId);

  return (
    <div className="flex items-start gap-2.5 mb-2">
      <div
        className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: 'var(--color-primary)' }}
      >
        <Bot className="w-3.5 h-3.5 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <div
          className="px-3 py-2.5 rounded-xl bg-white border text-sm text-gray-700 leading-relaxed"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {renderMarkdown(message.content)}

          {message.agentActivity && (
            <AgentActivityCard steps={message.agentActivity} />
          )}

          {showChart && message.orgChartAccountId && (
            <MiniOrgChart
              accountId={message.orgChartAccountId}
              onOpenPanel={onOpenPanel ?? (() => {})}
              onContactClick={(_contact: Contact) => {}}
            />
          )}
        </div>

        {message.actionChips && message.actionChips.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {message.actionChips.map(chip => (
              <button
                key={chip.action}
                onClick={() => onChipClick(chip.action, chip.label)}
                className="text-xs px-2.5 py-1 rounded-full border font-medium transition-colors hover:border-[#1F3864] hover:text-[#1F3864]"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)', background: 'var(--color-surface)' }}
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
