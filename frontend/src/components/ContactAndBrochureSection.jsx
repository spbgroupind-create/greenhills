import React, { useState } from 'react';
import clubhouseExterior from '../assets/clubhouse-exterior.jpg';
import { ArrowRight } from './ArrowIcons.jsx';

const FIELD_CLASS =
  'box-border w-full rounded-[2px] border border-[#0C2318]/20 bg-[#FCFBF8] px-4 py-3 text-sm font-inherit text-[#0C2318] placeholder:text-[#0C2318]/40 focus:outline-none focus:bg-white focus:border-[#C4A464] transition-colors';

export default function ContactAndBrochureSection({ onOpenEnquire }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function updateField(field) {
    return (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      setError('');
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const phoneDigits = form.phone.replace(/\D/g, '');
    const trimmedEmail = form.email.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (phoneDigits.length < 10) {
      setError('Please enter a 10-digit phone number.');
      return;
    }
    if (trimmedEmail && !/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setError('Please check your email address.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/leads/site-visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: form.phone.trim(),
          location: form.location.trim(),
          message: form.message.trim(),
          source: 'contact-form',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to submit right now. Please try again.');
        return;
      }
      setDone(true);
    } catch {
      setError('Could not reach the server. Please make sure the backend is running.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-[#F6F2EA] px-5 sm:px-8 py-16 sm:py-20 border-t border-[#0C2318]/10">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E6F36]">
              <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
              <span>Your Next Step Starts Here</span>
            </p>
            <h2 className="m-0 mt-2 text-[#0C2318]">
              Your plans deserve a place of their own.
            </h2>
            <p className="my-4 text-sm sm:text-[15px] text-[#2A4A3B] leading-relaxed max-w-xl">
              Get in touch with our team to receive project details, explore the master plan and
              arrange a visit to Green Hills, Hosur.
            </p>
          </div>

          <div className="bg-[#FCFBF8] rounded-[3px] p-7 sm:p-9 border border-[#0C2318]/15">
            {!done ? (
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                  <label className="block">
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#8E6F36] mb-2">
                      Full Name
                    </span>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={updateField('name')}
                      className={FIELD_CLASS}
                    />
                  </label>
                  <label className="block">
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#8E6F36] mb-2">
                      Email Address
                    </span>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={updateField('email')}
                      className={FIELD_CLASS}
                    />
                  </label>
                  <label className="block">
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#8E6F36] mb-2">
                      Phone Number
                    </span>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      onChange={updateField('phone')}
                      className={FIELD_CLASS}
                    />
                  </label>
                  <label className="block">
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#8E6F36] mb-2">
                      City / Location
                    </span>
                    <input
                      id="contact-location"
                      name="location"
                      type="text"
                      placeholder="e.g. Hosur, Bengaluru"
                      value={form.location}
                      onChange={updateField('location')}
                      className={FIELD_CLASS}
                    />
                  </label>
                  <label className="block col-span-full">
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#8E6F36] mb-2">
                      Message
                    </span>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Preferred plot size, site visit date or questions..."
                      rows={3}
                      value={form.message}
                      onChange={updateField('message')}
                      className={`${FIELD_CLASS} resize-y`}
                    />
                  </label>
                </div>
                <p aria-live="polite" className="text-red-600 text-xs min-h-[20px] my-2">
                  {error}
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-9 border border-[#C4A464]/50 rounded-[2px] bg-[#091B13] hover:bg-[#143526] text-[#F6F2EA] font-semibold text-[11px] uppercase tracking-[0.18em] cursor-pointer disabled:opacity-70 transition-colors"
                >
                  <span>{submitting ? 'Submitting...' : 'Request Brochure & Site Visit'}</span>
                  {!submitting && <ArrowRight />}
                </button>
              </form>
            ) : (
              <div className="pop text-center py-6">
                <strong className="block font-serif text-2xl text-[#0C2318] mb-2">✓ Thank you!</strong>
                <p className="text-sm text-[#2A4A3B] m-0">
                  Your inquiry has been saved. Our advisor will contact you shortly.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[3px] overflow-hidden bg-[#091B13] text-[#F6F2EA] flex flex-col justify-between border border-[#C4A464]/35">
          <div className="relative h-64 sm:h-72 overflow-hidden">
            <img
              src={clubhouseExterior}
              alt="Green Hills Central Clubhouse in Hosur"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#091B13] via-[#091B13]/45 via-35% to-transparent" />
          </div>
          <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between">
            <div>
              <span className="block text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#DEC48D] mb-3">
                Residential Plotted Development · Hosur
              </span>
              <h3 className="font-serif font-normal text-3xl m-0 mb-3 text-[#FCFBF8]">
                Green Hills, Gokul Nagar
              </h3>
              <p className="m-0 text-sm text-[#D6D3CB] leading-relaxed mb-8">
                Whether you are exploring residential plots for your future home or simply looking
                to understand what Green Hills has to offer, we would be happy to help.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => onOpenEnquire?.('Request a Brochure — Green Hills')}
                  className="px-6 py-3 rounded-[2px] bg-[#C4A464] hover:bg-[#d1b479] text-[#07150F] text-[11px] uppercase tracking-[0.16em] font-semibold cursor-pointer border-0 transition-colors"
                >
                  Request a Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
