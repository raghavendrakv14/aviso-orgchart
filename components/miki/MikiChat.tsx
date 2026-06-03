'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Bot, Loader2 } from 'lucide-react';
import { MikiMessage, BuildProgress } from '@/types';
import { MessageBubble } from './MessageBubble';
import { OrgChartArtifactPanel } from './OrgChartArtifactPanel';
import { cn } from '@/lib/utils';
import { contact360Map } from '@/data/contact360';
import { contactsMap, contactsByAccount } from '@/data/contacts';
import { accountsMap } from '@/data/accounts';

const SUGGESTED_PROMPTS = [
  'DISC profile of Jensen Huang',
  'Conversation starters for Daniela Amodei',
  'Risk summary for OpenAI',
  'Build org chart for Microsoft',
  'Compare champions at NVIDIA vs Anthropic',
  'Who should I reach out to at Lenovo?',
];

// Agent build steps — always 6 steps, all completing
const BUILD_STEPS: BuildProgress[] = [
  { source: 'CRM', label: 'Pulling CRM contacts', status: 'pending' },
  { source: 'Email', label: 'Analyzing email threads', status: 'pending' },
  { source: 'Calendar', label: 'Processing meeting data', status: 'pending' },
  { source: 'LinkedIn', label: 'Enriching from LinkedIn', status: 'pending' },
  { source: 'AI', label: 'Building hierarchy model', status: 'pending' },
  { source: 'AI', label: 'Generating sentiment scores', status: 'pending' },
];

const ACCOUNT_KEYWORDS: Record<string, string[]> = {
  nvidia: ['nvidia', 'jensen'],
  microsoft: ['microsoft', 'satya', 'ms'],
  openai: ['openai', 'open ai', 'sam altman'],
  anthropic: ['anthropic', 'dario', 'daniela'],
  netapp: ['netapp', 'net app', 'george kurian'],
  lenovo: ['lenovo', 'yang'],
};

function detectBuildAccount(msg: string): string | null {
  const lower = msg.toLowerCase();
  const isBuildIntent = lower.includes('build') || lower.includes('create') || lower.includes('generate') || lower.includes('show') || lower.includes('org chart');
  if (!isBuildIntent) return null;
  for (const [accountId, keywords] of Object.entries(ACCOUNT_KEYWORDS)) {
    if (keywords.some(kw => lower.includes(kw))) return accountId;
  }
  return null;
}

function sleep(ms: number): Promise<void> {
  return new Promise(r => setTimeout(r, ms));
}

