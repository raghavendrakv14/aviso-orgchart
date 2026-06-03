'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, ArrowLeft, TrendingUp, TrendingDown, Minus, Lock, MessageSquare, ChevronRight } from 'lucide-react';
import { Contact, ContactRole, EmotionLevel } from '@/types';
import { DISCProfile, DISCType } from '@/types/contact360';
import { getEmotionColor, getEmotionLabel, getInitials } from '@/lib/utils';
import { EngagementGradeBadge } from '@/components/ui/EngagementGradeBadge';
import { engagementGradeByContactId } from '@/data/engagementGrades';

interface ProfileHeaderProps {
  contact: Contact;
  disc: DISCProfile;
  accountName: string;
  accountId: string;
}

const ROLE_STYLES: Record<ContactRole, { bg: string; color: string; label: string }> = {
  champion:        { bg: '#DCFCE7', color: '#16A34A', label: 'Champion' },
  economic_buyer:  { bg: '#DBEAFE', color: '#1D4ED8', label: 'Econ. Buyer' },
  blocker:         { bg: '#FEE2E2', color: '#DC2626', label: 'Blocker' },
  influencer:      { bg: '#FEF3C7', color: '#D97706', label: 'Influencer' },
  coach:           { bg: '#F3F4F6', color: '#6B7280', label: 'Coach' },
  user:            { bg: '#F3F4F6', color: '#6B7280', label: 'User' },
  technical_buyer: { bg: '#F3E8FF', color: '#7C3AED', label: 'Tech. Buyer' },
};

const DISC_TYPE_COLOR: Record<DISCType, string> = {
  D: '#DC2626',
  I: '#D97706',
  S: '#16A34A',
  C: '#2563EB',
};

const DISC_TYPE_BG: Record<DISCType, string> = {
  D: '#FEE2E2',
  I: '#FEF3C7',
  S: '#DCFCE7',
  C: '#DBEAFE',
};

const EMOTION_BG: Record<EmotionLevel, string> = {
  positive: '#DCFCE7',
  neutral:  '#FEF3C7',
  cooling:  '#FFEDD5',
  negative: '#FEE2E2',
};

function TrendIcon({ trend }: { trend: Contact['emotionTrend'] }) {
  if (trend === 'improving') return <TrendingUp className="w-3.5 h-3.5 text-green-600" />;
  if (trend === 'declining') return <TrendingDown className="w-3.5 h-3.5 text-red-500" />;
  return <Minus className="w-3.5 h-3.5 text-gray-400" />;
}

export function ProfileHeader({ contact, disc, accountName, accountId }: ProfileHeaderProps) {
  const router = useRouter();
  const emotionColor = getEmotionColor(contact.emotion);
  const emotionBg = EMOTION_BG[contact.emotion];
  const discColor = DISC_TYPE_COLOR[disc.primary];
  const discBg = DISC_TYPE_BG[disc.primary];

  function handleAskMiki() {
    router.push(`/miki?contact=${contact.id}&account=${contact.accountId}`);
  }

  function handleOrgChart() {
    router.push(`/orgchart/${contact.accountId}`);
  }

  return (
    <header
      className="sticky top-0 z-10 bg-white border-b px-6 py-4"
      style={{ borderColor: 'var(--color-border)' }}
    >
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-xs text-gray-400 mb-3" aria-label="Breadcrumb">
        <Link
          href="/accounts"
          className="hover:text-gray-700 transition-colors font-medium"
        >
          Accounts
        </Link>
        <ChevronRight className="w-3 h-3 flex-shrink-0" />
        <Link
          href={`/accounts/${accountId}`}
          className="hover:text-gray-700 transition-colors font-medium truncate max-w-[160px]"
        >
          {accountName}
        </Link>
        <ChevronRight className="w-3 h-3 flex-shrink-0" />
        <span className="text-gray-600 font-medium truncate max-w-[200px]">{contact.name}</span>
      </nav>

      {/* Main row */}
      <div className="flex items-start justify-between gap-4">
        {/* Left: avatar + identity */}
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white text-base font-bold flex-shrink-0"
            style={{ background: contact.avatarColor }}
          >
            {getInitials(contact.name)}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h1 className="text-base font-bold text-gray-900 leading-tight">{contact.name}</h1>
              {contact.isLocked && (
                <span className="flex items-center gap-0.5 text-[10px] font-semibold text-[#E8590C]">
                  <Lock className="w-3 h-3" /> Locked
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 truncate">{contact.title}</p>
            <p className="text-xs text-gray-400 truncate">{contact.department}</p>
          </div>
        </div>

        {/* Center: roles + status badges */}
        <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0 pt-1">
          {contact.roles.map((role) => {
            const s = ROLE_STYLES[role];
            return (
              <span
                key={role}
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{ background: s.bg, color: s.color }}
              >
                {s.label}
              </span>
            );
          })}
          {contact.isActive ? (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-green-50 text-green-700">
              Active
            </span>
          ) : (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
              Inactive
            </span>
          )}
        </div>

        {/* Right: action buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border hover:bg-gray-50 transition-colors"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
          >
            <Mail className="w-3.5 h-3.5" />
            Email
          </a>
          <button
            onClick={handleAskMiki}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md text-white transition-colors hover:opacity-90"
            style={{ background: 'var(--color-primary)' }}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Ask MIKI
          </button>
          <button
            onClick={handleOrgChart}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border hover:bg-gray-50 transition-colors"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Org Chart
          </button>
        </div>
      </div>

      {/* DISC badge + emotion indicator + engagement grade row */}
      <div className="flex items-center gap-3 mt-3 flex-wrap">
        {/* DISC type pill */}
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={{ color: discColor, background: discBg }}
        >
          {disc.primary} — {disc.description}
        </span>

        {/* Emotion indicator */}
        <div
          className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full"
          style={{ background: emotionBg, color: emotionColor }}
        >
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ background: emotionColor }}
          />
          {getEmotionLabel(contact.emotion)}
          <TrendIcon trend={contact.emotionTrend} />
        </div>

        {/* Engagement grade */}
        {(contact.engagementGrade ?? engagementGradeByContactId[contact.id]) && (
          <div className="flex items-center gap-1 text-xs">
            <EngagementGradeBadge
              grade={contact.engagementGrade ?? engagementGradeByContactId[contact.id]}
              size="md"
            />
            <span className="text-gray-400 text-[10px]">for this account</span>
          </div>
        )}
      </div>
    </header>
  );
}
