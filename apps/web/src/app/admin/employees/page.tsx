'use client';

import { useEffect, useState } from 'react';
import { AdminShell } from '@/components/AdminShell';

interface EmployeeRow {
  id: string;
  employeeCode: string;
  fullName: string;
  department: string | null;
  isActive: boolean;
  user: { email: string; userRoles: Array<{ role: { code: string; name: string } }> };
}

export default function AdminEmployeesPage() {
  const [employees, setEmployees] = useState<EmployeeRow[]>([]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [employeeCode, setEmployeeCode] = useState('');
  const [department, setDepartment] = useState('Sales');
  const [roleCode, setRoleCode] = useState('TRAVEL_CONSULTANT');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  function loadEmployees() {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/admin/employees`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then(setEmployees)
      .catch(() => {});
  }

  useEffect(() => {
    loadEmployees();
  }, []);

  async function createEmployee(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/admin/employees`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ fullName, email, employeeCode, department, roleCode, password }),
    });
    const j = await res.json();
    if (!res.ok) {
      setMsg(j.message || 'Failed to create employee.');
      return;
    }
    setMsg('Employee created.');
    setFullName('');
    setEmail('');
    setEmployeeCode('');
    setPassword('');
    loadEmployees();
  }

  return (
    <AdminShell title="Employees & roles">
      {msg && <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-900">{msg}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl bg-white border border-[var(--border-default)] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
              <tr>
                <th className="p-4 font-medium">Code</th>
                <th className="p-4 font-medium">Name & Email</th>
                <th className="p-4 font-medium">Department</th>
                <th className="p-4 font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-default)]">
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td className="p-4 font-mono text-xs">{emp.employeeCode}</td>
                  <td className="p-4">
                    <p className="font-medium">{emp.fullName}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{emp.user?.email}</p>
                  </td>
                  <td className="p-4 text-xs">{emp.department || '—'}</td>
                  <td className="p-4 font-mono text-xs">{emp.user?.userRoles.map((r) => r.role.code).join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={createEmployee} className="rounded-xl bg-white border border-[var(--border-default)] p-5 space-y-3">
          <h2 className="font-semibold text-base">Add employee</h2>
          <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Work email" className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
          <input required value={employeeCode} onChange={(e) => setEmployeeCode(e.target.value)} placeholder="Employee code (e.g. EMP-003)" className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
          <input value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Department" className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
          <select value={roleCode} onChange={(e) => setRoleCode(e.target.value)} className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm bg-white">
            <option value="TRAVEL_CONSULTANT">TRAVEL_CONSULTANT</option>
            <option value="BOOKING_OPERATIONS">BOOKING_OPERATIONS</option>
            <option value="FINANCE_EXECUTIVE">FINANCE_EXECUTIVE</option>
            <option value="CUSTOMER_SUPPORT">CUSTOMER_SUPPORT</option>
            <option value="CONTENT_MANAGER">CONTENT_MANAGER</option>
            <option value="BUSINESS_MANAGER">BUSINESS_MANAGER</option>
            <option value="AUDITOR">AUDITOR</option>
            <option value="SUPER_ADMIN">SUPER_ADMIN</option>
          </select>
          <input required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Initial password (min 8 chars)" className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
          <button type="submit" className="w-full h-10 rounded-lg bg-[var(--brand-primary)] text-white text-sm font-medium">
            Create employee
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
