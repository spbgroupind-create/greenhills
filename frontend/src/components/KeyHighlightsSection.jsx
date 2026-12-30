import React from 'react';
import { motion } from 'framer-motion';
import heroEstateImg from '../assets/Twilight Clubhouse Amidst Planned Greenways.jpg.jpeg';
import { navigateToSection, SECTION_PATHS } from '../utils/navigation.js';
import { ArrowUpRight } from './ArrowIcons.jsx';
import SectionLeaves from './SectionLeaves.jsx';
import AnimatedCounter from './AnimatedCounter.jsx';

const SECONDARY_HIGHLIGHTS = [
  {
    num: '03 · Clubhouse',
    value: '1 Clubhouse',
    label: 'A dedicated space for residents to spend time, connect and enjoy recreational activities.',
    targetId: 'amen',
  },
  {
    num: '04 · Project Location',
    value: 'Gokul Nagar, Hosur',
    label: 'Located at Gokul Nagar, Naligabetta Agraharam, Hosur, Tamil Nadu.',
    targetId: 'loc',
  },
  {
    num: '05 · Green Spaces',
    value: 'Parks & Plantation',
    label: 'Open green areas and plantation spaces form part of the planned lifestyle amenities.',
    targetId: 'amen',
  },
  {
    num: '06 · Lifestyle Amenities',
    value: '12 Amenities',
    label: 'Planned spaces including parks, walking trails, sports courts, open gym and yoga pavilion.',
    targetId: 'amen',
  },
];

export default function KeyHighlightsSection() {
  return (
    <section id="highlights" className="relative overflow-hidden bg-[#F6F2EA] px-5 sm:px-8 py-16 sm:py-20">
      <SectionLeaves preset="highlights-top-right" />
      <SectionLeaves preset="highlights-bottom-left" />
      <div className="relative z-10 max-w-[1320px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12">
          <div>
            <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E6F36]">
              <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
              <span>Key Highlights</span>
            </p>
            <h2 className="m-0 mt-2 text-[#0C2318]">A closer look at Green Hills</h2>
          </div>
          <p className="m-0 text-sm text-[#2A4A3B] max-w-md sm:text-right leading-relaxed">
            Green Hills is a residential plotted development designed around space, recreation and
            community living in Hosur.
          </p>
        </div>

        {/* Architectural Feature Duo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            href={SECTION_PATHS['master-plan']}
            onClick={(e) => navigateToSection(e, 'master-plan')}
            className="group relative no-underline rounded-[3px] p-9 sm:p-12 bg-[#FCFBF8] text-[#0C2318] border border-[#0C2318]/15 hover:border-[#C4A464] hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(12,35,24,0.08)] flex flex-col justify-between transition-all duration-300"
          >
            <div className="absolute top-0 inset-x-0 h-[2px] bg-[#C4A464]" aria-hidden="true" />
            <div className="flex items-center justify-between gap-2 mb-10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8E6F36]">
                01 · Project Extent
              </span>
              <span className="w-9 h-9 rounded-[2px] border border-[#0C2318]/20 group-hover:bg-[#091B13] group-hover:text-[#F6F2EA] flex items-center justify-center transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div>
              <div className="font-serif font-normal text-5xl sm:text-6xl text-[#0C2318] leading-none mb-3 tracking-tight">
                <AnimatedCounter target={50} /> Acres
              </div>
              <p className="m-0 text-sm text-[#2A4A3B] leading-relaxed">
                A thoughtfully planned residential development spread across 50 acres.
              </p>
            </div>
          </motion.a>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            href={SECTION_PATHS['master-plan']}
            onClick={(e) => navigateToSection(e, 'master-plan')}
            className="group relative overflow-hidden no-underline rounded-[3px] p-9 sm:p-12 bg-[#091B13] text-[#FCFBF8] border border-[#C4A464]/40 hover:border-[#C4A464] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(7,21,15,0.22)] flex flex-col justify-between transition-all duration-300"
          >
            <img
              src={heroEstateImg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
            />
            <div className="relative z-10 flex items-center justify-between gap-2 mb-10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#DEC48D]">
                02 · Total Plots
              </span>
              <span className="w-9 h-9 rounded-[2px] border border-[#C4A464]/45 text-[#DEC48D] group-hover:bg-[#C4A464] group-hover:text-[#07150F] flex items-center justify-center transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="relative z-10">
              <div className="font-serif font-normal text-5xl sm:text-6xl text-[#FCFBF8] leading-none mb-3 tracking-tight">
                <AnimatedCounter target={928} /> Plots
              </div>
              <p className="m-0 text-sm text-[#D6D3CB] leading-relaxed">
                A planned collection of 928 residential plots within the development.
              </p>
            </div>
          </motion.a>
        </div>

        {/* Open Hairline Architectural Ledger */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#0C2318]/20">
          {SECONDARY_HIGHLIGHTS.map((item, idx) => (
            <motion.a
              key={item.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              href={SECTION_PATHS[item.targetId]}
              onClick={(e) => navigateToSection(e, item.targetId)}
              className={`group block no-underline py-7 sm:px-6 lg:first:pl-0 lg:last:pr-0 hover:bg-[#FCFBF8]/60 transition-colors border-[#0C2318]/15 ${idx === 1
                ? 'border-t sm:border-t-0 sm:border-l'
                : idx === 2
                  ? 'border-t lg:border-t-0 lg:border-l'
                  : idx === 3
                    ? 'border-t lg:border-t-0 sm:border-l'
                    : ''
                }`}
            >
              <span className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#8E6F36] block mb-3">
                {item.num}
              </span>
              <h3 className="m-0 mb-2 font-serif font-normal text-2xl text-[#0C2318] group-hover:text-[#8E6F36] leading-tight transition-colors">
                {item.value.includes('&') ? (
                  <>
                    {item.value.split('&')[0]}
                    <span className="font-sans font-normal text-[0.85em]">&amp;</span>
                    {item.value.split('&')[1]}
                  </>
                ) : (
                  item.value
                )}
              </h3>
              <p className="m-0 text-xs sm:text-[13px] leading-relaxed text-[#2A4A3B]">
                {item.label}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
