'use client';

import { useEffect, useState } from 'react';
import { AdminShell } from '@/components/AdminShell';
import { RefreshCw } from 'lucide-react';

interface SocialPostRow {
  id: string;
  platform: string;
  externalPostId: string;
  message: string;
  mediaUrl: string | null;
  permalinkUrl: string | null;
  publishedAt: string;
  isPublishedOnSite: boolean;
}

interface SocialConfig {
  configured: boolean;
  graphVersion: string;
  pageIdMasked: string | null;
}

export default function AdminSocialSyncPage() {
  const [config, setConfig] = useState<SocialConfig | null>(null);
  const [posts, setPosts] = useState<SocialPostRow[]>([]);
  const [message, setMessage] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [permalinkUrl, setPermalinkUrl] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [syncing, setSyncing] = useState(false);

  function loadPosts() {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/admin/social/posts`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) {
          setConfig(d.config);
          setPosts(d.posts || []);
        }
      })
      .catch(() => {});
  }

  useEffect(() => {
    loadPosts();
  }, []);

  async function syncNow() {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    setSyncing(true);
    setStatusMsg('');
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiBase}/admin/social/facebook/sync`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const j = await res.json();
      if (!res.ok) {
        setStatusMsg(j.message || 'Facebook sync failed.');
      } else {
        setStatusMsg(`Synced ${j.syncedCount} Facebook post(s).`);
        loadPosts();
      }
    } finally {
      setSyncing(false);
    }
  }

  async function addManual(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/admin/social/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ message, mediaUrl: mediaUrl || undefined, permalinkUrl: permalinkUrl || undefined }),
    });
    if (res.ok) {
      setStatusMsg('Post added and published on the website.');
      setMessage('');
      setMediaUrl('');
      setPermalinkUrl('');
      loadPosts();
    }
  }

  async function toggleVisibility(id: string, isPublishedOnSite: boolean) {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/admin/social/posts/${id}/visibility`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ isPublishedOnSite }),
    });
    if (res.ok) loadPosts();
  }

  return (
    <AdminShell title="Facebook page sync">
      {statusMsg && (
        <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900">
          {statusMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="rounded-xl bg-white border border-[var(--border-default)] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-base">Meta Graph API status</h2>
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              {config?.configured ? `Connected (${config.pageIdMasked})` : 'Not configured'}
            </span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Set <code className="font-mono bg-[var(--bg-canvas)] px-1.5 py-0.5 rounded">FACEBOOK_PAGE_ID</code> and{' '}
            <code className="font-mono bg-[var(--bg-canvas)] px-1.5 py-0.5 rounded">FACEBOOK_PAGE_ACCESS_TOKEN</code> in{' '}
            <code className="font-mono bg-[var(--bg-canvas)] px-1.5 py-0.5 rounded">apps/api/.env</code> to sync posts directly from your Facebook Page.
          </p>
          <button
            type="button"
            disabled={syncing}
            onClick={syncNow}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-medium hover:bg-[var(--brand-primary-hover)] disabled:opacity-60"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {syncing ? 'Syncing...' : 'Sync from Facebook now'}
          </button>
        </div>

        <form onSubmit={addManual} className="rounded-xl bg-white border border-[var(--border-default)] p-5 space-y-3">
          <h2 className="font-semibold text-base">Manually add / import a post</h2>
          <textarea
            required
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Post caption / holiday update..."
            className="w-full rounded-lg border border-[var(--border-default)] p-3 text-sm"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              value={permalinkUrl}
              onChange={(e) => setPermalinkUrl(e.target.value)}
              placeholder="Facebook post URL (optional)"
              className="h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm"
            />
            <input
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              placeholder="Image URL (optional)"
              className="h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm"
            />
          </div>
          <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-medium">
            Publish post to website
          </button>
        </form>
      </div>

      <div className="rounded-xl bg-white border border-[var(--border-default)] overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
            <tr>
              <th className="p-4 font-medium">Post</th>
              <th className="p-4 font-medium">Published</th>
              <th className="p-4 font-medium">Website visibility</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-default)]">
            {posts.length ? (
              posts.map((p) => (
                <tr key={p.id}>
                  <td className="p-4">
                    <p className="text-sm line-clamp-2">{p.message}</p>
                    <p className="text-xs font-mono text-[var(--text-muted)] mt-1">{p.externalPostId}</p>
                  </td>
                  <td className="p-4 text-xs tabular-nums">{new Date(p.publishedAt).toLocaleDateString()}</td>
                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => toggleVisibility(p.id, !p.isPublishedOnSite)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                        p.isPublishedOnSite
                          ? 'border-[var(--brand-primary)] text-[var(--brand-primary)]'
                          : 'border-[var(--border-default)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {p.isPublishedOnSite ? 'Visible on site' : 'Hidden'}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="p-6 text-center text-[var(--text-secondary)]">
                  No Facebook posts synced yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
