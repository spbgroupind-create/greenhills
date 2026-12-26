import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from './ArrowIcons.jsx';
import SectionLeaves from './SectionLeaves.jsx';
import AnimatedCounter from './AnimatedCounter.jsx';

const PLOT_DISTRIBUTION = [
  { category: 'Regular Plots', count: 525, note: 'Standard residential plot layouts' },
  { category: 'ODD Plots', count: 44, note: 'Unique dimension & corner opportunities' },
  { category: 'Cross Plots', count: 121, note: 'Cross-road access residential plots' },
  { category: 'EWS Plots', count: 238, note: 'Economically Weaker Section plots' },
];

export default function PlotDetailsSection({ onOpenEnquire }) {
  return (
    <section id="plots" className="relative overflow-hidden bg-[#FCFBF8] px-5 sm:px-8 py-16 sm:py-20 border-y border-[#0C2318]/10">
      <div className="relative z-10 max-w-[1320px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-14">
          <div className="max-w-2xl">
            <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E6F36]">
              <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
              <span>Find Your Space</span>
            </p>
            <h2 className="m-0 mt-2 mb-3 text-[#0C2318]">
              A plot for the plans you have in mind.
            </h2>
            <p className="m-0 text-sm sm:text-[15px] text-[#2A4A3B] leading-relaxed">
              Every family has a different dream — from spacious home sites to practical everyday
              builds. Explore our four residential plot categories below.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenEnquire?.('Enquire About Plot Availability — Green Hills')}
            className="inline-flex items-center gap-2 min-h-[44px] px-7 rounded-[2px] bg-[#091B13] hover:bg-[#143526] text-[#F6F2EA] font-semibold text-[11px] uppercase tracking-[0.18em] border border-[#C4A464]/50 cursor-pointer transition-colors self-start lg:self-auto shrink-0"
          >
            <span>Enquire About Plot Availability</span>
            <ArrowRight />
          </button>
        </div>

        {/* Clean Architectural Specification Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 pt-2 relative">
            <SectionLeaves preset="plots-bottom-left" />
            <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8E6F36]">
              A Place for Every Plan. Space for Every Future.
            </p>
            <h3 className="m-0 mt-2.5 mb-4 font-serif font-normal text-3xl sm:text-4xl text-[#0C2318] leading-tight">
              Find the Plot That Fits Your Vision.
            </h3>
            <p className="m-0 text-sm text-[#2A4A3B] leading-relaxed mb-4">
              Some imagine a spacious home, some look for a practical place to build, while others
              want to explore a residential land opportunity.
            </p>
            <p className="m-0 text-sm text-[#2A4A3B] leading-relaxed mb-8">
              Choose across four thoughtfully planned plot categories tailored to different
              dimensions and preferences.
            </p>

            <div className="border-t border-[#0C2318]/15 pt-5 flex items-baseline gap-4">
              <span className="font-serif font-normal text-4xl text-[#0C2318]">
                <AnimatedCounter target={928} />
              </span>
              <span className="text-xs uppercase tracking-[0.18em] text-[#8E6F36]">
                Total Residential Plots Across 50 Acres
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[3px] border border-[#0C2318]/20 bg-[#F6F2EA]/55 overflow-hidden">
            <div className="px-6 py-4 bg-[#F6F2EA] border-b border-[#0C2318]/15 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0C2318]">
                Plot Distribution
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8E6F36]">
                4 Planned Categories
              </span>
            </div>

            <div className="bg-[#FCFBF8]">
              {PLOT_DISTRIBUTION.map((row, idx) => {
                const pct = Math.round((row.count / 928) * 100);
                return (
                  <motion.div
                    key={row.category}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="px-6 py-5 border-b border-[#0C2318]/10 hover:bg-[#F6F2EA]/60 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4 mb-2.5">
                      <div>
                        <div className="font-semibold text-sm sm:text-base text-[#0C2318]">
                          {row.category}
                        </div>
                        <div className="text-xs text-[#2A4A3B] mt-0.5">{row.note}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-serif font-normal text-2xl sm:text-3xl text-[#0C2318] tabular-nums leading-none">
                          <AnimatedCounter target={row.count} duration={0.95} />
                        </div>
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#8E6F36] mt-1">
                          {pct}%
                        </div>
                      </div>
                    </div>
                    <div className="h-[2px] w-full bg-[#0C2318]/10 overflow-hidden">
                      <motion.div
                        className="h-full bg-[#C4A464]"
                        initial={{ width: '0%' }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.9, delay: 0.12 + idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </motion.div>
                );
              })}
              <div className="px-6 py-5 bg-[#091B13] text-[#FCFBF8] flex items-center justify-between gap-4 border-t border-[#C4A464]/40">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DEC48D]">
                  Total Planned Plots
                </div>
                <div className="font-serif font-normal text-3xl text-[#FCFBF8] tabular-nums">928</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
