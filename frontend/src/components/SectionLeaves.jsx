import React, { useId } from 'react';
import { motion } from 'framer-motion';

const SHAPES = {
  // 1. Heart / Peepal single leaf with slender drip-tip
  peepal: {
    viewBox: '0 0 240 280',
    stem: 'M30 264 C44 242, 56 220, 68 198',
    blade: 'M68 198 C16 176, 12 104, 68 68 C108 42, 168 38, 214 14 C202 88, 198 154, 152 194 C118 222, 86 212, 68 198 Z',
    veins: 'M68 198 C112 146, 160 88, 208 22 M96 164 C80 132, 86 102, 108 80 M126 128 C116 98, 124 72, 146 54 M104 156 C134 166, 162 158, 180 138',
    colors: ['#1e4d35', '#4c7b5a', '#a7c49a'],
  },
  // 2. Classic broad ficus / mango leaf
  ficus: {
    viewBox: '0 0 240 280',
    stem: 'M22 268 C32 250, 42 232, 52 214',
    blade: 'M48 218 C14 148, 52 54, 212 18 C206 152, 134 242, 64 226 C56 224, 52 222, 48 218 Z',
    veins: 'M50 216 C92 158, 146 92, 206 24 M78 178 C72 146, 82 118, 102 96 M106 144 C102 112, 114 86, 134 66 M88 166 C116 174, 142 168, 164 150 M118 130 C144 134, 166 124, 184 106',
    colors: ['#1e4d35', '#447353', '#a7c49a'],
  },
  // 3. Slender curving olive / willow leaf
  willow: {
    viewBox: '0 0 220 300',
    stem: 'M40 286 C52 262, 62 242, 70 224',
    blade: 'M70 224 C36 164, 56 78, 168 14 C178 96, 146 196, 84 228 C78 230, 74 228, 70 224 Z',
    veins: 'M72 222 C100 162, 132 94, 164 22 M94 176 C84 148, 86 124, 98 104 M114 134 C108 110, 112 88, 124 70 M102 162 C122 158, 138 144, 148 124',
    colors: ['#1e4d35', '#528261', '#a7c49a'],
  },
  // 4. Sculptural split tropical Monstera leaf
  monstera: {
    viewBox: '0 0 260 270',
    stem: 'M32 256 C46 234, 58 214, 70 194',
    blade: 'M70 194 C28 184, 14 142, 26 108 L68 122 L32 90 C44 62, 72 40, 108 28 L122 68 L126 22 C164 16, 206 28, 234 62 L182 88 L242 82 C250 116, 236 154, 206 180 L166 156 L192 196 C162 222, 112 226, 70 194 Z',
    veins: 'M72 192 C110 144, 152 94, 202 48 M98 158 C80 142, 62 128, 44 120 M124 130 C112 104, 104 76, 100 50 M130 128 C158 118, 186 112, 214 112',
    colors: ['#1e4d35', '#3d6b4d', '#a7c49a'],
  },
  // 5. Sweeping curved banana / heliconia blade with parallel ribs
  banana: {
    viewBox: '0 0 280 240',
    stem: 'M18 224 C42 204, 62 186, 80 170',
    blade: 'M76 172 C46 116, 98 32, 260 22 C244 124, 178 208, 92 184 C84 182, 80 178, 76 172 Z',
    veins: 'M78 172 C126 124, 184 74, 254 26 M98 152 C92 118, 106 88, 130 66 M128 126 C126 94, 140 66, 166 48 M160 100 C162 72, 176 50, 202 36 M112 142 C144 156, 176 150, 202 130 M146 114 C174 122, 202 114, 224 94',
    colors: ['#1e4d35', '#568766', '#a7c49a'],
  },
  // 6. Iconic fan-shaped Ginkgo single leaf
  ginkgo: {
    viewBox: '0 0 240 250',
    stem: 'M62 242 C78 212, 92 186, 104 162',
    blade: 'M104 162 C64 140, 28 98, 28 54 C64 30, 104 28, 124 62 C130 72, 134 56, 144 38 C178 30, 212 52, 218 92 C202 138, 154 162, 104 162 Z',
    veins: 'M104 160 C82 122, 64 88, 48 56 M106 160 C102 118, 98 84, 96 48 M108 160 C134 124, 160 92, 188 64 M108 160 C148 138, 182 118, 206 96',
    colors: ['#1e4d35', '#5c8c6b', '#a7c49a'],
  },
  // 7. Soft rounded water-lily / lotus shield leaf
  lotus: {
    viewBox: '0 0 250 250',
    stem: 'M42 238 C64 206, 86 176, 108 148',
    blade: 'M118 136 C68 184, 20 152, 22 96 C24 38, 86 12, 146 22 C206 32, 238 86, 224 144 C210 198, 154 224, 114 204 C104 198, 116 162, 118 136 Z',
    veins: 'M118 136 C96 100, 74 66, 56 38 M118 136 C126 92, 134 58, 144 28 M118 136 C160 118, 194 104, 222 96 M118 136 C154 156, 182 174, 202 186 M118 136 C82 140, 52 140, 28 134',
    colors: ['#1e4d35', '#487857', '#a7c49a'],
  },
  // 8. Wavy-edged elongated Calathea single leaf
  calathea: {
    viewBox: '0 0 250 270',
    stem: 'M28 256 C42 236, 56 218, 70 202',
    blade: 'M70 202 C44 182, 42 152, 54 134 C46 112, 62 84, 88 72 C92 48, 124 28, 162 28 C184 18, 212 18, 224 24 C226 56, 212 88, 192 104 C194 132, 174 162, 146 174 C138 198, 102 218, 70 202 Z',
    veins: 'M72 200 C112 148, 162 90, 218 28 M92 172 C76 144, 76 116, 90 92 M122 138 C110 110, 114 82, 130 60 M104 158 C132 162, 158 150, 174 128 M136 122 C162 122, 184 108, 196 88',
    colors: ['#1e4d35', '#4f7f5e', '#a7c49a'],
  },
  // 9. Sculptural scalloped Fan Palm single leaf
  fanpalm: {
    viewBox: '0 0 260 260',
    stem: 'M40 248 C64 216, 86 188, 108 164',
    blade: 'M108 164 C66 154, 30 124, 24 88 L68 96 L38 60 C62 36, 96 24, 128 24 L132 68 L152 22 C186 26, 218 46, 234 78 L186 98 L238 104 C236 138, 212 168, 176 178 L150 148 L156 186 C136 184, 120 174, 108 164 Z',
    veins: 'M108 162 C78 134, 54 110, 34 88 M110 160 C94 120, 80 84, 68 50 M114 158 C122 114, 132 74, 144 36 M116 160 C152 132, 186 106, 222 84 M114 162 C154 152, 192 140, 226 124',
    colors: ['#1e4d35', '#427051', '#a7c49a'],
  },
  // 10. Deeply lobed Philodendron single leaf
  philodendron: {
    viewBox: '0 0 250 270',
    stem: 'M32 256 C48 232, 62 210, 76 188',
    blade: 'M76 188 C32 194, 16 156, 36 130 C20 102, 42 64, 80 60 C84 26, 126 14, 162 26 C198 16, 228 44, 218 82 C238 106, 230 146, 196 160 C192 196, 152 216, 118 198 C102 204, 86 198, 76 188 Z',
    veins: 'M78 186 C116 140, 158 92, 200 44 M106 154 C84 134, 66 116, 48 104 M134 122 C122 94, 118 66, 122 38 M124 136 C154 134, 184 126, 210 112',
    colors: ['#1e4d35', '#538362', '#a7c49a'],
  },
};

