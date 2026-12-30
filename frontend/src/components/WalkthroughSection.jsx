import React, { useEffect, useRef, useState } from 'react';
import twilightClubhouseImg from '../assets/Twilight Clubhouse Amidst Planned Greenways.jpg.jpeg';
import { ArrowUpRight } from './ArrowIcons.jsx';
import SectionLeaves from './SectionLeaves.jsx';

export default function WalkthroughSection() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.playbackRate = 2;
    }
  }, []);

  function togglePlay() {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.playbackRate = 2;
      vid.play().catch(() => { });
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  }

  function openFullscreen() {
    const vid = videoRef.current;
    if (vid && vid.requestFullscreen) {
      vid.requestFullscreen().catch(() => { });
    }
  }

  return (
    <section id="walkthrough" className="relative overflow-hidden bg-[#07150F] text-[#F6F2EA] py-20 sm:py-24 border-y border-[#C4A464]/20">
      <SectionLeaves preset="walkthrough-bottom-left" />
      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div>
          <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#DEC48D]">
            <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
            <span>3D Project Walkthrough</span>
          </p>
          <h2 className="m-0 mt-2 text-[#FCFBF8]">Green Hills in motion.</h2>
        </div>

        <button
          type="button"
          onClick={openFullscreen}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-transparent hover:bg-[#C4A464] text-[#DEC48D] hover:text-[#07150F] text-[11px] uppercase tracking-[0.18em] font-semibold cursor-pointer border border-[#C4A464]/55 shrink-0 transition-colors self-start sm:self-auto"
        >
          <span>Full Screen</span>
          <ArrowUpRight />
        </button>
      </div>

      {/* Widescreen Architectural Cinema Frame */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="relative rounded-[3px] overflow-hidden bg-[#040B08] border border-[#C4A464]/30">
          <div className="relative overflow-hidden bg-[#040B08]">
            <video
              ref={videoRef}
              src="/walkthrough.mp4"
              poster={twilightClubhouseImg}
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => {
                e.currentTarget.playbackRate = 2;
              }}
              onPlay={(e) => {
                e.currentTarget.playbackRate = 2;
                setPaused(false);
              }}
              onPause={() => setPaused(true)}
              onClick={togglePlay}
              className="relative z-10 w-full max-h-[640px] aspect-video object-cover block mx-auto cursor-pointer"
            />

            {paused && (
              <div
                onClick={togglePlay}
                className="absolute inset-0 z-10 bg-gradient-to-t from-[#07150F]/80 via-[#07150F]/20 to-transparent pointer-events-none"
              />
            )}

            <button
              type="button"
              onClick={togglePlay}
              aria-label={paused ? 'Play walkthrough video' : 'Pause walkthrough video'}
              className="absolute bottom-5 right-5 z-20 px-4 py-2 rounded-[2px] bg-[#07150F]/85 hover:bg-[#C4A464] text-[#F6F2EA] hover:text-[#07150F] border border-[#C4A464]/50 text-[10.5px] uppercase tracking-[0.18em] font-semibold cursor-pointer backdrop-blur-sm transition-colors"
            >
              {paused ? '▶ Play Film' : '❚❚ Pause'}
            </button>

            {paused && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play walkthrough video"
                className="absolute inset-0 z-20 m-auto w-16 h-16 rounded-[2px] bg-[#C4A464] hover:bg-[#d1b479] text-[#07150F] border-0 text-xl flex items-center justify-center shadow-2xl cursor-pointer transition-colors"
              >
                ▶
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

