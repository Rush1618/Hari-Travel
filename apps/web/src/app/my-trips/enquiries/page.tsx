'use client';

import { useEffect, useState } from 'react';
import { CustomerShell } from '@/components/CustomerShell';

interface EnquiryItem {
  id: string;
  referenceNo: string;
  destinationText: string;
  adults: number;
  children: number;
  accommodationType: string;
  status: string;
  createdAt: string;
}

export default function MyEnquiriesPage() {
  const [items, setItems] = useState<EnquiryItem[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/customer/enquiries`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then(setItems)
      .catch(() => {});
  }, []);

  return (
    <CustomerShell title="My enquiries">
      <div className="rounded-xl bg-white border border-[var(--border-default)] overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
            <tr>
              <th className="p-4 font-medium">Reference</th>
              <th className="p-4 font-medium">Destination</th>
              <th className="p-4 font-medium">Travellers</th>
              <th className="p-4 font-medium">Stay type</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-default)]">
            {items.length ? (
              items.map((item) => (
                <tr key={item.id}>
                  <td className="p-4 font-mono text-xs">{item.referenceNo}</td>
                  <td className="p-4 font-medium">{item.destinationText}</td>
                  <td className="p-4 tabular-nums">{item.adults}A, {item.children}C</td>
                  <td className="p-4">{item.accommodationType}</td>
                  <td className="p-4 font-mono text-xs">{item.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-6 text-center text-[var(--text-secondary)]">
                  No enquiries found for your account.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </CustomerShell>
  );
}
