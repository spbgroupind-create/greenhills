import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gateRenderWide from '../assets/gate-render-1.jpg';
import clubhouseExterior from '../assets/clubhouse-exterior.jpg';
import heroEstateImg from '../assets/Twilight Clubhouse Amidst Planned Greenways.jpg.jpeg';
import { navigateToSection, SECTION_PATHS } from '../utils/navigation.js';
import { ArrowRight } from './ArrowIcons.jsx';

const HERO_SLIDES = [
  { id: 'entrance', label: 'Grand Entrance', image: gateRenderWide },
  { id: 'clubhouse', label: 'Central Clubhouse', image: clubhouseExterior },
  { id: 'estate', label: '50-Acre Estate View', image: heroEstateImg },
];

const HERO_LEDGER = [
  { label: 'Project Extent', value: '50 Acres' },
  { label: 'Total Inventory', value: '928 Plots' },
  { label: 'Community Core', value: '1 Clubhouse' },
  { label: 'Lifestyle Spaces', value: '12 Amenities' },
];

export default function HeroSection({ onOpenEnquire, introDone = true }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const bgParallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const textParallaxOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.28]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: Number((-nx * 10).toFixed(1)), y: Number((-ny * 8).toFixed(1)) });
  }

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#091B13] pt-20 sm:pt-24"
    >
      {/* Full-Bleed Edge-to-Edge Architectural Slideshow with Scroll Parallax */}
      <motion.div
        style={{ y: bgParallaxY, scale: bgParallaxScale }}
        className="absolute inset-0 pointer-events-none overflow-hidden will-change-transform"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = activeIdx === idx;
          return (
            <div
              key={slide.id}
              style={{
                transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
                transition: 'opacity 1100ms ease-in-out, transform 400ms ease-out',
              }}
              className={`absolute inset-0 ${isActive ? 'opacity-100' : 'opacity-0'}`}
            >
              <img
                src={slide.image}
                alt={slide.label}
                style={{
                  transform: isActive ? 'scale(1.08)' : 'scale(1.02)',
                  transition: 'transform 6500ms ease-out',
                }}
                className="w-full h-full object-cover object-center"
              />
            </div>
          );
        })}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,20,13,0.9) 0%, rgba(7,24,16,0.72) 40%, rgba(7,24,16,0.25) 68%, rgba(7,24,16,0) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(0deg, rgba(6,20,13,0.45) 0%, rgba(6,20,13,0.18) 25%, rgba(6,20,13,0) 50%)',
          }}
        />
      </motion.div>

      {/* Editorial Left Architectural Title Block */}
      <motion.div
        style={{ y: textParallaxY, opacity: textParallaxOpacity }}
        className="relative z-10 w-full px-5 sm:px-8 my-auto py-5 sm:py-7 will-change-transform"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-3xl text-[#F6F2EA]">
            <motion.p
              initial={false}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.75, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="m-0 mb-3 sm:mb-4 inline-flex items-center gap-3 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#DEC48D]"
            >
              <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
              <span>50 Acres · 928 Residential Plots · Gokul Nagar, Hosur</span>
            </motion.p>

            <motion.h1
              initial={false}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              style={{ textShadow: '0 8px 30px rgba(0,0,0,0.4)' }}
              className="font-serif font-normal text-[clamp(46px,6.2vw,88px)] leading-[0.96] text-[#FCFBF8] m-0 tracking-[-0.025em]"
            >
              Green Hills
            </motion.h1>

            <motion.p
              initial={false}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              style={{ textShadow: '0 3px 16px rgba(0,0,0,0.45)' }}
              className="mt-3 mb-0 font-serif italic font-normal text-lg sm:text-[22px] lg:text-[24px] leading-snug text-[#DEC48D] max-w-2xl"
            >
              Your Dream Home Deserves More Than Just a Piece of Land.
            </motion.p>

            <motion.div
              initial={false}
              animate={introDone ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="origin-left my-4 sm:my-5 h-[1px] w-20 bg-[#C4A464]/75"
              aria-hidden="true"
            />

            <motion.p
              initial={false}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.8, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-0 text-[12.5px] sm:text-[13.5px] font-medium text-[#FCFBF8]/90 leading-relaxed max-w-lg"
              style={{ textShadow: '0 1px 10px rgba(0,0,0,0.5)' }}
            >
              Finding the right plot is the first step towards building the life you&apos;ve always
              imagined. Explore thoughtfully planned residential plots in a calm, green setting
              designed around space, comfort and community living.
            </motion.p>

            <motion.div
              initial={false}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-7 flex flex-wrap sm:flex-nowrap items-center gap-3"
            >
              <a
                href={SECTION_PATHS['master-plan']}
                onClick={(e) => navigateToSection(e, 'master-plan')}
                className="inline-flex items-center gap-2.5 whitespace-nowrap px-5 sm:px-6 py-3 rounded-[2px] bg-[#C4A464] hover:bg-[#d1b479] hover:-translate-y-0.5 text-[#07150F] font-semibold text-[11px] uppercase tracking-[0.16em] no-underline transition-all shadow-[0_6px_20px_rgba(0,0,0,0.24)]"
              >
                <span>Explore Master Plan</span>
                <ArrowRight />
              </a>
              <button
                type="button"
                onClick={() => onOpenEnquire('Brochure Request — Green Hills')}
                className="inline-flex items-center gap-2 whitespace-nowrap px-5 sm:px-6 py-3 rounded-[2px] bg-[#FCFBF8] hover:bg-white hover:-translate-y-0.5 text-[#0C2318] font-semibold text-[11px] uppercase tracking-[0.16em] cursor-pointer border-0 transition-all shadow-[0_6px_20px_rgba(0,0,0,0.2)]"
              >
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
                </svg>
                <span>Download Brochure</span>
              </button>
              <a
                href={SECTION_PATHS.contact}
                onClick={(e) => navigateToSection(e, 'contact')}
                className="inline-flex items-center whitespace-nowrap px-5 sm:px-6 py-3 rounded-[2px] bg-[#091B13]/60 hover:bg-[#C4A464]/20 hover:-translate-y-0.5 backdrop-blur-sm border border-[#C4A464]/60 text-[#FCFBF8] font-semibold text-[11px] uppercase tracking-[0.16em] no-underline transition-all"
              >
                Book a Site Visit
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Edge-to-Edge Architectural Ledger & Slide Selector */}
      <div className="relative z-10 border-t border-[#F6F2EA]/20 bg-[#091B13]/35 backdrop-blur-md">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-3.5 sm:py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 lg:gap-8 flex-1">
            {HERO_LEDGER.map((item, idx) => (
              <div
                key={item.label}
                className={idx > 0 ? 'sm:border-l sm:border-[#C4A464]/20 sm:pl-6 lg:pl-7' : ''}
              >
                <div className="text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DEC48D]/90 mb-0.5">
                  {item.label}
                </div>
                <div className="font-serif font-normal text-lg sm:text-2xl text-[#FCFBF8] leading-tight">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0 border-t border-[#C4A464]/15 pt-3 lg:border-t-0 lg:pt-0">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DEC48D]/90">
              {String(activeIdx + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')} · {HERO_SLIDES[activeIdx].label}
            </span>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => {
                const active = activeIdx === idx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`View ${slide.label}`}
                    className={`h-[3px] cursor-pointer border-0 transition-all duration-300 ${active ? 'w-9 bg-[#C4A464]' : 'w-4 bg-[#F6F2EA]/35 hover:bg-[#F6F2EA]/65'
                      }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
