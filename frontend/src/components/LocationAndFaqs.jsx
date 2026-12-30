import React, { useMemo, useState } from 'react';
import { navigateToSection, SECTION_PATHS } from '../utils/navigation.js';
import { ArrowRight, ArrowUpRight } from './ArrowIcons.jsx';
import ConnectivityMap from './ConnectivityMap.jsx';
import SectionLeaves from './SectionLeaves.jsx';

const SITE_COORDS = '12.6999525,77.8343962';

const getDirectionsUrl = (placeName) =>
  `https://www.google.com/maps/dir/?api=1&origin=${SITE_COORDS}&destination=${encodeURIComponent(
    `${placeName}, Hosur, Tamil Nadu`
  )}`;

const NEARBY_CATEGORIES = [
  {
    num: '01',
    filterLabel: 'Schools',
    title: 'Schools & Education',
    items: [
      { name: 'Hello Kids, Gokul Nagar', distance: '2.0 km', time: '6 min', coords: [12.7115, 77.826] },
      { name: 'Sri Chaitanya School', distance: '5.3 km', time: '14 min', coords: [12.7225, 77.812] },
      { name: 'Natural Nursery & Primary School', distance: '7.6 km', time: '16 min', coords: [12.7445, 77.818] },
      { name: 'The Ashok Leyland School', distance: '10.3 km', time: '26 min', coords: [12.7255, 77.875] },
    ],
  },
  {
    num: '02',
    filterLabel: 'Hospitals',
    title: 'Hospitals & Healthcare',
    items: [
      { name: 'Government Hospital, Hosur', distance: '2.4 km', time: '6 min', coords: [12.7172, 77.8425] },
      { name: 'Kauvery Hospital', distance: '4.5 km', time: '12 min', coords: [12.7285, 77.8245] },
      { name: 'Gunam Super Speciality Hospital', distance: '4.6 km', time: '12 min', coords: [12.7296, 77.8242] },
      { name: 'Malar Hospital', distance: '5.3 km', time: '15 min', coords: [12.735, 77.828] },
    ],
  },
  {
    num: '03',
    filterLabel: 'Transit',
    title: 'Transportation & Connectivity',
    items: [
      { name: 'Hosur Railway Station', distance: '4.6 km', time: '13 min', coords: [12.7184, 77.8229] },
      { name: 'Hosur Main Bus Stand', distance: '6.5 km', time: '14 min', coords: [12.7352, 77.8274] },
    ],
  },
  {
    num: '04',
    filterLabel: 'Shopping',
    title: 'Markets & Shopping',
    items: [
      { name: 'Uzhavar Sandhai', distance: '4.0 km', time: '11 min', coords: [12.731, 77.8315] },
      { name: 'M.G.R Marketplace', distance: '4.5 km', time: '13 min', coords: [12.7385, 77.8265] },
      { name: 'Smart Bazaar', distance: '7.0 km', time: '15 min', coords: [12.742, 77.8335] },
    ],
  },
];

const FAQS = [
  {
    q: '1. Where is Green Hills located?',
    a: 'Green Hills is located at Gokul Nagar, Naligabetta Agraharam, Hosur, Tamil Nadu 635109.',
  },
  {
    q: '2. What is the total area of the Green Hills project?',
    a: 'Green Hills spans approximately 50 acres.',
  },
  {
    q: '3. How many residential plots are available in Green Hills?',
    a: 'The project plans to have 928 residential plots.',
  },
  {
    q: '4. What amenities are planned at Green Hills?',
    a: "The planned amenities include parks, walking trails, a children's play park, plantation areas, community gathering spaces, sports courts, an open gym, a meditation ground, a clubhouse, indoor games, a yoga pavilion and a cricket net.",
  },
  {
    q: '5. Does Green Hills have a clubhouse?',
    a: 'Yes. Green Hills includes one planned clubhouse as part of its residential amenities.',
  },
  {
    q: '6. How can I visit the Green Hills project site?',
    a: 'You can contact our team through the enquiry form to request project details and arrange a site visit.',
  },
  {
    q: '7. How can I get the Green Hills brochure?',
    a: 'Submit your contact details through the website enquiry form to request the Green Hills project brochure.',
  },
];

