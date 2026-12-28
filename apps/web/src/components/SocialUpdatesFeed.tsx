'use client';

import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface PublicSocialPost {
  id: string;
  message: string;
  mediaUrl: string | null;
  permalinkUrl: string | null;
  publishedAt: string;
}

export function SocialUpdatesFeed() {
  const [posts, setPosts] = useState<PublicSocialPost[]>([]);

  useEffect(() => {
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/public/social-posts`)
      .then((r) => (r.ok ? r.json() : []))
      .then((rows) => {
        if (Array.isArray(rows)) setPosts(rows.slice(0, 6));
      })
      .catch(() => {});
  }, []);

  if (posts.length === 0) return null;

  return (
    <section className="py-14 max-w-7xl mx-auto px-6 w-full">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">Latest updates</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Synced directly from Hari Holiday Home&apos;s Facebook Page
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article key={post.id} className="rounded-xl bg-white border border-[var(--border-default)] overflow-hidden flex flex-col justify-between">
            <div>
              {post.mediaUrl && (
                <div className="aspect-video w-full overflow-hidden bg-[var(--bg-subtle)]">
                  <img src={post.mediaUrl} alt="Travel update" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-5">
                <p className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
                  {new Date(post.publishedAt).toLocaleDateString()}
                </p>
                <p className="mt-2 text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
                  {post.message}
                </p>
              </div>
            </div>
            {post.permalinkUrl && (
              <div className="px-5 py-3 border-t border-[var(--border-default)]">
                <a
                  href={post.permalinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--brand-primary)] hover:underline"
                >
                  View on Facebook <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
