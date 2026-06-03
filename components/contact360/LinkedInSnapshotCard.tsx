'use client';

import { ExternalLink, ThumbsUp } from 'lucide-react';
import { LinkedInProfile } from '@/types/contact360';
import { formatDate } from '@/lib/utils';

interface LinkedInSnapshotCardProps {
  linkedin: LinkedInProfile;
}

export function LinkedInSnapshotCard({ linkedin }: LinkedInSnapshotCardProps) {
  const latestPost = linkedin.recentPosts[0];

  return (
    <div className="rounded-md bg-gray-50 p-2.5">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0" style={{ background: '#0A66C2' }}>
          <svg viewBox="0 0 24 24" width={10} height={10} fill="#fff">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </span>
        <p className="text-[10px] font-semibold text-gray-700 flex-1 truncate">{linkedin.headline}</p>
        <span className="text-[9px] text-blue-600 font-medium flex-shrink-0">{linkedin.connections.toLocaleString()} conn.</span>
      </div>
      {latestPost && (
        <div>
          <p className="text-[10px] text-gray-600 leading-relaxed line-clamp-2">{latestPost.text}</p>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="flex items-center gap-0.5 text-[9px] text-gray-400">
              <ThumbsUp className="w-2.5 h-2.5" /> {latestPost.likes}
            </span>
            <span className="text-[9px] text-gray-400">{formatDate(latestPost.date)}</span>
            <button className="ml-auto flex items-center gap-0.5 text-[9px] text-blue-500 hover:underline">
              <ExternalLink className="w-2.5 h-2.5" /> View on LinkedIn
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
