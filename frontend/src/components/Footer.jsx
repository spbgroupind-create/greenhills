import React from 'react';
import { motion } from 'framer-motion';
import spbLogo from '../assets/spb logo.png';
import footerHillsImg from '../assets/footer/lush-green-rolling-hills-landscape.png';
import { navigateToSection, SECTION_PATHS } from '../utils/navigation.js';
import { ArrowRight, ArrowUpRight } from './ArrowIcons.jsx';

const EXPLORE_LINKS = [
  { id: 'highlights', label: 'Project Highlights' },
  { id: 'master-plan', label: 'Master Plan' },
  { id: 'plots', label: 'Plot Details' },
  { id: 'gallery', label: 'Gallery' },
];

const COMMUNITY_LINKS = [
  { id: 'amen', label: 'Amenities' },
  { id: 'specs', label: 'Specifications' },
  { id: 'loc', label: 'Location' },
  { id: 'faqs', label: 'FAQs' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#F6F2EA] via-[#F2ECE0] to-[#EAE5D8] text-[#0C2318] border-t border-[#0C2318]/10">
      {/* Top Editorial Directory */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 max-w-[1320px] mx-auto px-5 sm:px-8 pt-16 pb-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href={SECTION_PATHS.home}
              onClick={(e) => navigateToSection(e, 'home')}
              className="inline-flex items-center gap-3.5 no-underline mb-4"
              aria-label="SPB Group — Green Hills"
            >
              <img src={spbLogo} alt="SPB Group" className="h-10 w-auto object-contain block" />
              <span className="w-[1px] h-8 bg-[#C4A464]/50" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="font-serif text-xl leading-none text-[#0C2318]">Green Hills</span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6F36] mt-1.5 leading-none">
                  SPB Group · Hosur
                </span>
              </span>
            </a>

            <p className="font-serif italic text-[16px] leading-snug text-[#2A4A3B] max-w-xs m-0 mb-4">
              Your dream home deserves more than just a piece of land.
            </p>

            <div className="inline-flex items-center gap-2.5 pt-3 border-t border-[#C4A464]/45 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6F36]">
              <span>50 Acres</span>
              <span aria-hidden="true">·</span>
              <span>928 Plots</span>
              <span aria-hidden="true">·</span>
              <span>12 Amenities</span>

            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-[11px] uppercase tracking-[0.2em] text-[#8E6F36] mt-0 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#2A4A3B] list-none p-0 m-0">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={SECTION_PATHS[item.id]}
                    onClick={(e) => navigateToSection(e, item.id)}
                    className="no-underline hover:text-[#0C2318] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-[11px] uppercase tracking-[0.2em] text-[#8E6F36] mt-0 mb-4">
              Community
            </h4>
            <ul className="space-y-2.5 text-sm text-[#2A4A3B] list-none p-0 m-0">
              {COMMUNITY_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={SECTION_PATHS[item.id]}
                    onClick={(e) => navigateToSection(e, item.id)}
                    className="no-underline hover:text-[#0C2318] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project Site & CTA */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h4 className="font-semibold text-[11px] uppercase tracking-[0.2em] text-[#8E6F36] mt-0 mb-4">
              Project Site
            </h4>
            <p className="text-sm text-[#2A4A3B] leading-relaxed m-0 mb-5">
              Gokul Nagar, Naligabetta Agraharam, Hosur, Tamil Nadu 635109.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={SECTION_PATHS.contact}
                onClick={(e) => navigateToSection(e, 'contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#0C2318] hover:bg-[#173B2A] text-[#FCFBF8] text-[10.5px] uppercase tracking-[0.18em] font-semibold no-underline transition-colors"
              >
                <span>Book a Site Visit</span>
                <ArrowRight />
              </a>
              <a
                href="https://maps.app.goo.gl/j8RZSpABM6T2kXae6"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0C2318] hover:text-[#8E6F36] no-underline transition-colors"
              >
                <span>Google Maps</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Signature Layered Wordmark + Rolling Hills Cutout */}
      <div className="relative w-full max-h-[240px] sm:max-h-[360px] lg:max-h-[450px] overflow-hidden select-none">
        <div className="relative w-full -mt-[13%] pointer-events-none">
          <motion.div
            aria-hidden="true"
            initial={{ y: 135, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 1.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute inset-x-0 top-[25%] sm:top-[25.5%] z-10 flex justify-center px-4"
          >
            <span className="font-serif font-semibold tracking-[-0.025em] leading-[0.88] text-[clamp(48px,11.8vw,175px)] text-[#0C2318] whitespace-nowrap">
              Green Hills
            </span>
          </motion.div>

          <motion.img
            src={footerHillsImg}
            alt=""
            aria-hidden="true"
            initial={{ y: 30, opacity: 0.85 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative z-20 w-full h-auto block"
          />
        </div>

        {/* Bottom Copyright Overlay */}
        <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#05110B]/75 via-[#07150F]/35 to-transparent pt-10 pb-4 px-5 text-center text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#FCFBF8]/85">
          © 2026 Green Hills · SPB Group. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
