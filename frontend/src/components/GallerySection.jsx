import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gateRenderAngled from '../assets/gate-render-2.jpg';
import { ArrowLeft, ArrowRight, ArrowUpRight } from './ArrowIcons.jsx';
import SectionLeaves from './SectionLeaves.jsx';
import clubhouseExterior from '../assets/clubhouse-exterior.jpg';
import twilightClubhouseImg from '../assets/Twilight Clubhouse Amidst Planned Greenways.jpg.jpeg';
import clubhouseCafe from '../assets/clubhouse-cafe.jpg';
import clubhouseEntrance from '../assets/clubhouse-entrance.jpg';
import clubhouseTerrace from '../assets/clubhouse-terrace.jpg';
import parkCornerImg from '../assets/park-corner-plots.jpg';
import avenuePlotsImg from '../assets/avenue-plots.jpg';

const SLIDES = [
  {
    id: 'overall-view',
    title: 'Green Hills – Grand Entrance & Project View',
    subtitle: 'Signature arrival gateway welcoming residents into a calm, green community.',
    src: gateRenderAngled,
    tag: 'Grand Entrance',
  },
  {
    id: 'clubhouse-games',
    title: 'Central Clubhouse & Indoor Games',
    subtitle: 'Dedicated central clubhouse with leisure spaces, terrace lounge and pool deck.',
    src: clubhouseExterior,
    tag: '1 Clubhouse',
  },
  {
    id: 'twilight-clubhouse',
    title: 'Twilight Clubhouse & Planned Greenways',
    subtitle: 'Illuminated central clubhouse, grand entrance and tree-lined avenues at dusk.',
    src: twilightClubhouseImg,
    tag: 'Twilight View',
  },
  {
    id: 'clubhouse-cafe',
    title: 'Outdoor Café & Rooftop Court',
    subtitle: 'Shaded outdoor community patio beneath the multi-level clubhouse and rooftop court.',
    src: clubhouseCafe,
    tag: 'Social & Active',
  },
  {
    id: 'clubhouse-entrance',
    title: 'Clubhouse Grand Entrance',
    subtitle: 'Double-height timber-clad arrival lobby welcoming residents to the central clubhouse.',
    src: clubhouseEntrance,
    tag: 'Clubhouse Portal',
  },
  {
    id: 'clubhouse-terrace',
    title: 'Terrace Lounge & Fitness Studio',
    subtitle: 'Multi-level recreational spaces overlooking landscaped gardens and open greens.',
    src: clubhouseTerrace,
    tag: 'Terrace & Lounge',
  },
  {
    id: 'landscaped-parks',
    title: 'Landscaped Parks and Green Spaces',
    subtitle: 'Open green parks, pergola seating, and recreational spaces for everyday living.',
    src: parkCornerImg,
    tag: 'Parks & Open Spaces',
  },
  {
    id: 'avenue-plots',
    title: 'Tree-Lined Avenue Plots',
    subtitle: 'Wide internal roads bordered by landscaped avenues and shaded walking paths.',
    src: avenuePlotsImg,
    tag: 'Avenues & Trails',
  },
];

function formatTitleText(text) {
  if (!text.includes('&')) return text;
  const parts = text.split('&');
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <span className="font-sans font-normal text-[0.85em]">&amp;</span>
      )}
    </React.Fragment>
  ));
}

function getCircularOffset(index, activeIndex, total) {
  let diff = (index - activeIndex + total) % total;
  if (diff > total / 2) diff -= total;
  return diff;
}

