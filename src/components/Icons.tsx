import type { SVGProps } from "react";

/* Flat line-art icons — single family, 1.75px stroke, var(--clinic-green) by default.
   Use for the "what we treat" grid. */

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  width: 44,
  height: 44,
};

export function Stethoscope(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M14 8v10a8 8 0 0 0 16 0V8" />
      <path d="M11 8h6" />
      <path d="M27 8h6" />
      <path d="M22 26v6a8 8 0 0 0 16 0v-2" />
      <circle cx="38" cy="22" r="3" />
    </svg>
  );
}

export function Drop(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M24 6c-6 8-10 14-10 20a10 10 0 0 0 20 0c0-6-4-12-10-20Z" />
      <path d="M19 26a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function Cuff(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="8" y="18" width="22" height="14" rx="3" />
      <path d="M30 22h4l4 4-4 4h-4" />
      <path d="M14 22v6" />
      <path d="M19 22v6" />
      <path d="M24 22v6" />
    </svg>
  );
}

export function Thyroid(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M16 8v8" />
      <path d="M32 8v8" />
      <path d="M14 18c-2 5 0 12 6 14 2 1 4 1 4-2v-4" />
      <path d="M34 18c2 5 0 12-6 14-2 1-4 1-4-2v-4" />
      <path d="M16 18h16" />
    </svg>
  );
}

export function Check(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="10" y="8" width="28" height="32" rx="3" />
      <path d="M16 18h12" />
      <path d="M16 24h16" />
      <path d="M16 30l3 3 7-7" />
    </svg>
  );
}

export function Family(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="14" cy="14" r="4" />
      <path d="M8 26c0-3 3-6 6-6s6 3 6 6v8h-12Z" />
      <circle cx="32" cy="12" r="3.5" />
      <path d="M27 22c0-3 2.5-5 5-5s5 2 5 5v8h-10Z" />
      <circle cx="24" cy="28" r="2.5" />
      <path d="M21 34c0-1.6 1.5-3 3-3s3 1.4 3 3v4h-6Z" />
    </svg>
  );
}

export const iconByKey = {
  stethoscope: Stethoscope,
  drop: Drop,
  cuff: Cuff,
  thyroid: Thyroid,
  check: Check,
  family: Family,
};
