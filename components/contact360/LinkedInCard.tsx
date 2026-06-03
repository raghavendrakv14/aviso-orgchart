'use client';

import { ThumbsUp, MessageSquare, Briefcase, Award, Users } from 'lucide-react';
import { LinkedInProfile } from '@/types/contact360';
import { formatDate } from '@/lib/utils';

interface LinkedInCardProps {
  linkedin: LinkedInProfile;
  contactName?: string;
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="#fff" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function ExperienceTimeline({ experience }: { experience: LinkedInProfile['experience'] }) {
  return (
    <section className="mb-4">
      <h4
        className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <Briefcase size={12} /> Experience
      </h4>
      <ol className="relative ml-2 border-l" style={{ borderColor: 'var(--color-border)' }}>
        {experience.map((exp, i) => (
          <li key={i} className="relative pb-3 pl-4 last:pb-0">
            <span
              className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-primary)' }}
            />
            <p className="text-sm font-medium leading-tight">{exp.title}</p>
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {exp.company} · {exp.duration}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function PostCard({ post }: { post: LinkedInProfile['recentPosts'][number] }) {
  return (
    <div
      className="rounded-lg p-3"
      style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}
    >
      <p
        className="mb-2 line-clamp-2 text-xs leading-relaxed"
        style={{ color: 'var(--color-text-muted)' }}
      >
        {post.text}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
            <ThumbsUp size={11} /> {post.likes.toLocaleString()}
          </span>
          <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
            <MessageSquare size={11} /> {post.comments.toLocaleString()}
          </span>
        </div>
        <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
          {formatDate(post.date)}
        </span>
      </div>
    </div>
  );
}

export function LinkedInCard({ linkedin, contactName }: LinkedInCardProps) {
  const topSkills = linkedin.skills.slice(0, 5);
  const topPosts = linkedin.recentPosts.slice(0, 3);

  return (
    <div
      className="rounded-xl p-4"
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
    >
      {/* Header */}
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
            style={{ background: '#0A66C2' }}
          >
            <LinkedInIcon />
          </span>
          <div>
            <h3 className="text-sm font-semibold">LinkedIn Intelligence</h3>
            {contactName && (
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                {contactName}
              </p>
            )}
          </div>
        </div>
        <span
          className="shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium"
          style={{ background: '#EFF6FF', color: '#1D4ED8' }}
        >
          {linkedin.connections.toLocaleString()} connections
        </span>
      </div>

      {/* Headline */}
      <p className="mb-4 text-sm italic leading-snug" style={{ color: 'var(--color-text-muted)' }}>
        {linkedin.headline}
      </p>

      <ExperienceTimeline experience={linkedin.experience} />

      {/* Recent Activity */}
      <section className="mb-4">
        <h4
          className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <MessageSquare size={12} /> Recent Activity
        </h4>
        <div className="flex flex-col gap-2">
          {topPosts.map((post, i) => (
            <PostCard key={i} post={post} />
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-4">
        <h4
          className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <Award size={12} /> Skills &amp; Endorsements
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {topSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full px-2.5 py-0.5 text-xs font-medium"
              style={{
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Mutual Connections */}
      {linkedin.mutualConnections > 0 && (
        <div className="mb-4">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
            style={{ background: '#F0FDF4', color: '#15803D', border: '1px solid #BBF7D0' }}
          >
            <Users size={12} />
            {linkedin.mutualConnections} mutual connection{linkedin.mutualConnections !== 1 ? 's' : ''}
          </span>
        </div>
      )}

      {/* Footer */}
      <p
        className="border-t pt-3 text-xs"
        style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
      >
        Data sourced from LinkedIn public profile + Sales Navigator signals
      </p>
    </div>
  );
}
