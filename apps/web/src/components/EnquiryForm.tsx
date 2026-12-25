'use client';

import { useState } from 'react';
import { AccommodationType } from '@hhh/shared';
import { CheckCircle2, Send } from 'lucide-react';

interface EnquiryFormProps {
  defaultDestination?: string;
  defaultCategory?: string;
  defaultAccommodation?: AccommodationType;
  title?: string;
  subtitle?: string;
}

export function EnquiryForm({
  defaultDestination = '',
  defaultCategory = '',
  defaultAccommodation = AccommodationType.HOTEL,
  title = 'Plan Your Holiday',
  subtitle = 'Submit your requirements and receive an enquiry reference number. A travel consultant will prepare a tailored quotation.',
}: EnquiryFormProps) {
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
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

  return (
    <div className="rounded-2xl bg-white border border-[var(--border-default)] p-6 sm:p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-[var(--text-primary)]">{title}</h2>
      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{subtitle}</p>

      {referenceNo ? (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
          <div className="flex items-center gap-2 font-bold text-lg">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            Enquiry Submitted
          </div>
          <p className="mt-2 text-sm">
            Your enquiry reference number is{' '}
            <code className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-emerald-200">
              {referenceNo}
            </code>
            .
          </p>
          <button
            type="button"
            onClick={() => setReferenceNo('')}
            className="mt-4 text-sm font-semibold underline text-[var(--brand-primary)]"
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Full Name *</label>
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Email *</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">WhatsApp / Mobile *</label>
              <input required value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} placeholder="+91 98XXXXXXXX" className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Destination *</label>
              <input required value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="e.g. Goa, Kerala, Dubai" className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Departure City</label>
              <input value={departureCity} onChange={(e) => setDepartureCity(e.target.value)} placeholder="e.g. Mumbai" className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Check-in / Start Date</label>
              <input type="date" value={checkInDate} onChange={(e) => setCheckInDate(e.target.value)} className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Check-out / Return Date</label>
              <input type="date" value={checkOutDate} onChange={(e) => setCheckOutDate(e.target.value)} className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Adults</label>
              <input type="number" min={1} max={100} value={adults} onChange={(e) => setAdults(Number(e.target.value))} className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Children</label>
              <input type="number" min={0} max={50} value={children} onChange={(e) => setChildren(Number(e.target.value))} className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Accommodation</label>
              <select value={accommodationType} onChange={(e) => setAccommodationType(e.target.value as AccommodationType)} className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm bg-white">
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
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Budget Range (INR)</label>
              <select
                value={budgetPreset}
                onChange={(e) => {
                  const val = e.target.value;
                  setBudgetPreset(val);
                  if (val !== 'MANUAL') setBudgetRange(val);
                  else setBudgetRange('');
                }}
                className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm bg-white"
              >
                <option value="">Select budget or enter manually</option>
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
                  className="mt-2 w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm"
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Travel Category</label>
              <select
                value={categoryPreset}
                onChange={(e) => {
                  const val = e.target.value;
                  setCategoryPreset(val);
                  if (val !== 'MANUAL') setTravelCategory(val);
                  else setTravelCategory('');
                }}
                className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm bg-white"
              >
                <option value="">Select category or enter manually</option>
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
                  className="mt-2 w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm"
                />
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Special Requirements</label>
              <input value={specialRequirements} onChange={(e) => setSpecialRequirements(e.target.value)} placeholder="Dietary, senior citizen, celebration..." className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Additional Notes</label>
            <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your ideal trip..." className="w-full rounded-lg border border-[var(--border-default)] p-3 text-sm" />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold px-6 py-3 text-sm transition disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            {submitting ? 'Submitting Enquiry...' : 'Submit Travel Enquiry'}
          </button>
        </form>
      )}
    </div>
  );
}
