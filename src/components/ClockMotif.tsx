"use client";

/* The signature 6:00 clock — line-drawn, friendly, sweeps to 6 PM on load.
   The hour hand finishes pointing straight down (6), minute hand straight up (12). */

export default function ClockMotif({ size = 320 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      aria-label="Open at 6 PM"
      className="block"
    >
      {/* Sunset rays — apricot, behind the clock */}
      <g stroke="#E8915B" strokeWidth="1.4" strokeLinecap="round" opacity="0.7">
        <line x1="100" y1="6" x2="100" y2="18" />
        <line x1="100" y1="182" x2="100" y2="194" />
        <line x1="6" y1="100" x2="18" y2="100" />
        <line x1="182" y1="100" x2="194" y2="100" />
        <line x1="32" y1="32" x2="40" y2="40" />
        <line x1="160" y1="160" x2="168" y2="168" />
        <line x1="168" y1="32" x2="160" y2="40" />
        <line x1="40" y1="160" x2="32" y2="168" />
      </g>

      {/* Outer ring */}
      <circle
        cx="100"
        cy="100"
        r="78"
        fill="#FBF6EC"
        stroke="#2E7D4F"
        strokeWidth="2.5"
      />

      {/* Hour ticks */}
      <g stroke="#1B4D32" strokeWidth="2" strokeLinecap="round">
        <line x1="100" y1="28" x2="100" y2="36" />
        <line x1="100" y1="164" x2="100" y2="172" />
        <line x1="28" y1="100" x2="36" y2="100" />
        <line x1="164" y1="100" x2="172" y2="100" />
      </g>
      <g stroke="#2E7D4F" strokeWidth="1.4" strokeLinecap="round" opacity="0.6">
        <line x1="135" y1="38" x2="132" y2="44" />
        <line x1="162" y1="65" x2="156" y2="68" />
        <line x1="162" y1="135" x2="156" y2="132" />
        <line x1="135" y1="162" x2="132" y2="156" />
        <line x1="65" y1="162" x2="68" y2="156" />
        <line x1="38" y1="135" x2="44" y2="132" />
        <line x1="38" y1="65" x2="44" y2="68" />
        <line x1="65" y1="38" x2="68" y2="44" />
      </g>

      {/* 6 numeral */}
      <text
        x="100"
        y="158"
        textAnchor="middle"
        fontFamily="var(--font-display), Georgia, serif"
        fontSize="20"
        fontWeight="700"
        fill="#1B4D32"
      >
        6
      </text>
      <text
        x="100"
        y="48"
        textAnchor="middle"
        fontFamily="var(--font-display), Georgia, serif"
        fontSize="14"
        fontWeight="500"
        fill="#2E7D4F"
        opacity="0.7"
      >
        PM
      </text>

      {/* Hour hand — points to 6 (down) */}
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="140"
        stroke="#1B4D32"
        strokeWidth="4.5"
        strokeLinecap="round"
        className="hand-hour"
      />
      {/* Minute hand — points to 12 (up) */}
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="46"
        stroke="#E8915B"
        strokeWidth="3"
        strokeLinecap="round"
        className="hand-min"
      />
      <circle cx="100" cy="100" r="4.5" fill="#1B4D32" />
      <circle cx="100" cy="100" r="1.5" fill="#FBF6EC" />
    </svg>
  );
}