function DistinctLeafSvg({
  shape = 'ficus',
  width = 230,
  height = 260,
  flipX = false,
  flipY = false,
  rotate = 0,
  tone = 'light',
}) {
  const uid = useId().replace(/:/g, '');
  const spec = SHAPES[shape] || SHAPES.ficus;
  const fillGrad = `d-leaf-fill-${uid}`;
  const outlineGrad = `d-leaf-outline-${uid}`;
  const veinGrad = `d-leaf-vein-${uid}`;

  const transforms = [];
  if (flipX) transforms.push('scaleX(-1)');
  if (flipY) transforms.push('scaleY(-1)');
  if (rotate) transforms.push(`rotate(${rotate}deg)`);

  const isDark = tone === 'dark';

  return (
    <svg
      width={width}
      height={height}
      viewBox={spec.viewBox}
      fill="none"
      aria-hidden="true"
      style={{ transform: transforms.join(' ') || undefined }}
    >
      <defs>
        <linearGradient id={fillGrad} x1="20" y1="240" x2="210" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isDark ? '#F3BFA3' : '#C4A464'} stopOpacity={isDark ? '0.11' : '0.16'} />
          <stop offset="60%" stopColor={isDark ? '#DEC48D' : '#F6F2EA'} stopOpacity={isDark ? '0.06' : '0.10'} />
          <stop offset="100%" stopColor={isDark ? '#091B13' : '#0C2318'} stopOpacity={isDark ? '0.02' : '0.08'} />
        </linearGradient>
        <linearGradient id={outlineGrad} x1="20" y1="240" x2="210" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isDark ? '#F3C1A4' : '#0C2318'} stopOpacity={isDark ? '0.38' : '0.34'} />
          <stop offset="65%" stopColor={isDark ? '#E7B08F' : '#8E6F36'} stopOpacity={isDark ? '0.28' : '0.30'} />
          <stop offset="100%" stopColor={isDark ? '#DEC48D' : '#C4A464'} stopOpacity={isDark ? '0.34' : '0.42'} />
        </linearGradient>
        <linearGradient id={veinGrad} x1="24" y1="240" x2="205" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isDark ? '#F3C1A4' : '#C4A464'} stopOpacity={isDark ? '0.44' : '0.48'} />
          <stop offset="55%" stopColor={isDark ? '#E7B08F' : '#8E6F36'} stopOpacity={isDark ? '0.26' : '0.30'} />
          <stop offset="100%" stopColor={isDark ? '#DEC48D' : '#0C2318'} stopOpacity={isDark ? '0.16' : '0.16'} />
        </linearGradient>
      </defs>

      <path d={spec.blade} fill={`url(#${fillGrad})`} stroke={`url(#${outlineGrad})`} strokeWidth="1.25" strokeLinejoin="round" />
      <path d={spec.stem} stroke={`url(#${veinGrad})`} strokeWidth="2.1" strokeLinecap="round" />
      <path d={spec.veins} stroke={`url(#${veinGrad})`} strokeWidth="1.15" strokeLinecap="round" />
    </svg>
  );
}

