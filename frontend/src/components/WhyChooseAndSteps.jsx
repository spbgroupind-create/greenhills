import React, { useState } from 'react';
import { motion } from 'framer-motion';
import avenuePlotsImg from '../assets/avenue-plots.jpg';
import { navigateToSection, SECTION_PATHS } from '../utils/navigation.js';
import { ArrowRight } from './ArrowIcons.jsx';
import SectionLeaves from './SectionLeaves.jsx';

const REASONS = [
  {
    num: '01',
    title: 'Thoughtful Open Spaces',
    desc: 'Enjoy access to planned parks, plantation areas, trails and outdoor spaces that bring a refreshing touch to everyday living.',
  },
  {
    num: '02',
    title: 'Recreation for Every Age',
    desc: "From children's play areas to sports courts and cricket nets, the planned amenities offer opportunities for different interests and age groups.",
  },
  {
    num: '03',
    title: 'Spaces to Come Together',
    desc: 'Community gathering areas and a dedicated clubhouse provide places for residents to meet, interact and enjoy shared experiences.',
  },
  {
    num: '04',
    title: 'Room for a Balanced Lifestyle',
    desc: 'With an open gym, meditation ground and yoga pavilion, Green Hills includes spaces designed around physical activity and personal well-being.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Explore the Project',
    desc: 'Get to know Green Hills, explore its location, understand the project layout and discover the planned amenities.',
  },
  {
    num: '02',
    title: 'Choose Your Plot',
    desc: 'Review the available plot options and identify a space that suits your requirements and future plans.',
  },
  {
    num: '03',
    title: 'Connect With Our Team',
    desc: 'Speak with our team to understand the project details, availability and next steps towards booking.',
  },
];

export default function WhyChooseAndSteps() {
  const [activeReason, setActiveReason] = useState(0);

  return (
    <>
      {/* Full-Bleed Dark Obsidian Experience Band */}
      <section id="why" className="relative overflow-hidden bg-[#091B13] text-[#F6F2EA] px-5 sm:px-8 py-20 sm:py-24 border-y border-[#C4A464]/20">
        <SectionLeaves preset="why-bottom-right" />
        <div className="relative z-10 max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#DEC48D]">
              <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
              <span>The Green Hills Experience</span>
            </p>
            <h2 className="m-0 mt-2.5 mb-5 text-[#FCFBF8]">
              More than a plot. A place to call your own.
            </h2>
            <p className="mt-0 mb-4 text-[#D6D3CB] text-sm sm:text-[15px] leading-relaxed">
              A home begins with a piece of land, but the surroundings make it special. Green Hills
              brings together residential plots, recreational spaces and community-focused
              amenities to create a setting where everyday life has room to grow.
            </p>
            <p className="mt-0 mb-8 text-[#D6D3CB]/80 text-sm leading-relaxed">
              Whether you are planning your future home or looking for a place to build something
              of your own, Green Hills offers a setting worth exploring.
            </p>

            <div className="relative rounded-[3px] overflow-hidden border border-[#C4A464]/35 h-56 sm:h-64">
              <img
                src={avenuePlotsImg}
                alt="Landscaped avenues at Green Hills"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07150F]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs">
                <span className="font-serif italic text-base text-[#FCFBF8]">
                  Avenue-Lined Living
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#DEC48D]">
                  Gokul Nagar · Hosur
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border-t border-[#C4A464]/25">
            {REASONS.map((item, idx) => {
              const selected = activeReason === idx;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveReason(idx)}
                  onMouseEnter={() => setActiveReason(idx)}
                  className={`relative w-full text-left py-7 px-6 cursor-pointer border-0 border-b border-[#C4A464]/20 transition-colors flex items-start gap-6 ${selected
                    ? 'bg-[#0F271C]'
                    : 'bg-transparent hover:bg-[#0D2319]/60'
                    }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 inset-y-0 w-[2px] transition-colors ${selected ? 'bg-[#C4A464]' : 'bg-transparent'
                      }`}
                  />
                  <span
                    className={`font-serif text-2xl sm:text-3xl leading-none shrink-0 mt-0.5 transition-colors ${selected ? 'text-[#C4A464]' : 'text-[#F6F2EA]/35'
                      }`}
                  >
                    {item.num}
                  </span>
                  <div>
                    <h3 className="m-0 mb-2 font-serif font-normal text-2xl text-[#FCFBF8]">
                      {item.title}
                    </h3>
                    <p className="m-0 text-sm text-[#D6D3CB] leading-relaxed">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Simple Steps */}
      <section id="steps" className="relative overflow-hidden bg-[#F6F2EA] px-5 sm:px-8 py-16 sm:py-20">
        <SectionLeaves preset="steps-left" />
        <SectionLeaves preset="steps-right" />
        <div className="relative z-10 max-w-[1320px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-14">
            <div>
              <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E6F36]">
                <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
                <span>Your Journey Starts Here</span>
              </p>
              <h2 className="m-0 mt-2 text-[#0C2318]">
                Finding your plot should feel simple.
              </h2>
            </div>
            <a
              href={SECTION_PATHS.contact}
              onClick={(e) => navigateToSection(e, 'contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#091B13] hover:bg-[#143526] text-[#F6F2EA] text-[11px] font-semibold uppercase tracking-[0.18em] no-underline border border-[#C4A464]/50 transition-colors self-start sm:self-auto"
            >
              <span>Enquire About Green Hills</span>
              <ArrowRight />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.11, ease: [0.16, 1, 0.3, 1] }}
                className="border-t-2 border-[#0C2318]/20 hover:border-[#C4A464] hover:-translate-y-1 pt-7 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8E6F36]">
                    Step {step.num}
                  </span>
                  <span className="font-serif text-3xl text-[#0C2318]/20">{step.num}</span>
                </div>
                <h3 className="m-0 mb-3 font-serif font-normal text-2xl sm:text-[26px] text-[#0C2318]">
                  {step.title}
                </h3>
                <p className="m-0 text-sm text-[#2A4A3B] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