function generateMikiResponse(userMsg: string): Omit<MikiMessage, 'id' | 'timestamp'> {
  const lower = userMsg.toLowerCase();

  if (lower.includes('blocker') || lower.includes('risk')) {
    return {
      role: 'miki',
      content: `I found **3 active blockers** across your tracked accounts:\n\n• **Christian Teismann** (Lenovo, President Commercial Solutions) — Score: 26, declining since Feb\n• **Marcus Reid** (OpenAI, Director of Procurement) — Score: 29, budget cycle concerns\n• **Matt Fawcett** (NetApp, SVP & CLO) — Score: 27, data sovereignty issues\n\nAll three are in the **negative** sentiment range and trending down. I'd recommend executive re-engagement within the next 5 days to avoid deal risk escalation.`,
      actionChips: [
        { label: 'View Lenovo chart', action: '/orgchart/lenovo' },
        { label: 'View OpenAI chart', action: '/orgchart/openai' },
        { label: 'Draft outreach', action: 'draft_outreach' },
      ],
    };
  }

  if (lower.includes('champion')) {
    return {
      role: 'miki',
      content: `You have **12 champions** across all accounts. Here are the strongest:\n\n• **Scott Guthrie** (Microsoft, EVP Cloud & AI) — Score: 87, improving ↑\n• **Daniela Amodei** (Anthropic, President) — Score: 89, improving ↑\n• **Greg Brockman** (OpenAI, President) — Score: 86, improving ↑\n• **Cesar Cernuda** (NetApp, President Global Field) — Score: 86, improving ↑\n\nAll four are actively engaged (last touch: <3 days). I'd prioritize Daniela and Scott for expansion conversations.`,
      actionChips: [
        { label: 'View Microsoft', action: '/orgchart/microsoft' },
        { label: 'View Anthropic', action: '/orgchart/anthropic' },
      ],
    };
  }

  if (lower.includes('cooling') || lower.includes('sentiment') || lower.includes('emotion')) {
    return {
      role: 'miki',
      content: `**5 contacts have cooling sentiment** that warrant attention:\n\n• **Ken Wong** (Lenovo) — Dropped from 71 → 52 over 90 days\n• **Mira Murati** (OpenAI, CTO) — Dropped 73 → 54, integration concerns\n• **Jeff Baxter** (NetApp, SVP Eng) — Dropped 70 → 51, resource constraints\n• **Rajesh Jha** (Microsoft, EVP) — Dropped 74 → 56, timeline concerns\n• **Jack Clark** (Anthropic) — Dropped 72 → 53, bandwidth issues\n\nThe CTO-level cooling at OpenAI is the highest risk — technical objections at that level can stall deals indefinitely.`,
      actionChips: [
        { label: 'View OpenAI', action: '/orgchart/openai' },
        { label: 'Generate risk report', action: 'risk_report' },
      ],
    };
  }

  if (lower.includes('nvidia') || lower.includes('changed') || lower.includes('update')) {
    return {
      role: 'miki',
      content: `**3 updates detected at NVIDIA this week:**\n\n1. **New contact**: David Hung joined as VP AI Infrastructure, reporting to Jay Puri (likely confidence)\n2. **Promotion**: Tony Paikeday promoted to SVP AI Systems Group — expanded budget authority\n3. **Sentiment drop**: Aarti Shah (VP Finance) dropped to 38/100 — procurement risk signal\n\nThe finance risk is most time-sensitive. Aarti's team controls vendor approvals for Q2.`,
      actionChips: [
        { label: 'Review NVIDIA updates', action: '/orgchart/nvidia' },
        { label: 'Accept all changes', action: 'accept_nvidia' },
      ],
    };
  }

  if (lower.includes('anthropic') || lower.includes('reach out') || lower.includes('lenovo')) {
    const accountId = lower.includes('lenovo') ? 'lenovo' : 'anthropic';
    const account = accountsMap[accountId];
    return {
      role: 'miki',
      content: lower.includes('lenovo')
        ? `For **Lenovo**, I recommend starting with:\n\n• **Luca Rossi** (President ISG, Score: 84 ↑) — Your strongest champion, 18 touches\n• **Arthur Hu** (SVP & CIO, Score: 82) — Technical champion, actively engaged\n• **Jennifer Xue** (VP AI & Research, Score: 78 ↑) — Improving, research alignment\n\nAvoid leading with **Christian Teismann** (President Commercial Solutions) — score 26 and actively blocking.`
        : `For **Anthropic**, I recommend starting with:\n\n• **Clara Ott** (Head of Enterprise Sales, Score: 84 ↑) — Your strongest champion, 18 touches\n• **Sam McCandlish** (VP Engineering, Score: 83) — Technical champion, actively engaged\n• **Daniela Amodei** (President, Score: 89 ↑) — Locked relationship, locked-in advocate\n\nAvoid leading with **Liana Bhatt** (Director of Operations) — she's flagged as a blocker with score 29 and declining fast.`,
      actionChips: [
        { label: `View ${account?.name} chart`, action: `/orgchart/${accountId}` },
      ],
    };
  }

  // DISC profile query
  if (lower.includes('disc') || lower.includes('personality') || lower.includes('behavioral')) {
    const allContacts = Object.values(contactsMap);
    const match = allContacts.find(c => lower.includes(c.name.toLowerCase().split(' ')[1]) || lower.includes(c.name.toLowerCase()));
    if (match) {
      const data = contact360Map[match.id];
      if (data) {
        const { disc } = data;
        const typeName = disc.primary === 'D' ? 'Dominance' : disc.primary === 'I' ? 'Influence' : disc.primary === 'S' ? 'Steadiness' : 'Conscientiousness';
        return {
          role: 'miki',
          content: `I analyzed **${match.name}**'s behavioral patterns across email, calls, and meetings.\n\n**DISC Profile: ${disc.primary} — ${typeName} (High)**\n• D: ${disc.scores.D} | I: ${disc.scores.I} | S: ${disc.scores.S} | C: ${disc.scores.C}\n\n**Communication Style:** ${disc.communicationStyle}\n\n**How to Engage:**\n${disc.engagementTips.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\n**Personality Traits:** ${disc.traits.join(', ')}`,
          actionChips: [
            { label: 'View Full Profile', action: `/contact/${match.id}` },
            { label: `Draft Email to ${match.name.split(' ')[0]}`, action: `draft_${match.id}` },
          ],
        };
      }
    }
  }

  // Conversation starters
  if (lower.includes('conversation starter') || lower.includes('talk to') || lower.includes('how to approach')) {
    const allContacts = Object.values(contactsMap);
    const match = allContacts.find(c => lower.includes(c.name.toLowerCase().split(' ')[1]) || lower.includes(c.name.toLowerCase()));
    if (match) {
      const data = contact360Map[match.id];
      if (data) {
        const starters = data.recommendations.conversationStarters;
        return {
          role: 'miki',
          content: `Here are 3 contextual conversation starters for **${match.name}** based on their DISC profile (${data.disc.primary}) and recent interactions:\n\n${starters.map((s, i) => `**${i + 1}.** "${s}"`).join('\n\n')}\n\n*Tailored to their communication style: ${data.disc.communicationStyle.slice(0, 60).toLowerCase()}...*`,
          actionChips: [
            { label: 'View Full Profile', action: `/contact/${match.id}` },
            { label: 'See DISC profile', action: `disc_${match.id}` },
          ],
        };
      }
    }
  }

  // Risk summary
  if (lower.includes('risk') && Object.keys(ACCOUNT_KEYWORDS).some(a => lower.includes(a))) {
    const accountMatch = Object.keys(ACCOUNT_KEYWORDS).find(a => lower.includes(a)) ?? 'openai';
    const accountContacts = Object.values(contactsMap).filter(c => c.accountId === accountMatch);
    const blockers = accountContacts.filter(c => c.roles.includes('blocker'));
    const cooling = accountContacts.filter(c => c.emotion === 'cooling' || c.emotion === 'negative');
    const allRiskSignals = cooling.flatMap(c => (contact360Map[c.id]?.riskSignals ?? []).filter(s => s.severity === 'high'));
    const name = accountsMap[accountMatch]?.name ?? accountMatch;
    return {
      role: 'miki',
      content: `**Risk Summary for ${name}:**\n\n🚨 **Blockers (${blockers.length}):**\n${blockers.map(c => `• **${c.name}** (${c.title}) — Score: ${c.emotionHistory[c.emotionHistory.length - 1]?.score ?? 0}, declining`).join('\n')}\n\n⚠️ **Cooling Contacts (${cooling.filter(c => !blockers.includes(c)).length}):**\n${cooling.filter(c => !blockers.includes(c)).map(c => `• **${c.name}** (${c.title})`).join('\n')}\n\n${allRiskSignals.length > 0 ? `**High-Severity Signals:**\n${allRiskSignals.slice(0, 3).map(s => `• ${s.signal}`).join('\n')}` : ''}`,
      actionChips: [
        { label: `View ${name} chart`, action: `/orgchart/${accountMatch}` },
      ],
    };
  }

  // Interaction history
  if (lower.includes('interaction history') || lower.includes('recent interaction') || lower.includes('last touch')) {
    const allContacts = Object.values(contactsMap);
    const match = allContacts.find(c => lower.includes(c.name.toLowerCase().split(' ')[1]) || lower.includes(c.name.toLowerCase()));
    if (match) {
      const data = contact360Map[match.id];
      if (data) {
        const recent = [...data.interactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
        return {
          role: 'miki',
          content: `**Last ${recent.length} interactions with ${match.name}:**\n\n${recent.map(item => `**${item.date}** — ${item.type.toUpperCase()}: ${item.subject}\n_${item.summary}_\nSentiment: ${item.sentiment} (${item.sentimentScore}/100)`).join('\n\n')}`,
          actionChips: [
            { label: 'View Full Profile', action: `/contact/${match.id}` },
          ],
        };
      }
    }
  }

  // Compare champions
  if (lower.includes('compare') && lower.includes('champion')) {
    const accounts = Object.keys(ACCOUNT_KEYWORDS).filter(a => lower.includes(a));
    if (accounts.length >= 2) {
      const [a1, a2] = accounts;
      const getChampions = (accountId: string) =>
        Object.values(contactsMap).filter(c => c.accountId === accountId && c.roles.includes('champion'));
      const champs1 = getChampions(a1);
      const champs2 = getChampions(a2);
      const formatChamps = (champs: typeof champs1) =>
        champs.map(c => {
          const disc = contact360Map[c.id]?.disc;
          const score = c.emotionHistory[c.emotionHistory.length - 1]?.score ?? 0;
          return `• **${c.name}** (${c.title})\n  Score: ${score}/100 | DISC: ${disc?.primary ?? '?'} | Touches: ${c.touches}`;
        }).join('\n');
      const n1 = accountsMap[a1]?.name ?? a1;
      const n2 = accountsMap[a2]?.name ?? a2;
      return {
        role: 'miki',
        content: `**Champion Comparison: ${n1} vs ${n2}**\n\n**${n1} Champions (${champs1.length}):**\n${formatChamps(champs1)}\n\n**${n2} Champions (${champs2.length}):**\n${formatChamps(champs2)}`,
        actionChips: [
          { label: `${n1} chart`, action: `/orgchart/${a1}` },
          { label: `${n2} chart`, action: `/orgchart/${a2}` },
        ],
      };
    }
  }

  if (lower.includes('tell me about') || lower.includes('who is')) {
    const nameMatch = lower.match(/about\s+([a-z]+\s+[a-z]+)/);
    const name = nameMatch ? nameMatch[1] : null;
    if (name) {
      const titleCaseName = name.replace(/\b\w/g, c => c.toUpperCase());
      return {
        role: 'miki',
        content: `Here's what I know about **${titleCaseName}**:\n\nBased on the latest signals across email, meetings, and LinkedIn, this contact is currently showing a **cooling sentiment trend**. The last interaction was a call where concerns about scope and timeline were raised.\n\n**Recommended actions:**\n• Schedule an executive-level check-in within 5 days\n• Address the concerns raised in the last call directly\n• Loop in a champion from the same account to co-advocate`,
        actionChips: [
          { label: 'View their account', action: '/' },
          { label: 'Draft follow-up', action: 'draft' },
        ],
      };
    }
  }

  // Buying committee query
  if (lower.includes('buying committee') || lower.includes('committee') || lower.includes('who should be in')) {
    const accountMatch = Object.keys(ACCOUNT_KEYWORDS).find(a => lower.includes(a));
    const accountId = accountMatch ?? 'nvidia';
    const account = accountsMap[accountId];
    const accountContacts = Object.values(contactsMap).filter(c => c.accountId === accountId);
    const champions = accountContacts.filter(c => c.roles.includes('champion'));
    const econBuyers = accountContacts.filter(c => c.roles.includes('economic_buyer'));
    return {
      role: 'miki',
      content: `**Buying Committee Analysis for ${account?.name ?? accountId}:**\n\n✅ **Confirmed Members (${champions.length + econBuyers.length}):**\n${[...champions, ...econBuyers].map(c => `• **${c.name}** (${c.title}) — ${c.roles.join(', ').replace(/_/g, ' ')}`).join('\n')}\n\n⚠️ **Coverage Gaps:**\n• Technical Buyer — not yet identified\n• Coach — not assigned\n\n**AI Recommendations (2 candidates):**\nI found contacts in the account with strong signals for missing roles. Review them in the Buying Committee panel.`,
      actionChips: [
        { label: `View ${account?.name ?? accountId} committee`, action: `/orgchart/${accountId}` },
        { label: 'See recommendations', action: `/orgchart/${accountId}` },
      ],
    };
  }

  // Generic fallback
  return {
    role: 'miki',
    content: `I've analyzed your question about **"${userMsg}"**.\n\nBased on the current data across your 6 tracked accounts, here's what I found:\n\nYou have **64 total contacts** with **12 champions**, **5 economic buyers**, **5 blockers**, and **14 influencers**. The overall portfolio sentiment is **positive** (avg score: 73.2), but 5 contacts show cooling trends that need attention.\n\nWould you like me to focus on a specific account or contact type?`,
    actionChips: [
      { label: 'Show all blockers', action: 'blockers' },
      { label: 'Show cooling contacts', action: 'cooling' },
      { label: 'Top champions', action: 'champions' },
    ],
  };
}

const WELCOME_MSG: MikiMessage = {
  id: 'welcome',
  role: 'miki',
  content: `Hi! I'm **MIKI**, your AI org chart intelligence assistant.\n\nI can help you:\n• Identify key stakeholders and influencers\n• Detect sentiment shifts and deal risks\n• Build and update org charts from your data\n• Surface relationship insights across accounts\n\nWhat would you like to know?`,
  timestamp: new Date().toISOString(),
  actionChips: [
    { label: 'Show all blockers', action: 'blockers' },
    { label: 'Champion summary', action: 'champions' },
    { label: 'Cooling contacts', action: 'cooling' },
    { label: 'Buying committee — NVIDIA', action: 'buying_committee_nvidia' },
  ],
};

export function MikiChat({ initialPrompt, seededMessages }: { initialPrompt?: string; seededMessages?: MikiMessage[] }) {
  const [messages, setMessages] = useState<MikiMessage[]>(() => {
    if (seededMessages && seededMessages.length > 0) {
      return [WELCOME_MSG, ...seededMessages];
    }
    return [WELCOME_MSG];
  });
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [panelAccountId, setPanelAccountId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const didAutoSend = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: MikiMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const buildAccountId = detectBuildAccount(text);

    if (buildAccountId) {
      // Build flow: animate through all 6 steps then show chart
      const account = accountsMap[buildAccountId];
      const contacts = contactsByAccount[buildAccountId] ?? [];
      const msgId = `miki-build-${Date.now()}`;

      // Initial message with all steps pending
      const initialSteps: BuildProgress[] = BUILD_STEPS.map((s, i) => ({
        ...s,
        status: i === 0 ? 'running' : 'pending',
      }));

      const buildMsg: MikiMessage = {
        id: msgId,
        role: 'miki',
        content: `Building org chart for **${account?.name ?? buildAccountId}** now. Scanning your email threads, meetings, LinkedIn, and CRM data to construct and verify the hierarchy...`,
        timestamp: new Date().toISOString(),
        agentActivity: initialSteps,
      };

      setMessages(prev => [...prev, buildMsg]);
      setIsLoading(false);

      // Animate steps — each step takes 900-1300ms
      const durations = [950, 1100, 1050, 1200, 1300, 1000];
      for (let stepIdx = 0; stepIdx < BUILD_STEPS.length; stepIdx++) {
        await sleep(durations[stepIdx]);
        setMessages(prev => prev.map(m => {
          if (m.id !== msgId || !m.agentActivity) return m;
          const updatedSteps: BuildProgress[] = m.agentActivity.map((s, idx) => ({
            ...s,
            status: idx < stepIdx + 1 ? 'done' : idx === stepIdx + 1 ? 'running' : 'pending',
          }));
          return { ...m, agentActivity: updatedSteps };
        }));
      }

      // All steps done — update message with final content + chart
      await sleep(600);
      setMessages(prev => prev.map(m => {
        if (m.id !== msgId) return m;
        return {
          ...m,
          content: `Org chart built for **${account?.name ?? buildAccountId}**. Found **${contacts.length} contacts** across ${new Set(contacts.map(c => c.department)).size} departments.\n\n${contacts.filter(c => c.roles.includes('champion')).length} champions identified · ${contacts.filter(c => c.roles.includes('blocker')).length} blockers flagged · Avg sentiment: ${Math.round(contacts.reduce((s, c) => s + (c.emotionHistory[c.emotionHistory.length - 1]?.score ?? 50), 0) / contacts.length)}/100`,
          orgChartAccountId: buildAccountId,
          actionChips: [
            { label: 'Open in panel', action: `open_panel_${buildAccountId}` },
            { label: 'View full chart', action: `/orgchart/${buildAccountId}` },
          ],
        };
      }));

    } else {
      // Normal response flow
      await sleep(900 + Math.random() * 600);
      const response = generateMikiResponse(text);
      const mikiMsg: MikiMessage = {
        id: `miki-${Date.now()}`,
        ...response,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, mikiMsg]);
      setIsLoading(false);
    }
  }, [isLoading]);

  // Auto-send initial prompt
  useEffect(() => {
    if (initialPrompt && !didAutoSend.current) {
      didAutoSend.current = true;
      setTimeout(() => sendMessage(initialPrompt), 400);
    }
  }, [initialPrompt, sendMessage]);

  const handleChipClick = useCallback((action: string, label: string) => {
    if (action.startsWith('open_panel_')) {
      setPanelAccountId(action.replace('open_panel_', ''));
      return;
    }
    if (action.startsWith('buying_committee_')) {
      const accountId = action.replace('buying_committee_', '');
      sendMessage(`Who should be in the buying committee for ${accountsMap[accountId]?.name ?? accountId}?`);
      return;
    }
    if (action.startsWith('/')) {
      window.location.href = action;
      return;
    }
    if (action.startsWith('mailto:')) {
      window.location.href = action;
      return;
    }
    sendMessage(label);
  }, [sendMessage]);

  const handleOpenPanel = useCallback((accountId: string) => {
    setPanelAccountId(accountId);
  }, []);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Chat area */}
      <div className={cn('flex flex-col transition-all duration-200', panelAccountId ? 'flex-1 min-w-0' : 'w-full')}>
        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {messages.map(msg => (
            <MessageBubble
              key={msg.id}
              message={msg}
              onChipClick={handleChipClick}
              onOpenPanel={handleOpenPanel}
            />
          ))}
          {isLoading && (
            <div className="flex items-center gap-2.5 mb-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--color-primary)' }}
              >
                <Bot className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border" style={{ borderColor: 'var(--color-border)' }}>
                <Loader2 className="w-3 h-3 text-gray-400 animate-spin" />
                <span className="text-xs text-gray-400">MIKI is thinking...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggested prompts */}
        <div
          className="px-4 py-2 border-t flex gap-2 overflow-x-auto flex-shrink-0"
          style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}
        >
          {SUGGESTED_PROMPTS.map(p => (
            <button
              key={p}
              onClick={() => sendMessage(p)}
              className="text-xs whitespace-nowrap px-2.5 py-1 rounded-full border hover:border-[#1F3864] hover:text-[#1F3864] transition-colors flex-shrink-0"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)', background: 'var(--color-bg)' }}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t flex-shrink-0" style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
              placeholder="Ask MIKI about your contacts..."
              className="flex-1 px-3 py-2 text-sm rounded-lg border outline-none focus:ring-2 focus:ring-[#1F3864]/20 transition-colors"
              style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg)' }}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isLoading}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-white transition-colors flex-shrink-0 disabled:opacity-50"
              style={{ background: 'var(--color-primary)' }}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Artifact panel — org chart side-by-side */}
      {panelAccountId && (
        <OrgChartArtifactPanel
          accountId={panelAccountId}
          onClose={() => setPanelAccountId(null)}
        />
      )}
    </div>
  );
}