const LEAF_PRESETS = {
  'highlights-top-right': {
    containerClass: 'hidden md:block -right-12 lg:-right-6 -top-4',
    shape: 'fanpalm',
    width: 225,
    height: 225,
    flipX: true,
    flipY: true,
    rotate: 14,
  },
  'highlights-bottom-left': {
    containerClass: 'hidden md:block -left-12 lg:-left-6 -bottom-8',
    shape: 'philodendron',
    width: 235,
    height: 250,
    flipX: false,
    flipY: false,
    rotate: 16,
  },
  'steps-left': {
    containerClass: 'hidden md:block -left-12 lg:-left-6 top-16',
    shape: 'peepal',
    width: 220,
    height: 255,
    flipX: false,
    flipY: false,
    rotate: 16,
  },
  'steps-right': {
    containerClass: 'hidden md:block -right-12 lg:-right-6 -bottom-4',
    shape: 'ficus',
    width: 230,
    height: 265,
    flipX: true,
    flipY: false,
    rotate: -14,
  },
  'masterplan-top-left': {
    containerClass: 'hidden md:block -left-12 lg:-left-6 top-8',
    shape: 'willow',
    width: 210,
    height: 270,
    flipX: false,
    flipY: true,
    rotate: -12,
  },
  'masterplan-bottom-left': {
    containerClass: 'hidden md:block -left-10 lg:-left-6 -bottom-6',
    shape: 'monstera',
    width: 235,
    height: 245,
    flipX: false,
    flipY: false,
    rotate: 12,
  },
  'masterplan-key-bottom-right': {
    tone: 'dark',
    containerClass: 'hidden lg:block -right-10 -bottom-8',
    shape: 'monstera',
    width: 225,
    height: 235,
    flipX: true,
    flipY: false,
    rotate: -14,
  },
  'why-top-left': {
    tone: 'dark',
    containerClass: 'hidden lg:block -left-10 -top-6',
    shape: 'peepal',
    width: 210,
    height: 240,
    flipX: false,
    flipY: true,
    rotate: 18,
  },
  'why-bottom-right': {
    tone: 'dark',
    containerClass: 'hidden lg:block -right-8 -bottom-6',
    shape: 'monstera',
    width: 235,
    height: 245,
    flipX: true,
    flipY: false,
    rotate: -14,
  },
  'plots-bottom-left': {
    containerClass: 'hidden lg:block -left-4 top-full mt-5',
    shape: 'fanpalm',
    width: 210,
    height: 210,
    flipX: false,
    flipY: false,
    rotate: 10,
  },
  'gallery-top-right': {
    tone: 'dark',
    containerClass: 'hidden md:block -right-8 -top-4',
    shape: 'ginkgo',
    width: 220,
    height: 230,
    flipX: true,
    flipY: true,
    rotate: -14,
  },
  'gallery-bottom-left': {
    tone: 'dark',
    containerClass: 'hidden md:block -left-8 -bottom-6',
    shape: 'lotus',
    width: 225,
    height: 225,
    flipX: false,
    flipY: false,
    rotate: 14,
  },
  'about-strip-bottom-left': {
    tone: 'dark',
    containerClass: 'hidden lg:block -left-8 -bottom-10',
    shape: 'willow',
    width: 195,
    height: 245,
    flipX: false,
    flipY: false,
    rotate: 20,
  },
  'walkthrough-top-right': {
    tone: 'dark',
    containerClass: 'hidden md:block -right-8 -top-4',
    shape: 'banana',
    width: 240,
    height: 205,
    flipX: true,
    flipY: true,
    rotate: -10,
  },
  'walkthrough-bottom-left': {
    tone: 'dark',
    containerClass: 'hidden md:block -left-8 -bottom-6',
    shape: 'calathea',
    width: 215,
    height: 235,
    flipX: false,
    flipY: false,
    rotate: 16,
  },
  'specs-bottom-right': {
    containerClass: 'hidden md:block -right-12 lg:-right-6 -bottom-6',
    shape: 'lotus',
    width: 240,
    height: 240,
    flipX: true,
    flipY: false,
    rotate: -12,
  },
  'faqs-bottom-left': {
    containerClass: 'hidden lg:block -left-4 top-full mt-4',
    shape: 'calathea',
    width: 225,
    height: 245,
    flipX: true,
    flipY: true,
    rotate: 14,
  },
};

/**
 * Low-z-index distinct single botanical leaf for section margins & open whitespace.
 */
export default function SectionLeaves({ preset = 'steps-left', className = '', duration = 10 }) {
  const cfg = LEAF_PRESETS[preset] || LEAF_PRESETS['steps-left'];

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none select-none absolute z-0 ${cfg.containerClass} ${className}`}
    >
      <motion.div
        animate={{ y: [-4, 4, -4], rotate: [-1.4, 1.4, -1.4] }}
        transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      >
        <DistinctLeafSvg
          shape={cfg.shape}
          width={cfg.width}
          height={cfg.height}
          flipX={cfg.flipX}
          flipY={cfg.flipY}
          rotate={cfg.rotate}
          tone={cfg.tone || 'light'}
        />
      </motion.div>
    </motion.div>
  );
}
