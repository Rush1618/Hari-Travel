'use client';

interface FinancialChartProps {
  grossPaise: number;
  collectedPaise: number;
  outstandingPaise: number;
}

export function FinancialRingChart({
  grossPaise,
  collectedPaise,
  outstandingPaise,
}: FinancialChartProps) {
  const total = Math.max(grossPaise, collectedPaise + outstandingPaise, 0);
  const hasData = total > 0;
  const collectedPct = hasData ? Math.min(100, Math.round((collectedPaise / total) * 100)) : 0;
  const outstandingPct = hasData ? Math.min(100 - collectedPct, Math.round((outstandingPaise / total) * 100)) : 0;

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const collectedDash = (collectedPct / 100) * circumference;
  const outstandingDash = (outstandingPct / 100) * circumference;

  return (
    <div className="@container rounded-2xl bg-white border border-[var(--border-default)] p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <h2 className="text-base font-semibold text-[var(--text-primary)]">Payment collection ratio</h2>
        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
          Verified receipts vs outstanding balances from real booking records
        </p>
      </div>

      <div className="mt-5 flex flex-col @sm:flex-row items-center gap-6">
        <div className="relative w-36 h-36 shrink-0">
          <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90" aria-label="Payment collection donut chart">
            <circle cx="70" cy="70" r={radius} fill="none" stroke="#E8E1D3" strokeWidth="14" />
            {hasData && collectedDash > 0 && (
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#0D4A52"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${collectedDash} ${circumference}`}
                className="transition-all duration-700 ease-out"
              />
            )}
            {hasData && outstandingDash > 0 && (
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#B45309"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${outstandingDash} ${circumference}`}
                strokeDashoffset={-collectedDash}
                className="transition-all duration-700 ease-out"
              />
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-semibold tabular-nums text-[var(--text-primary)]">
              {hasData ? `${collectedPct}%` : '—'}
            </span>
            <span className="text-[11px] text-[var(--text-muted)]">Collected</span>
          </div>
        </div>

        <div className="w-full space-y-3 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0D4A52]" />
              Collected (verified)
            </span>
            <span className="font-semibold tabular-nums text-[var(--text-primary)]">
              ₹{(collectedPaise / 100).toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B45309]" />
              Outstanding balance
            </span>
            <span className="font-semibold tabular-nums text-[var(--text-primary)]">
              ₹{(outstandingPaise / 100).toLocaleString('en-IN')}
            </span>
          </div>
          <div className="pt-2 border-t border-[var(--border-default)] flex items-center justify-between gap-3">
            <span className="text-xs text-[var(--text-muted)]">Gross booking value</span>
            <span className="font-semibold tabular-nums text-[var(--text-primary)]">
              ₹{(grossPaise / 100).toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface BarDatum {
  label: string;
  value: number;
  color: string;
}

export function OperationsBarChart({
  title,
  subtitle,
  data,
}: {
  title: string;
  subtitle: string;
  data: BarDatum[];
}) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="rounded-2xl bg-white border border-[var(--border-default)] p-5 sm:p-6">
      <h2 className="text-base font-semibold text-[var(--text-primary)]">{title}</h2>
      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{subtitle}</p>

      <div className="mt-5 space-y-3.5">
        {data.map((item) => {
          const pct = Math.max(item.value > 0 ? 6 : 0, Math.round((item.value / maxVal) * 100));
          return (
            <div key={item.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--text-secondary)]">{item.label}</span>
                <span className="font-semibold tabular-nums text-[var(--text-primary)]">{item.value}</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${pct}%`, backgroundColor: item.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BookingFunnelChart({
  leads,
  bookings,
  confirmed,
}: {
  leads: number;
  bookings: number;
  confirmed: number;
}) {
  const base = Math.max(leads, bookings, confirmed, 1);
  const stages = [
    { label: 'Enquiries & leads', value: leads, color: '#0D4A52', note: '100% intake' },
    {
      label: 'Total bookings',
      value: bookings,
      color: '#1E6B75',
      note: leads > 0 ? `${Math.round((bookings / leads) * 100)}% of leads` : 'No leads yet',
    },
    {
      label: 'Supplier confirmed',
      value: confirmed,
      color: '#B45309',
      note: bookings > 0 ? `${Math.round((confirmed / bookings) * 100)}% of bookings` : 'No bookings yet',
    },
  ];

  return (
    <div className="@container rounded-2xl bg-white border border-[var(--border-default)] p-5 sm:p-6">
      <h2 className="text-base font-semibold text-[var(--text-primary)]">Conversion pipeline</h2>
      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
        Live progression from initial enquiry to supplier-confirmed trip
      </p>

      <div className="mt-6 grid grid-cols-1 @sm:grid-cols-3 gap-4">
        {stages.map((stage) => {
          const heightPct = Math.max(stage.value > 0 ? 18 : 6, Math.round((stage.value / base) * 100));
          return (
            <div key={stage.label} className="rounded-xl bg-[var(--bg-canvas)]/70 border border-[var(--border-default)] p-4 flex flex-col justify-between">
              <div className="flex items-end h-20 mb-3">
                <div
                  className="w-full rounded-t-lg transition-all duration-700 ease-out"
                  style={{ height: `${heightPct}%`, backgroundColor: stage.color }}
                />
              </div>
              <div>
                <p className="text-2xl font-semibold tabular-nums text-[var(--text-primary)]">{stage.value}</p>
                <p className="text-xs font-medium text-[var(--text-secondary)] mt-0.5">{stage.label}</p>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{stage.note}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
