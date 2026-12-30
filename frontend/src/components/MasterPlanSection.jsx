import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import officialMasterplanImg from '../assets/official-masterplan.png';
import { ArrowRight, ArrowUpRight } from './ArrowIcons.jsx';
import SectionLeaves from './SectionLeaves.jsx';

export default function MasterPlanSection({ onOpenEnquire }) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [modalZoom, setModalZoom] = useState(1);
  const [modalPan, setModalPan] = useState({ x: 0, y: 0 });
  const [modalDragging, setModalDragging] = useState(false);

  const viewportRef = useRef(null);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0, moved: false });

  const modalViewportRef = useRef(null);
  const modalDragRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const showcaseRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start'],
  });
  const blueprintParallaxY = useTransform(scrollYProgress, [0, 1], [-45, 45]);
  const blueprintParallaxScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1.02, 0.97]);

  useEffect(() => {
    if (!lightboxOpen) return;
    setModalZoom(1);
    setModalPan({ x: 0, y: 0 });
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen]);

  function clamp(nextX, nextY, box, z) {
    if (!box || z <= 1) return { x: 0, y: 0 };
    const maxX = ((z - 1) * box.clientWidth) / 2;
    const maxY = ((z - 1) * box.clientHeight) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, nextX)),
      y: Math.max(-maxY, Math.min(maxY, nextY)),
    };
  }

  function applyZoom(nextZoom) {
    const z = Math.max(1, Math.min(4, Number(nextZoom.toFixed(2))));
    setZoom(z);
    setPan((prev) => clamp(prev.x, prev.y, viewportRef.current, z));
  }

  function resetView() {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  function applyModalZoom(nextZoom) {
    const z = Math.max(1, Math.min(4, Number(nextZoom.toFixed(2))));
    setModalZoom(z);
    setModalPan((prev) => clamp(prev.x, prev.y, modalViewportRef.current, z));
  }

  function resetModalView() {
    setModalZoom(1);
    setModalPan({ x: 0, y: 0 });
  }

  return (
    <section id="master-plan" className="relative overflow-hidden bg-[#F6F2EA] px-5 sm:px-8 py-16 sm:py-20">
      <SectionLeaves preset="masterplan-top-left" />
      <SectionLeaves preset="masterplan-bottom-left" />
      <div className="relative z-10 max-w-[1320px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12">
          <div className="max-w-2xl">
            <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E6F36]">
              <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
              <span>The Bigger Picture</span>
            </p>
            <h2 className="m-0 mt-2 mb-3 text-[#0C2318]">
              50 acres. 928 plots. A space planned for living.
            </h2>
            <p className="m-0 text-sm sm:text-[15px] text-[#2A4A3B] leading-relaxed">
              Explore the project layout to understand how the residential spaces, parks,
              recreational amenities and community areas come together within Green Hills.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenEnquire('Explore Master Plan Request — Green Hills')}
            className="inline-flex items-center gap-2 min-h-[44px] px-7 rounded-[2px] bg-[#091B13] hover:bg-[#143526] text-[#F6F2EA] font-semibold text-[11px] uppercase tracking-[0.18em] border border-[#C4A464]/50 cursor-pointer transition-colors self-start sm:self-auto shrink-0"
          >
            <span>Explore Master Plan</span>
            <ArrowRight />
          </button>
        </div>

        {/* Interactive Split Architectural Master Plan Showcase */}
        <div ref={showcaseRef} className="rounded-[3px] overflow-hidden border border-[#0C2318]/20 bg-[#FCFBF8]">
          <div className="px-6 py-4 bg-[#FCFBF8] border-b border-[#0C2318]/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-[2px] bg-[#091B13] text-[#DEC48D] text-[10px] font-semibold uppercase tracking-[0.2em]">
                Official Layout
              </span>
              <span className="hidden sm:inline text-xs text-[#2A4A3B]">
                {zoom > 1
                  ? 'Drag layout to inspect plot numbers · Double-click to reset'
                  : 'Zoom in (+ up to 400%) to inspect every plot number or open Full Screen'}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => applyZoom(zoom - 0.5)}
                disabled={zoom <= 1}
                aria-label="Zoom out master plan"
                className="w-8 h-8 rounded-[2px] bg-[#F6F2EA] border border-[#0C2318]/20 text-[#0C2318] font-semibold text-sm flex items-center justify-center cursor-pointer disabled:opacity-40 hover:border-[#0C2318]"
              >
                −
              </button>
              <span className="min-w-[46px] text-center text-xs font-semibold text-[#0C2318] tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => applyZoom(zoom + 0.5)}
                disabled={zoom >= 4}
                aria-label="Zoom in master plan"
                className="w-8 h-8 rounded-[2px] bg-[#F6F2EA] border border-[#0C2318]/20 text-[#0C2318] font-semibold text-sm flex items-center justify-center cursor-pointer disabled:opacity-40 hover:border-[#0C2318]"
              >
                +
              </button>
              {zoom > 1 && (
                <button
                  type="button"
                  onClick={resetView}
                  className="px-2.5 py-1 rounded-[2px] bg-[#0C2318]/10 text-[#0C2318] text-[11px] font-semibold cursor-pointer hover:bg-[#0C2318]/20"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="ml-2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-[2px] bg-[#091B13] hover:bg-[#143526] text-[#F6F2EA] text-[11px] uppercase tracking-[0.14em] font-semibold cursor-pointer transition-colors"
              >
                <span>Full Screen</span>
                <ArrowUpRight className="w-3 h-3 shrink-0" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left: Framed Drafting Blueprint Mat */}
            <div
              ref={viewportRef}
              onMouseDown={(e) => {
                if (zoom <= 1) return;
                setDragging(true);
                dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y, moved: false };
              }}
              onMouseMove={(e) => {
                if (!dragging || zoom <= 1) return;
                const dx = e.clientX - dragStartRef.current.x;
                const dy = e.clientY - dragStartRef.current.y;
                if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragStartRef.current.moved = true;
                setPan(clamp(dragStartRef.current.panX + dx, dragStartRef.current.panY + dy, viewportRef.current, zoom));
              }}
              onMouseUp={() => setDragging(false)}
              onMouseLeave={() => setDragging(false)}
              onTouchStart={(e) => {
                if (zoom <= 1 || !e.touches[0]) return;
                setDragging(true);
                dragStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, panX: pan.x, panY: pan.y, moved: false };
              }}
              onTouchMove={(e) => {
                if (!dragging || zoom <= 1 || !e.touches[0]) return;
                const dx = e.touches[0].clientX - dragStartRef.current.x;
                const dy = e.touches[0].clientY - dragStartRef.current.y;
                if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragStartRef.current.moved = true;
                setPan(clamp(dragStartRef.current.panX + dx, dragStartRef.current.panY + dy, viewportRef.current, zoom));
              }}
              onTouchEnd={() => setDragging(false)}
              onDoubleClick={() => (zoom > 1 ? resetView() : applyZoom(2.5))}
              onClick={() => {
                if (zoom === 1 && !dragStartRef.current.moved) {
                  setLightboxOpen(true);
                }
              }}
              className={`lg:col-span-7 relative overflow-hidden select-none bg-[#ECE6DA] flex items-center justify-center p-4 sm:p-8 ${zoom > 1
                ? dragging
                  ? 'cursor-grabbing'
                  : 'cursor-grab'
                : 'cursor-zoom-in'
                }`}
            >
              <motion.div
                style={zoom === 1 ? { y: blueprintParallaxY, scale: blueprintParallaxScale } : undefined}
                className="aspect-[4764/6736] h-[440px] sm:h-[560px] max-w-full rounded-[2px] bg-white border border-[#0C2318]/15 shadow-[0_12px_36px_rgba(12,35,24,0.08)] flex items-center justify-center overflow-hidden p-2 will-change-transform"
              >
                <img
                  src={officialMasterplanImg}
                  alt="Green Hills Official 928 Plots Master Plan"
                  draggable={false}
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    transformOrigin: 'center center',
                    transition: dragging ? 'none' : 'transform 180ms ease-out',
                  }}
                  className="w-full h-full object-contain block pointer-events-none"
                />
              </motion.div>
            </div>

            {/* Right: Architectural Master Plan Key & Actions */}
            <div className="lg:col-span-5 relative overflow-hidden bg-[#091B13] text-[#F6F2EA] p-8 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#C4A464]/30">
              <SectionLeaves preset="masterplan-key-bottom-right" />
              <div className="relative z-10">
                <p className="m-0 inline-flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#DEC48D]">
                  <span className="w-5 h-[1px] bg-[#C4A464]" aria-hidden="true" />
                  <span>Master Layout Key</span>
                </p>
                <h3 className="font-serif font-normal text-3xl text-[#FCFBF8] m-0 mt-3 mb-3">
                  Green Hills Master Plan
                </h3>
                <p className="m-0 text-sm text-[#D6D3CB] leading-relaxed mb-8">
                  Explore how the residential blocks, landscaped parks, internal avenues &amp; central
                  clubhouse connect harmoniously across the 50-acre layout.
                </p>

                <div className="space-y-3.5 border-t border-[#C4A464]/20 pt-6">
                  <div className="flex items-start justify-between gap-3 text-xs">
                    <span className="uppercase tracking-wider text-[#DEC48D]/80">Planned Categories</span>
                    <span className="font-medium text-[#FCFBF8] text-right">Regular, ODD, Cross &amp; EWS</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 text-xs border-t border-[#C4A464]/15 pt-3.5">
                    <span className="uppercase tracking-wider text-[#DEC48D]/80">Community Core</span>
                    <span className="font-medium text-[#FCFBF8] text-right">Clubhouse &amp; Pool Deck</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 text-xs border-t border-[#C4A464]/15 pt-3.5">
                    <span className="uppercase tracking-wider text-[#DEC48D]/80">Green Coverage</span>
                    <span className="font-medium text-[#FCFBF8] text-right">Parks, Trails &amp; Plantation</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 text-xs border-t border-[#C4A464]/15 pt-3.5">
                    <span className="uppercase tracking-wider text-[#DEC48D]/80">Location</span>
                    <span className="font-medium text-[#FCFBF8] text-right">Gokul Nagar, Hosur</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-[#C4A464]/20 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[2px] bg-[#C4A464] hover:bg-[#d1b479] text-[#07150F] text-[11px] uppercase tracking-[0.18em] font-semibold cursor-pointer border-0 transition-colors"
                >
                  <span>Inspect Plot Numbers in Full Screen</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </button>
                <p className="m-0 text-[11px] text-center text-[#D6D3CB]/70">
                  Tip: Double-click the map to zoom 2.5× or tap Full Screen
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Green Hills Master Layout"
          >
            {/* Lightbox Top Controls */}
            <div
              className="w-full max-w-5xl flex items-center justify-between gap-3 mb-3 px-2"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-1.5 bg-[#091B13] border border-[#C4A464]/40 rounded-[2px] px-2.5 py-1.5 shadow-md">
                <button
                  type="button"
                  onClick={() => applyModalZoom(modalZoom - 0.5)}
                  disabled={modalZoom <= 1}
                  className="w-7 h-7 rounded-[2px] bg-[#0F271C] border border-[#C4A464]/35 text-[#DEC48D] font-bold text-sm flex items-center justify-center cursor-pointer disabled:opacity-40 hover:border-[#C4A464]"
                >
                  −
                </button>
                <span className="min-w-[44px] text-center text-xs font-semibold text-[#FCFBF8] tabular-nums">
                  {Math.round(modalZoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => applyModalZoom(modalZoom + 0.5)}
                  disabled={modalZoom >= 4}
                  className="w-7 h-7 rounded-[2px] bg-[#0F271C] border border-[#C4A464]/35 text-[#DEC48D] font-bold text-sm flex items-center justify-center cursor-pointer disabled:opacity-40 hover:border-[#C4A464]"
                >
                  +
                </button>
                {modalZoom > 1 && (
                  <button
                    type="button"
                    onClick={resetModalView}
                    className="px-2.5 py-1 rounded-[2px] bg-[#C4A464] text-[#07150F] text-[10.5px] uppercase tracking-wider font-semibold cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="w-10 h-10 rounded-[2px] bg-[#091B13] border border-[#C4A464]/45 hover:bg-[#C4A464] text-[#DEC48D] hover:text-[#07150F] text-xl leading-none flex items-center justify-center shadow-lg cursor-pointer transition-colors"
                aria-label="Close preview"
              >
                ×
              </button>
            </div>

            <div
              ref={modalViewportRef}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => {
                if (modalZoom <= 1) return;
                setModalDragging(true);
                modalDragRef.current = { x: e.clientX, y: e.clientY, panX: modalPan.x, panY: modalPan.y };
              }}
              onMouseMove={(e) => {
                if (!modalDragging || modalZoom <= 1) return;
                const dx = e.clientX - modalDragRef.current.x;
                const dy = e.clientY - modalDragRef.current.y;
                setModalPan(clamp(modalDragRef.current.panX + dx, modalDragRef.current.panY + dy, modalViewportRef.current, modalZoom));
              }}
              onMouseUp={() => setModalDragging(false)}
              onMouseLeave={() => setModalDragging(false)}
              onDoubleClick={() => (modalZoom > 1 ? resetModalView() : applyModalZoom(2.5))}
              className={`w-full max-w-5xl h-[82vh] rounded-[3px] border border-[#C4A464]/40 overflow-hidden bg-white shadow-2xl flex items-center justify-center select-none ${modalZoom > 1 ? (modalDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
                }`}
            >
              <img
                src={officialMasterplanImg}
                alt="Green Hills Official 928 Plots Master Plan"
                draggable={false}
                style={{
                  transform: `translate3d(${modalPan.x}px, ${modalPan.y}px, 0) scale(${modalZoom})`,
                  transformOrigin: 'center center',
                  transition: modalDragging ? 'none' : 'transform 180ms ease-out',
                }}
                className="max-h-full w-auto max-w-full object-contain block pointer-events-none"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
