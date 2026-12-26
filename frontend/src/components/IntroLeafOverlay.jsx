import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import LeafSvg from './LeafSvg.jsx';

const FLOATING_LEAVES = [
  // Large foreground blurred leaves (matching natural depth-of-field reference)
  {
    id: 'fg-bottom-left',
    size: 210,
    variant: 'fresh',
    blur: 2.2,
    initX: '-18vw',
    initY: '36vh',
    midX: '-28vw',
    midY: '26vh',
    exitX: '-42vw',
    exitY: '42vh',
    initRotate: -32,
    midRotate: -18,
    delay: 0.05,
  },
  {
    id: 'fg-top-right',
    size: 165,
    variant: 'sunlit',
    blur: 1.8,
    initX: '34vw',
    initY: '-34vh',
    midX: '27vw',
    midY: '-24vh',
    exitX: '44vw',
    exitY: '-42vh',
    initRotate: -16,
    midRotate: 4,
    delay: 0.1,
  },
  // Midground crisp leaves
  {
    id: 'mid-left',
    size: 112,
    variant: 'deep',
    blur: 0,
    flip: true,
    initX: '-40vw',
    initY: '-18vh',
    midX: '-27vw',
    midY: '-9vh',
    exitX: '-46vw',
    exitY: '-26vh',
    initRotate: 14,
    midRotate: 28,
    delay: 0.12,
  },
  {
    id: 'mid-right',
    size: 98,
    variant: 'fresh',
    blur: 0,
    flip: true,
    initX: '42vw',
    initY: '20vh',
    midX: '28vw',
    midY: '13vh',
    exitX: '46vw',
    exitY: '26vh',
    initRotate: -26,
    midRotate: -10,
    delay: 0.16,
  },
  {
    id: 'top-center-left',
    size: 62,
    variant: 'sunlit',
    blur: 0.4,
    initX: '-16vw',
    initY: '-38vh',
    midX: '-6vw',
    midY: '-24vh',
    exitX: '-14vw',
    exitY: '-46vh',
    initRotate: 52,
    midRotate: 74,
    delay: 0.18,
  },
  {
    id: 'bottom-center-left',
    size: 68,
    variant: 'fresh',
    blur: 0,
    initX: '-26vw',
    initY: '24vh',
    midX: '-16vw',
    midY: '12vh',
    exitX: '-34vw',
    exitY: '32vh',
    initRotate: -12,
    midRotate: 8,
    delay: 0.22,
  },
  // Small drifting accent leaves
  {
    id: 'tiny-1',
    size: 34,
    variant: 'sunlit',
    blur: 0.3,
    initX: '-24vw',
    initY: '-42vh',
    midX: '-18vw',
    midY: '-30vh',
    exitX: '-28vw',
    exitY: '-48vh',
    initRotate: 42,
    midRotate: 64,
    delay: 0.2,
  },
  {
    id: 'tiny-2',
    size: 40,
    variant: 'fresh',
    blur: 0.2,
    initX: '24vw',
    initY: '-12vh',
    midX: '22vw',
    midY: '-6vh',
    exitX: '40vw',
    exitY: '-16vh',
    initRotate: 8,
    midRotate: 26,
    delay: 0.26,
  },
  {
    id: 'tiny-3',
    size: 36,
    variant: 'deep',
    blur: 0.4,
    initX: '4vw',
    initY: '18vh',
    midX: '6vw',
    midY: '8vh',
    exitX: '14vw',
    exitY: '-20vh',
    initRotate: -18,
    midRotate: 12,
    delay: 0.28,
  },
  {
    id: 'tiny-4',
    size: 38,
    variant: 'sunlit',
    blur: 0.2,
    initX: '18vw',
    initY: '36vh',
    midX: '14vw',
    midY: '24vh',
    exitX: '26vw',
    exitY: '42vh',
    initRotate: 66,
    midRotate: 88,
    delay: 0.24,
  },
];

const BRAND_WORDS = ['Green', 'Hills'];

export default function IntroLeafOverlay({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2200);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setVisible(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReduced, onComplete]);

  function handleDismiss() {
    setVisible(false);
  }

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {visible && (
        <motion.div
          key="greenhills-leaf-intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={handleDismiss}
          role="dialog"
          aria-label="Green Hills welcome animation"
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden cursor-pointer select-none"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #FCFBF8 0%, #F6F2EA 58%, #E9E1D2 100%)',
          }}
        >
          {/* Soft Breathing Sunlit Mist */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: [0.85, 1.12, 1.05], opacity: [0, 0.45, 0.25] }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="absolute w-[520px] h-[520px] rounded-full bg-[#C4A464]/20 blur-[95px] pointer-events-none"
          />

          {/* Floating Organic Leaves */}
          {FLOATING_LEAVES.map((leaf, idx) => (
            <motion.div
              key={leaf.id}
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              initial={{
                x: leaf.initX,
                y: leaf.initY,
                rotate: leaf.initRotate,
                scale: 0.65,
                opacity: 0,
              }}
              animate={{
                x: leaf.midX,
                y: leaf.midY,
                rotate: [leaf.initRotate, leaf.midRotate, leaf.midRotate - 6],
                scale: 1,
                opacity: [0, 1, 0.96],
              }}
              exit={{
                x: leaf.exitX,
                y: leaf.exitY,
                rotate: leaf.midRotate + 22,
                scale: 1.08,
                opacity: 0,
                transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] },
              }}
              transition={{
                duration: 2.6,
                delay: leaf.delay + idx * 0.025,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <LeafSvg
                size={leaf.size}
                variant={leaf.variant}
                blur={leaf.blur}
                flip={leaf.flip}
              />
            </motion.div>
          ))}

          {/* Center Brand Reveal */}
          <motion.div
            className="relative z-10 text-center px-6"
            exit={{
              scale: 1.06,
              opacity: 0,
              y: -14,
              transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-[2px] border border-[#C4A464]/50 bg-[#0C2318] text-[#DEC48D] text-[10.5px] font-semibold uppercase tracking-[0.24em] mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C4A464]" />
              <span>SPB Group · Hosur</span>
            </motion.div>

            <h1 className="m-0 font-serif font-normal text-[clamp(50px,8vw,94px)] leading-[0.98] tracking-tight text-[#0C2318] flex items-center justify-center gap-x-4 overflow-hidden py-1">
              {BRAND_WORDS.map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden">
                  <motion.span
                    className={`inline-block ${idx === 0 ? 'text-[#0C2318]' : 'text-[#2A4A3B]'}`}
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.35 + idx * 0.16,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Growing Architectural Divider Line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-4 mb-3 h-[1px] w-28 origin-center bg-gradient-to-r from-transparent via-[#C4A464] to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="m-0 font-serif italic text-base sm:text-xl text-[#8E6F36]"
            >
              Your Dream Home Deserves More Than Just a Piece of Land.
            </motion.p>
          </motion.div>

          {/* Subtle Skip Hint */}
          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleDismiss();
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            whileHover={{ opacity: 1, scale: 1.03 }}
            transition={{ delay: 0.4, duration: 0.35 }}
            className="fixed bottom-6 right-6 z-20 px-4 py-1.5 rounded-[2px] bg-[#0C2318] border border-[#C4A464]/45 text-[#DEC48D] hover:bg-[#173B2A] text-[10.5px] uppercase tracking-[0.18em] font-semibold cursor-pointer transition-colors"
          >
            Skip
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
