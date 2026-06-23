"use client";

import { useEffect, useState } from "react";
import { clinic, telLink } from "@/lib/clinic";

const links = [
  { href: "#care", label: "Care" },
  { href: "#doctor", label: "Doctor" },
  { href: "#visit", label: "Timings" },
  { href: "#book", label: "Visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all ${
        scrolled
          ? "bg-butter/85 backdrop-blur-md shadow-[0_2px_18px_-12px_rgba(27,77,50,0.45)]"
          : "bg-butter"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2 group">
          <span className="font-display text-[1.55rem] font-extrabold tracking-tight text-clinic">
            AMeE
          </span>
          <span className="font-display text-[0.78rem] uppercase tracking-[0.22em] text-deep/70 group-hover:text-deep">
            Family Clinic
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-9 text-[0.95rem] font-medium text-deep/85">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-clinic transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={telLink}
            className="hidden sm:inline text-[0.92rem] font-semibold text-deep hover:text-clinic"
          >
            {clinic.phone.display}
          </a>
          <a href="#book" className="btn-apricot text-sm py-2.5 px-5">
            Book a visit
          </a>
        </div>
      </div>
    </header>
  );
}