export default function LocationAndFaqs() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');

  const allPlaces = useMemo(
    () =>
      NEARBY_CATEGORIES.flatMap((cat) =>
        cat.items.map((item) => ({ ...item, category: cat.filterLabel }))
      ),
    []
  );

  const visiblePlaces = useMemo(
    () =>
      activeCategory === 'All'
        ? allPlaces
        : allPlaces.filter((place) => place.category === activeCategory),
    [activeCategory, allPlaces]
  );

  const [selectedPlace, setSelectedPlace] = useState(() => allPlaces[0]);

  const activePlace = visiblePlaces.some((p) => p.name === selectedPlace?.name)
    ? selectedPlace
    : visiblePlaces[0];

  function handleCategoryChange(nextCategory) {
    setActiveCategory(nextCategory);
    const nextList =
      nextCategory === 'All'
        ? allPlaces
        : allPlaces.filter((place) => place.category === nextCategory);
    if (nextList[0]) {
      setSelectedPlace(nextList[0]);
    }
  }

  return (
    <>
      <section id="loc" className="bg-[#F6F2EA] px-5 sm:px-8 py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E6F36]">
                <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
                <span>Project Location</span>
              </p>
              <h2 className="m-0 mt-2 text-[#0C2318]">
                A place to begin your next chapter in Hosur.
              </h2>
            </div>
            <p className="m-0 text-xs uppercase tracking-[0.18em] text-[#8E6F36] font-semibold">
              Naligabetta Agraharam · Hosur
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Official Project Address & Actions */}
            <div className="lg:col-span-5 bg-[#091B13] text-[#F6F2EA] rounded-[3px] p-8 sm:p-10 border border-[#C4A464]/40 flex flex-col justify-between">
              <div>
                <span className="block text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#DEC48D] mb-4">
                  Hosur, Tamil Nadu
                </span>
                <h3 className="font-serif font-normal text-3xl text-[#FCFBF8] m-0 mb-3">
                  Green Hills Site Address
                </h3>
                <p className="text-sm text-[#D6D3CB] leading-relaxed mb-7">
                  Location plays an important role when choosing a place to build your future home.
                  Explore the project location and plan a visit to experience the site for yourself.
                </p>

                <div className="border-y border-[#C4A464]/25 py-5">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#DEC48D] mb-2">
                    Project Address
                  </div>
                  <div className="text-sm font-medium text-[#FCFBF8] leading-relaxed">
                    Gokul Nagar, Naligabetta Agraharam, Hosur, Tamil Nadu – 635109.
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://maps.app.goo.gl/j8RZSpABM6T2kXae6"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#C4A464] hover:bg-[#d1b479] text-[#07150F] text-[11px] uppercase tracking-[0.16em] font-semibold no-underline transition-colors"
                >
                  <span>View Google Maps</span>
                  <ArrowUpRight />
                </a>
                <a
                  href={SECTION_PATHS.contact}
                  onClick={(e) => navigateToSection(e, 'contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-transparent hover:bg-white/10 text-[#F6F2EA] border border-[#C4A464]/50 text-[11px] uppercase tracking-[0.16em] font-semibold no-underline transition-colors"
                >
                  <span>Plan Your Site Visit</span>
                  <ArrowRight />
                </a>
              </div>
            </div>

            {/* Right: Embedded Google Map */}
            <div className="lg:col-span-7 min-h-[360px] lg:min-h-[430px] rounded-[3px] overflow-hidden border border-[#0C2318]/20 bg-[#ECE6DA]">
              <iframe
                title="Green Hills Location Map — Gokul Nagar, Hosur"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3891.8!2d77.8343962!3d12.6999525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae7b3e4d39c507%3A0x4f7eaacfdff7ebf7!2sGreen%20Hills%20-%20Premium%20Villa%20Plots!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 min-h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Nearby Essentials & Drive-Time Ledger */}
          <div className="mt-14 pt-12 border-t border-[#0C2318]/15">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
              <div className="max-w-2xl">
                <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E6F36]">
                  <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
                  <span>Location Advantage</span>
                </p>
                <h3 className="m-0 mt-2 mb-3 font-serif font-normal text-3xl sm:text-4xl text-[#0C2318] leading-tight">
                  Everything you need, just a drive away.
                </h3>
                <p className="m-0 text-sm text-[#2A4A3B] leading-relaxed">
                  A convenient location makes everyday life that much easier. Green Hills places
                  you in Gokul Nagar, Hosur, with easy access to educational institutions,
                  healthcare facilities, shopping destinations and public transport.
                </p>
              </div>
              <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8E6F36] lg:text-right shrink-0">
                Everyday Essentials Within Reach
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter nearby places">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'All'}
                  onClick={() => handleCategoryChange('All')}
                  className={`px-4 py-2 rounded-[2px] text-[11px] font-semibold uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    activeCategory === 'All'
                      ? 'bg-[#091B13] text-[#FCFBF8] border-[#091B13]'
                      : 'bg-[#FCFBF8] text-[#0C2318] border-[#0C2318]/15 hover:border-[#C4A464]'
                  }`}
                >
                  All ({allPlaces.length})
                </button>
                {NEARBY_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.filterLabel;
                  return (
                    <button
                      key={cat.filterLabel}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(cat.filterLabel)}
                      className={`px-4 py-2 rounded-[2px] text-[11px] font-semibold uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#091B13] text-[#FCFBF8] border-[#091B13]'
                          : 'bg-[#FCFBF8] text-[#0C2318] border-[#0C2318]/15 hover:border-[#C4A464]'
                      }`}
                    >
                      {cat.filterLabel} ({cat.items.length})
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] text-[#2A4A3B]/80">
                Select any destination to preview route from Green Hills
              </span>
            </div>

            {/* Split Interactive Connectivity List + Live Route Map */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left: Clickable Places List */}
              <div className="lg:col-span-5 rounded-[3px] border border-[#0C2318]/15 bg-[#FCFBF8] overflow-hidden flex flex-col">
                <div className="px-5 py-3.5 bg-[#091B13] text-[#FCFBF8] border-b border-[#C4A464]/35 flex items-center justify-between gap-3">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#DEC48D]">
                    {activeCategory === 'All' ? 'All Nearby Destinations' : activeCategory}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FCFBF8]/75">
                    {visiblePlaces.length} Places
                  </span>
                </div>

                <div className="p-2.5 space-y-1.5 max-h-[410px] overflow-y-auto gh-scrollbar">
                  {visiblePlaces.map((item) => {
                    const isSelected = activePlace?.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setSelectedPlace(item)}
                        className={`w-full text-left px-3.5 py-3 rounded-[2px] border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#F6F2EA] border-[#C4A464] shadow-[0_4px_14px_rgba(12,35,24,0.06)]'
                            : 'bg-transparent border-transparent hover:bg-[#F6F2EA]/60 hover:border-[#0C2318]/10'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                              isSelected ? 'bg-[#091B13] ring-2 ring-[#C4A464]' : 'bg-[#C4A464]/60'
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-[#0C2318] truncate">
                              {item.name}
                            </div>
                            {activeCategory === 'All' && (
                              <div className="text-[10px] uppercase tracking-[0.16em] text-[#8E6F36] mt-0.5">
                                {item.category}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-medium text-[#2A4A3B] tabular-nums">
                            {item.distance}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-[2px] text-[10px] font-semibold uppercase tracking-wider tabular-nums border ${
                              isSelected
                                ? 'bg-[#091B13] text-[#DEC48D] border-[#091B13]'
                                : 'bg-[#F6F2EA] text-[#8E6F36] border-[#C4A464]/40'
                            }`}
                          >
                            {item.time}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Interactive Route Map */}
              <div className="lg:col-span-7">
                <ConnectivityMap
                  places={visiblePlaces}
                  selectedPlace={activePlace}
                  onSelectPlace={setSelectedPlace}
                  getDirectionsUrl={getDirectionsUrl}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faqs" className="relative overflow-hidden bg-[#FCFBF8] px-5 sm:px-8 py-16 sm:py-20 border-t border-[#0C2318]/10">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 relative">
            <SectionLeaves preset="faqs-bottom-left" />
            <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E6F36]">
              <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
              <span>Common Questions</span>
            </p>
            <h2 className="m-0 mt-2 mb-4 text-[#0C2318]">
              Everything you need to know about Green Hills.
            </h2>
            <p className="text-sm text-[#2A4A3B] leading-relaxed">
              Clear answers to common questions about the layout, amenities, site visits, and
              brochure requests.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#0C2318]/20 divide-y divide-[#0C2318]/15">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-6 py-5 px-2 text-left font-medium text-base text-[#0C2318] hover:text-[#8E6F36] cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span
                      className={`text-xl font-light text-[#8E6F36] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-2 pb-6 pt-1 text-sm text-[#2A4A3B] leading-relaxed max-w-2xl">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
