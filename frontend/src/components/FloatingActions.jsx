import React, { useEffect, useState } from 'react';

export default function FloatingActions({
  drawerOpen,
  initialQuery = '',
  onCloseDrawer,
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    query: initialQuery,
  });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (drawerOpen) {
      setDone(false);
      setError('');
      setForm((prev) => ({ ...prev, query: initialQuery || prev.query }));
      const prevHtml = document.documentElement.style.overflow;
      const prevBody = document.body.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      return () => {
        document.documentElement.style.overflow = prevHtml;
        document.body.style.overflow = prevBody;
      };
    }
  }, [drawerOpen, initialQuery]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setError('');
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const phoneDigits = form.phone.replace(/\D/g, '');

    if (!name) {
      setError('Please enter your name.');
      return;
    }
    if (phoneDigits.length < 10) {
      setError('Please enter a 10-digit phone number.');
      return;
    }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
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
          name,
          email,
          phone: form.phone.trim(),
          location: 'Hosur (Brochure Drawer)',
          message: form.query.trim(),
          source: 'brochure-drawer',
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
    <>
      {/* Slide-over Brochure & Enquiry Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex justify-end"
          onClick={onCloseDrawer}
          role="dialog"
          aria-modal="true"
          aria-label="Request Brochure & Enquire"
        >
          <div
            className="w-full max-w-[430px] h-full bg-[#F6F2EA] shadow-2xl border-l border-[#C4A464]/35 p-6 sm:p-8 flex flex-col justify-center relative overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onCloseDrawer}
              aria-label="Close enquiry drawer"
              className="absolute top-5 right-5 w-9 h-9 rounded-[2px] bg-[#091B13] hover:bg-[#143526] text-[#DEC48D] border border-[#C4A464]/45 flex items-center justify-center text-base cursor-pointer transition-colors"
            >
              ✕
            </button>

            <p className="m-0 inline-flex items-center gap-2.5 text-[#8E6F36] font-semibold text-[10.5px] uppercase tracking-[0.24em]">
              <span className="w-5 h-[1px] bg-[#C4A464]" aria-hidden="true" />
              <span>SPB Group · Green Hills</span>
            </p>
            <h3 className="font-serif font-normal text-[#0C2318] text-3xl mt-2 mb-1">
              Download Brochure
            </h3>
            <p className="text-xs sm:text-sm text-[#2A4A3B] mb-6">
              50 Acres · 928 Residential Plots · Gokul Nagar, Hosur
            </p>

            <div className="bg-[#FCFBF8] rounded-[3px] p-6 border border-[#0C2318]/15">
              {!done ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    id="drawer-name"
                    name="name"
                    type="text"
                    aria-label="Enter your name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange('name')}
                    className="w-full border-0 border-b border-[#0C2318]/20 py-3 text-sm text-[#0C2318] placeholder:text-[#0C2318]/40 bg-transparent focus:outline-none focus:border-[#C4A464]"
                  />
                  <input
                    id="drawer-email"
                    name="email"
                    type="email"
                    aria-label="Enter your email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={handleChange('email')}
                    className="w-full border-0 border-b border-[#0C2318]/20 py-3 text-sm text-[#0C2318] placeholder:text-[#0C2318]/40 bg-transparent focus:outline-none focus:border-[#C4A464]"
                  />
                  <input
                    id="drawer-phone"
                    name="phone"
                    type="tel"
                    aria-label="Enter 10 digit number"
                    placeholder="10-digit phone number"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    className="w-full border-0 border-b border-[#0C2318]/20 py-3 text-sm text-[#0C2318] placeholder:text-[#0C2318]/40 bg-transparent focus:outline-none focus:border-[#C4A464]"
                  />
                  <textarea
                    id="drawer-query"
                    name="query"
                    rows={3}
                    aria-label="Enter your query"
                    placeholder="Your query (plot size, sector, site visit...)"
                    value={form.query}
                    onChange={handleChange('query')}
                    className="w-full border-0 border-b border-[#0C2318]/20 py-3 text-sm text-[#0C2318] placeholder:text-[#0C2318]/40 bg-transparent focus:outline-none focus:border-[#C4A464] resize-y"
                  />

                  {error && (
                    <p aria-live="polite" className="text-xs text-red-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full min-h-[48px] rounded-[2px] bg-[#091B13] hover:bg-[#143526] text-[#F6F2EA] border border-[#C4A464]/50 font-semibold text-[11px] uppercase tracking-[0.18em] cursor-pointer disabled:opacity-70 transition-colors"
                  >
                    {submitting ? 'Submitting...' : 'Request Brochure & Availability'}
                  </button>
                </form>
              ) : (
                <div className="pop text-center py-4">
                  <strong className="block font-serif font-normal text-[24px] text-[#0C2318]">✓ Thank you!</strong>
                  <p className="text-sm text-[#2A4A3B] mt-1 mb-4">
                    Your details are saved. Our advisor will share the Green Hills brochure shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDone(false);
                      setForm({ name: '', email: '', phone: '', query: '' });
                      onCloseDrawer();
                    }}
                    className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F36] underline cursor-pointer bg-transparent border-0"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
