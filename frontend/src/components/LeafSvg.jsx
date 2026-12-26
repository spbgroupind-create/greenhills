import React, { useId } from 'react';

const PALETTES = {
  fresh: { light: '#a7c49a', mid: '#487a58', dark: '#1e4d35', vein: '#dcead4' },
  sunlit: { light: '#bcd4b0', mid: '#598b68', dark: '#24583d', vein: '#e7f1e2' },
  deep: { light: '#8eb181', mid: '#34664a', dark: '#1e4d35', vein: '#c8dec0' },
};

/**
 * Reusable botanical leaf SVG with organic midrib, lateral veins, and optional depth blur.
 */
export default function LeafSvg({
  size = 64,
  variant = 'fresh',
  blur = 0,
  flip = false,
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const palette = PALETTES[variant] || PALETTES.fresh;

  return (
    <svg
      width={size}
      height={size * 0.72}
      viewBox="0 0 120 86"
      fill="none"
      aria-hidden="true"
      style={{
        filter: blur > 0 ? `blur(${blur}px) drop-shadow(0 8px 16px rgba(36, 53, 31, 0.16))` : 'drop-shadow(0 6px 12px rgba(36, 53, 31, 0.14))',
        transform: flip ? 'scaleX(-1)' : undefined,
      }}
      className={className}
    >
      <defs>
        <linearGradient id={`leaf-grad-${uid}`} x1="12" y1="68" x2="108" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.light} />
          <stop offset="55%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.dark} />
        </linearGradient>
        <linearGradient id={`leaf-sheen-${uid}`} x1="28" y1="18" x2="88" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Stem */}
      <path
        d="M5 76 C12 71, 18 65, 23 60"
        stroke={palette.mid}
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Organic Leaf Blade */}
      <path
        d="M21 62 C18 35, 45 12, 110 12 C98 46, 74 75, 34 70 C28 69, 24 66, 21 62 Z"
        fill={`url(#leaf-grad-${uid})`}
      />

      {/* Soft Upper Sheen */}
      <path
        d="M25 56 C27 35, 50 18, 102 15 C84 30, 56 44, 25 56 Z"
        fill={`url(#leaf-sheen-${uid})`}
      />

      {/* Central Midrib & Delicate Veins */}
      <path
        d="M22 61 C48 48, 76 32, 106 14"
        stroke={palette.vein}
        strokeOpacity="0.72"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M40 52 C44 41, 51 33, 60 28 M55 44 C60 34, 68 27, 77 23 M71 35 C76 28, 83 23, 90 19 M44 50 C54 55, 63 55, 72 52 M61 41 C70 45, 79 44, 86 40"
        stroke={palette.vein}
        strokeOpacity="0.48"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
