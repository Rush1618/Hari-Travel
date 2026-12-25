'use client';

import { useEffect, useState } from 'react';
import { AdminShell } from '@/components/AdminShell';

interface CatalogData {
  destinations: Array<{ id: string; name: string; scope: string; status: string }>;
  packages: Array<{ id: string; name: string; status: string; destination: { name: string } }>;
  properties: Array<{ id: string; name: string; status: string; destination: { name: string } }>;
  cruises: Array<{ id: string; name: string; status: string }>;
}

export default function AdminCatalogPage() {
  const [catalog, setCatalog] = useState<CatalogData | null>(null);
  const [pkgName, setPkgName] = useState('');
  const [pkgDestId, setPkgDestId] = useState('');
  const [pkgCategory, setPkgCategory] = useState('Family');
  const [pkgDesc, setPkgDesc] = useState('');
  const [villaName, setVillaName] = useState('');
  const [villaDestId, setVillaDestId] = useState('');
  const [villaType, setVillaType] = useState('Luxury Villa');
  const [msg, setMsg] = useState('');

  function loadCatalog() {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/admin/catalog`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: CatalogData | null) => {
        setCatalog(data);
        if (data?.destinations.length) {
          if (!pkgDestId) setPkgDestId(data.destinations[0].id);
          if (!villaDestId) setVillaDestId(data.destinations[0].id);
        }
      })
      .catch(() => {});
  }

  useEffect(() => {
    loadCatalog();
  }, []);

  async function setPkgStatus(id: string, status: string) {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/admin/packages/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    if (res.ok) loadCatalog();
  }

  async function createPackage(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/admin/packages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: pkgName, destinationId: pkgDestId, category: pkgCategory, shortDescription: pkgDesc }),
    });
    if (res.ok) {
      setMsg('Package added in DRAFT state.');
      setPkgName('');
      setPkgDesc('');
      loadCatalog();
    }
  }

  async function createProperty(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/admin/properties`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: villaName, destinationId: villaDestId, propertyType: villaType }),
    });
    if (res.ok) {
      setMsg('Villa / property added in DRAFT state.');
      setVillaName('');
      loadCatalog();
    }
  }

  return (
    <AdminShell title="Catalog & manual CMS">
      {msg && <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-900">{msg}</div>}
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form onSubmit={createPackage} className="rounded-xl bg-white border border-[var(--border-default)] p-5 space-y-3">
            <h2 className="font-semibold text-base">Manually add holiday package</h2>
            <input required value={pkgName} onChange={(e) => setPkgName(e.target.value)} placeholder="Package name" className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <select value={pkgDestId} onChange={(e) => setPkgDestId(e.target.value)} className="h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm bg-white">
                {catalog?.destinations.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
              <input required value={pkgCategory} onChange={(e) => setPkgCategory(e.target.value)} placeholder="Category" className="h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <textarea required rows={2} value={pkgDesc} onChange={(e) => setPkgDesc(e.target.value)} placeholder="Short description" className="w-full rounded-lg border border-[var(--border-default)] p-3 text-sm" />
            <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-medium">
              Add package (Draft)
            </button>
          </form>

          <form onSubmit={createProperty} className="rounded-xl bg-white border border-[var(--border-default)] p-5 space-y-3">
            <h2 className="font-semibold text-base">Manually add villa / farmhouse</h2>
            <input required value={villaName} onChange={(e) => setVillaName(e.target.value)} placeholder="Property name" className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <select value={villaDestId} onChange={(e) => setVillaDestId(e.target.value)} className="h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm bg-white">
                {catalog?.destinations.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
              <input required value={villaType} onChange={(e) => setVillaType(e.target.value)} placeholder="Type (Villa / Farmhouse)" className="h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-medium">
              Add property (Draft)
            </button>
          </form>
        </div>

        <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
          <h2 className="font-semibold text-base mb-3">Travel packages ({catalog?.packages.length ?? 0})</h2>
          <div className="divide-y divide-[var(--border-default)] text-sm">
            {catalog?.packages.map((p) => (
              <div key={p.id} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{p.destination?.name}</p>
                </div>
                <select
                  value={p.status}
                  onChange={(e) => setPkgStatus(p.id, e.target.value)}
                  className="h-9 rounded-lg border border-[var(--border-default)] bg-white px-2 text-xs font-mono"
                >
                  <option value="DRAFT">DRAFT</option>
                  <option value="UNVERIFIED">UNVERIFIED</option>
                  <option value="PUBLISHED">PUBLISHED</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
