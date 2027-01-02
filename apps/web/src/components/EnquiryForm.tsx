'use client';

import { useId, useState } from 'react';
import { AccommodationType } from '@hhh/shared';
import { ArrowLeft, ArrowRight, CheckCircle2, Send } from 'lucide-react';

interface EnquiryFormProps {
  defaultDestination?: string;
  defaultCategory?: string;
  defaultAccommodation?: AccommodationType;
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export function EnquiryForm({
  defaultDestination = '',
  defaultCategory = '',
  defaultAccommodation = AccommodationType.HOTEL,
  title = 'Plan Your Holiday',
  subtitle = 'Share your trip details in 3 quick steps. You will receive an enquiry reference number immediately.',
  compact = false,
}: EnquiryFormProps) {
  const uid = useId();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [destination, setDestination] = useState(defaultDestination);
  const [departureCity, setDepartureCity] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [accommodationType, setAccommodationType] = useState<AccommodationType>(defaultAccommodation);
  const [budgetPreset, setBudgetPreset] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [categoryPreset, setCategoryPreset] = useState(defaultCategory || '');
  const [travelCategory, setTravelCategory] = useState(defaultCategory);
  const [specialRequirements, setSpecialRequirements] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceNo, setReferenceNo] = useState('');

  function nextStep() {
    setError('');
    if (step === 1 && !destination.trim()) {
      setError('Please enter a destination before continuing.');
      return;
    }
    setStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || '/api/v1';
      const res = await fetch(`${apiBase}/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          whatsappNumber,
          destination,
          departureCity: departureCity || undefined,
          checkInDate: checkInDate || undefined,
          checkOutDate: checkOutDate || undefined,
          adults,
          children,
          accommodationType,
          budgetRange: budgetRange || undefined,
          travelCategory: travelCategory || undefined,
          specialRequirements: specialRequirements || undefined,
          message: message || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Could not submit enquiry. Please check your inputs.');
      }
      setReferenceNo(data.referenceNo);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach enquiry service.');
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    'w-full h-11 rounded-xl border border-[var(--border-default)] bg-white px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/15';
  const labelClass = 'block text-xs font-semibold text-[var(--text-secondary)] mb-1.5';

  const stepLabels = ['Trip & dates', 'Stay & budget', 'Contact'];

  return (
    <div className="h-full flex flex-col justify-between rounded-2xl bg-white border border-[var(--border-default)] p-4 sm:p-7">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">{title}</h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)] leading-relaxed">{subtitle}</p>
          </div>
          {!referenceNo && (
            <span className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--bg-canvas)] border border-[var(--border-default)] text-[var(--brand-primary)] tabular-nums">
              Step {step} of 3
            </span>
          )}
        </div>

        {/* Multi-stage progress bar */}
        {!referenceNo && (
          <div className="mt-5 grid grid-cols-3 gap-1.5 sm:gap-2">
            {stepLabels.map((label, idx) => {
              const stepNum = (idx + 1) as 1 | 2 | 3;
              const active = step === stepNum;
              const done = step > stepNum;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    if (stepNum <= step || destination.trim()) {
                      setError('');
                      setStep(stepNum);
                    }
                  }}
                  className={`min-h-[44px] text-left rounded-xl px-2 sm:px-2.5 py-2 border text-[11px] sm:text-xs leading-tight font-medium cursor-pointer transition-colors ${
                    active
                      ? 'border-[var(--brand-primary)] bg-[var(--bg-canvas)] text-[var(--brand-primary)]'
                      : done
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-[var(--border-default)] text-[var(--text-muted)]'
                  }`}
                >
                  <span className="block">{label}</span>
                </button>
              );
            })}
          </div>
        )}

        {referenceNo ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
            <div className="flex items-center gap-2 font-semibold text-base">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Enquiry Submitted
            </div>
            <p className="mt-2 text-sm">
              Your enquiry reference number is{' '}
              <code className="font-mono font-semibold bg-white px-2 py-0.5 rounded border border-emerald-200">
                {referenceNo}
              </code>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setReferenceNo('');
                setStep(1);
              }}
              className="mt-4 min-h-[44px] inline-flex items-center text-sm font-semibold underline text-[var(--brand-primary)] cursor-pointer"
            >
              Submit another enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 flex-1 flex flex-col justify-between space-y-4">
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
                {error}
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'md:grid-cols-2'}`}>
                  <div>
                    <label htmlFor={`${uid}-dest`} className={labelClass}>Destination *</label>
                    <input id={`${uid}-dest`} required value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="e.g. Goa, Kerala, Dubai" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-from`} className={labelClass}>Departure City</label>
                    <input id={`${uid}-from`} value={departureCity} onChange={(e) => setDepartureCity(e.target.value)} placeholder="e.g. Mumbai" className={inputClass} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${uid}-checkin`} className={labelClass}>Check-in / Start Date</label>
                    <input id={`${uid}-checkin`} type="date" value={checkInDate} onChange={(e) => setCheckInDate(e.target.value)} className={`${inputClass} tabular-nums`} />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-checkout`} className={labelClass}>Check-out / Return Date</label>
                    <input id={`${uid}-checkout`} type="date" value={checkOutDate} onChange={(e) => setCheckOutDate(e.target.value)} className={`${inputClass} tabular-nums`} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${uid}-adults`} className={labelClass}>Adults</label>
                    <input id={`${uid}-adults`} type="number" min={1} max={100} value={adults} onChange={(e) => setAdults(Number(e.target.value))} className={`${inputClass} tabular-nums`} />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-children`} className={labelClass}>Children</label>
                    <input id={`${uid}-children`} type="number" min={0} max={50} value={children} onChange={(e) => setChildren(Number(e.target.value))} className={`${inputClass} tabular-nums`} />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'md:grid-cols-2'}`}>
                  <div>
                    <label htmlFor={`${uid}-accom`} className={labelClass}>Accommodation Preference</label>
                    <select id={`${uid}-accom`} value={accommodationType} onChange={(e) => setAccommodationType(e.target.value as AccommodationType)} className={inputClass}>
                      <option value={AccommodationType.HOTEL}>Hotel</option>
                      <option value={AccommodationType.RESORT}>Resort</option>
                      <option value={AccommodationType.BUNGALOW}>Bungalow</option>
                      <option value={AccommodationType.VILLA}>Villa</option>
                      <option value={AccommodationType.FARMHOUSE}>Farmhouse</option>
                      <option value={AccommodationType.CRUISE}>Cruise</option>
                      <option value={AccommodationType.CUSTOM}>Custom Arrangement</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`${uid}-budget`} className={labelClass}>Budget Range (INR)</label>
                    <select
                      id={`${uid}-budget`}
                      value={budgetPreset}
                      onChange={(e) => {
                        const val = e.target.value;
                        setBudgetPreset(val);
                        if (val !== 'MANUAL') setBudgetRange(val);
                        else setBudgetRange('');
                      }}
                      className={inputClass}
                    >
                      <option value="">Select or enter manually</option>
                      <option value="Under ₹30,000">Under ₹30,000</option>
                      <option value="₹30,000 – ₹75,000">₹30,000 – ₹75,000</option>
                      <option value="₹75,000 – ₹1,50,000">₹75,000 – ₹1,50,000</option>
                      <option value="₹1,50,000+">₹1,50,000+</option>
                      <option value="MANUAL">Other (enter manually)</option>
                    </select>
                    {budgetPreset === 'MANUAL' && (
                      <input
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        placeholder="Enter exact budget (e.g. ₹95,000 total)"
                        className={`mt-2 ${inputClass}`}
                      />
                    )}
                  </div>
                </div>

                <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'md:grid-cols-2'}`}>
                  <div>
                    <label htmlFor={`${uid}-cat`} className={labelClass}>Travel Category</label>
                    <select
                      id={`${uid}-cat`}
                      value={categoryPreset}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCategoryPreset(val);
                        if (val !== 'MANUAL') setTravelCategory(val);
                        else setTravelCategory('');
                      }}
                      className={inputClass}
                    >
                      <option value="">Select or enter manually</option>
                      <option value="Family">Family</option>
                      <option value="Honeymoon">Honeymoon</option>
                      <option value="Group">Group / Celebration</option>
                      <option value="Adventure">Adventure</option>
                      <option value="Senior Citizen">Senior Citizen</option>
                      <option value="Corporate">Corporate</option>
                      <option value="MANUAL">Other (enter manually)</option>
                    </select>
                    {categoryPreset === 'MANUAL' && (
                      <input
                        value={travelCategory}
                        onChange={(e) => setTravelCategory(e.target.value)}
                        placeholder="Enter custom category or occasion"
                        className={`mt-2 ${inputClass}`}
                      />
                    )}
                  </div>
                  <div>
                    <label htmlFor={`${uid}-special`} className={labelClass}>Special Requirements</label>
                    <input id={`${uid}-special`} value={specialRequirements} onChange={(e) => setSpecialRequirements(e.target.value)} placeholder="Dietary, senior citizen, celebration..." className={inputClass} />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'md:grid-cols-3'}`}>
                  <div>
                    <label htmlFor={`${uid}-name`} className={labelClass}>Full Name *</label>
                    <input id={`${uid}-name`} required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-email`} className={labelClass}>Email *</label>
                    <input id={`${uid}-email`} required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-phone`} className={labelClass}>WhatsApp / Mobile *</label>
                    <input id={`${uid}-phone`} required value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} placeholder="+91 98XXXXXXXX" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label htmlFor={`${uid}-notes`} className={labelClass}>Additional Notes</label>
                  <textarea
                    id={`${uid}-notes`}
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your ideal trip..."
                    className="w-full rounded-xl border border-[var(--border-default)] bg-white p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/15"
                  />
                </div>
              </div>
            )}

            <div className="pt-2 flex items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s))}
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-default)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <span />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold px-6 py-2.5 text-sm cursor-pointer transition-colors"
                >
                  Next step <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold px-6 py-2.5 text-sm cursor-pointer transition-colors disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Submitting...' : 'Submit Travel Enquiry'}
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