export default function GallerySection() {
  const [activeIdx, setActiveIdx] = useState(1);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const touchStartX = useRef(null);
  const lightboxTouchStartX = useRef(null);

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const goNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goLightboxPrev = useCallback(() => {
    setLightboxIdx((prev) => {
      if (prev === null) return null;
      const next = (prev - 1 + SLIDES.length) % SLIDES.length;
      setActiveIdx(next);
      return next;
    });
  }, []);

  const goLightboxNext = useCallback(() => {
    setLightboxIdx((prev) => {
      if (prev === null) return null;
      const next = (prev + 1) % SLIDES.length;
      setActiveIdx(next);
      return next;
    });
  }, []);


  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % SLIDES.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx]);

  function handleTouchStart(e) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }




  function handleTouchEnd(e) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  }

  function handleLightboxTouchStart(e) {
    lightboxTouchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleLightboxTouchEnd(e) {
    if (lightboxTouchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? lightboxTouchStartX.current;
    const delta = endX - lightboxTouchStartX.current;
    lightboxTouchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goLightboxNext();
      else goLightboxPrev();
    }
  }

  const zoomSlide = lightboxIdx !== null ? SLIDES[lightboxIdx] : null;

  return (
    <section id="gallery" className="relative overflow-hidden bg-[#091B13] text-[#F6F2EA] px-5 sm:px-8 py-20 sm:py-24 border-y border-[#C4A464]/20">
      <SectionLeaves preset="gallery-bottom-left" />
      <div className="relative z-10 max-w-[1320px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-12">
          <div className="max-w-2xl">
            <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#DEC48D]">
              <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
              <span>A Visual Walkthrough</span>
            </p>
            <h2 className="m-0 mt-2 mb-3 text-[#FCFBF8]">Get a feel for Green Hills.</h2>
            <p className="m-0 text-sm sm:text-[15px] text-[#D6D3CB] leading-relaxed">
              Explore the Green Hills project gallery to discover the grand entrance, central
              clubhouse, poolside leisure deck, landscaped parks and planned lifestyle spaces.
            </p>
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#DEC48D]/85 shrink-0">
            Use arrows or click side views · Tap center to zoom
          </span>
        </div>

        {/* Center-Focus Coverflow Gallery Wall */}
        <div
          className="relative h-[340px] sm:h-[440px] lg:h-[490px] overflow-hidden select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {SLIDES.map((slide, idx) => {
            const offset = getCircularOffset(idx, activeIdx, SLIDES.length);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const isAdjacent = abs === 1;
            const isVisible = abs <= 2;

            const translateX =
              offset === 0
                ? '0%'
                : offset === -1
                  ? '-64%'
                  : offset === 1
                    ? '64%'
                    : offset < 0
                      ? '-115%'
                      : '115%';

            const scale = isCenter ? 1 : isAdjacent ? 0.78 : 0.62;
            const opacity = isCenter ? 1 : isAdjacent ? 0.55 : 0;
            const zIndex = isCenter ? 30 : isAdjacent ? 20 : 10;

            return (
              <button
                key={slide.id}
                type="button"
                aria-label={isCenter ? `Expand ${slide.title}` : `View ${slide.title}`}
                aria-hidden={!isVisible}
                tabIndex={isCenter || isAdjacent ? 0 : -1}
                onClick={() => {
                  if (isCenter) setLightboxIdx(idx);
                  else setActiveIdx(idx);
                }}
                style={{
                  transform: `translate(-50%, -50%) translateX(${translateX}) scale(${scale})`,
                  opacity,
                  zIndex,
                  transition:
                    'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease',
                }}
                className={`group absolute top-1/2 left-1/2 w-[80%] sm:w-[64%] md:w-[60%] max-w-[740px] h-[290px] sm:h-[390px] lg:h-[450px] rounded-[3px] overflow-hidden p-0 text-left border ${isCenter
                  ? 'border-[#C4A464]/60 shadow-[0_32px_72px_rgba(0,0,0,0.55)] cursor-zoom-in'
                  : isAdjacent
                    ? 'border-[#C4A464]/20 cursor-pointer hover:opacity-85'
                    : 'border-transparent pointer-events-none'
                  }`}
              >
                <img
                  src={slide.src}
                  alt={slide.title}
                  className={`w-full h-full object-cover transition-transform duration-700 ${isCenter ? 'group-hover:scale-105' : 'brightness-75 group-hover:brightness-95'
                    }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${isCenter
                    ? 'bg-gradient-to-t from-[#07150F]/90 via-[#07150F]/25 to-transparent'
                    : 'bg-gradient-to-t from-[#07150F]/80 via-[#07150F]/30 to-[#07150F]/20'
                    }`}
                />

                {isCenter && (
                  <div className="absolute inset-x-6 sm:inset-x-8 bottom-6 text-white flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#DEC48D] mb-2">
                        {slide.tag}
                      </span>
                      <h3 className="font-serif font-normal text-2xl sm:text-3xl m-0 leading-tight text-[#FCFBF8]">
                        {formatTitleText(slide.title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#D6D3CB] mt-1.5 m-0 line-clamp-2">
                        {slide.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 w-10 h-10 rounded-[2px] bg-[#C4A464] text-[#07150F] flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                )}
              </button>
            );
          })}

          {/* Sharp Architectural Prev / Next Controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous gallery image"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-[2px] bg-[#07150F]/85 hover:bg-[#C4A464] text-[#F6F2EA] hover:text-[#07150F] border border-[#C4A464]/50 flex items-center justify-center cursor-pointer transition-colors"
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next gallery image"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-[2px] bg-[#07150F]/85 hover:bg-[#C4A464] text-[#F6F2EA] hover:text-[#07150F] border border-[#C4A464]/50 flex items-center justify-center cursor-pointer transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Thumbnail Strip & Controls */}
        <div className="mt-8 pt-6 border-t border-[#C4A464]/20 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div
            className="flex items-center gap-2.5 overflow-x-auto py-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Gallery thumbnails"
          >
            {SLIDES.map((slide, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Select ${slide.title}`}
                  className={`relative shrink-0 w-16 h-11 sm:w-20 sm:h-14 rounded-[2px] overflow-hidden border transition-all duration-300 cursor-pointer p-0 ${
                    active
                      ? 'border-[#C4A464] ring-1 ring-[#C4A464]/70 opacity-100'
                      : 'border-[#C4A464]/20 opacity-50 hover:opacity-90'
                  }`}
                >
                  <img
                    src={slide.src}
                    alt={slide.tag}
                    className="w-full h-full object-cover block"
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DEC48D]">
              {String(activeIdx + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="px-4 py-2 rounded-[2px] bg-transparent hover:bg-white/10 border border-[#C4A464]/45 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#F6F2EA] cursor-pointer transition-colors"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="px-4 py-2 rounded-[2px] bg-[#C4A464] hover:bg-[#d1b479] border border-[#C4A464] text-[11px] uppercase tracking-[0.16em] font-semibold text-[#07150F] cursor-pointer transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {zoomSlide &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={zoomSlide.title}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="fixed top-5 right-6 z-10 w-10 h-10 rounded-[2px] bg-[#091B13] border border-[#C4A464]/50 hover:bg-[#C4A464] text-[#DEC48D] hover:text-[#07150F] text-xl leading-none flex items-center justify-center shadow-lg cursor-pointer transition-colors"
              aria-label="Close image preview"
            >
              ×
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goLightboxPrev();
              }}
              aria-label="Previous image in lightbox"
              className="fixed left-4 sm:left-7 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-[2px] bg-[#091B13]/90 hover:bg-[#C4A464] border border-[#C4A464]/50 text-[#F6F2EA] hover:text-[#07150F] flex items-center justify-center shadow-lg cursor-pointer transition-colors"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goLightboxNext();
              }}
              aria-label="Next image in lightbox"
              className="fixed right-4 sm:right-7 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-[2px] bg-[#091B13]/90 hover:bg-[#C4A464] border border-[#C4A464]/50 text-[#F6F2EA] hover:text-[#07150F] flex items-center justify-center shadow-lg cursor-pointer transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <div
              className="max-w-5xl w-full max-h-[92vh] rounded-[3px] border border-[#C4A464]/45 overflow-hidden bg-[#07150F] shadow-2xl flex flex-col select-none"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleLightboxTouchStart}
              onTouchEnd={handleLightboxTouchEnd}
            >
              <img
                src={zoomSlide.src}
                alt={zoomSlide.title}
                className="max-h-[65vh] w-auto max-w-full object-contain block mx-auto"
              />
              <div className="p-4 sm:px-6 bg-[#091B13] border-t border-[#C4A464]/25 text-[#FCFBF8] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-serif font-normal text-lg truncate">
                    {formatTitleText(zoomSlide.title)}
                  </div>
                  <div className="text-xs text-[#D6D3CB] truncate">{zoomSlide.subtitle}</div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#DEC48D]/85 tabular-nums">
                    {String(lightboxIdx + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
                  </span>
                  <span className="px-3 py-1 rounded-[2px] border border-[#C4A464]/45 bg-[#07150F] text-[#DEC48D] text-[10.5px] uppercase tracking-[0.18em] font-semibold">
                    {zoomSlide.tag}
                  </span>
                </div>
              </div>
              <div className="px-4 sm:px-6 py-3 bg-[#07150F] border-t border-[#C4A464]/20 flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {SLIDES.map((slide, idx) => {
                  const active = idx === lightboxIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => {
                        setLightboxIdx(idx);
                        setActiveIdx(idx);
                      }}
                      aria-label={`View ${slide.title}`}
                      className={`shrink-0 w-14 h-10 sm:w-16 sm:h-11 rounded-[2px] overflow-hidden border transition-all duration-200 cursor-pointer p-0 ${
                        active
                          ? 'border-[#C4A464] ring-1 ring-[#C4A464]/60 opacity-100'
                          : 'border-[#C4A464]/20 opacity-45 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt={slide.tag}
                        className="w-full h-full object-cover block"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
