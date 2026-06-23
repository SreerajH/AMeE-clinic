"use client";

import { useMemo, useState } from "react";
import { waLink } from "@/lib/clinic";
import Reveal from "./Reveal";

const slots = [
  "Tonight",
  "Tomorrow evening",
  "Mon evening",
  "Tue evening",
  "Wed evening",
  "Thu evening",
  "Fri evening",
  "Sat evening",
];

export default function BookForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState(slots[0]);
  const [note, setNote] = useState("");

  const href = useMemo(() => {
    const text =
      `Hi AMeE Family Clinic, I'd like to book an evening visit.\n` +
      `Name: ${name || "—"}\n` +
      `Phone: ${phone || "—"}\n` +
      `Preferred: ${slot}` +
      (note ? `\nNote: ${note}` : "");
    return waLink(text);
  }, [name, phone, slot, note]);

  const ready = name.trim().length >= 2 && phone.trim().length >= 6;

  return (
    <section id="book" className="py-20 sm:py-28 bg-deep text-butter relative overflow-hidden">
      <div className="absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full bg-apricot/15 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full bg-clinic/40 blur-3xl" />

      <div className="wrap grid lg:grid-cols-[1fr_1.05fr] gap-12 items-start relative">
        <div>
          <Reveal>
            <p className="text-eyebrow font-semibold uppercase tracking-[0.24em] text-apricot">
              Book a visit
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="h-display mt-3 text-[2.2rem] sm:text-[2.8rem] font-bold leading-tight">
              Pick an evening. We&apos;ll confirm on WhatsApp.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-butter/75 text-[1.04rem] leading-relaxed max-w-md">
              No accounts, no portals. Send the details across and the clinic
              will reply with a confirmed slot — usually within a few hours.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className="mt-8 space-y-3 text-butter/85 text-[0.96rem]">
              <li className="flex gap-3">
                <span className="text-apricot pt-0.5">•</span>
                Evenings only — Mon–Fri 6:00–9:30 PM, Sat 6:00–8:00 PM
              </li>
              <li className="flex gap-3">
                <span className="text-apricot pt-0.5">•</span>
                Bring previous reports if it&apos;s a follow-up
              </li>
              <li className="flex gap-3">
                <span className="text-apricot pt-0.5">•</span>
                Walk-ins welcome — appointments cut the wait
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="rounded-[24px] bg-butter text-deep p-6 sm:p-8 shadow-lift"
          >
            <label className="block">
              <span className="text-eyebrow text-clinic font-semibold">
                Your name
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="As you'd like to be greeted"
                className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-[1rem] outline-none focus:border-clinic"
              />
            </label>

            <label className="block mt-5">
              <span className="text-eyebrow text-clinic font-semibold">
                Phone / WhatsApp
              </span>
              <input
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 …"
                className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-[1rem] outline-none focus:border-clinic"
              />
            </label>

            <fieldset className="mt-5">
              <legend className="text-eyebrow text-clinic font-semibold">
                Preferred evening
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {slots.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setSlot(s)}
                    className={`rounded-full px-3.5 py-1.5 text-[0.85rem] font-semibold transition-colors ring-1 ${
                      slot === s
                        ? "bg-clinic text-butter ring-clinic"
                        : "bg-white text-deep/80 ring-line hover:ring-clinic/60"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="block mt-5">
              <span className="text-eyebrow text-clinic font-semibold">
                Anything we should know?{" "}
                <span className="text-muted normal-case tracking-normal font-normal">
                  (optional)
                </span>
              </span>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="Fever for 3 days, diabetes follow-up, etc."
                className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-[1rem] outline-none focus:border-clinic resize-y"
              />
            </label>

            <a
              href={ready ? href : undefined}
              target="_blank"
              rel="noreferrer"
              aria-disabled={!ready}
              className={`mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold tracking-tight transition-all ${
                ready
                  ? "bg-apricot text-white hover:bg-apricot-d shadow-[0_14px_30px_-12px_rgba(232,145,91,0.55)]"
                  : "bg-line text-deep/40 cursor-not-allowed"
              }`}
            >
              Send on WhatsApp
            </a>
            <p className="mt-3 text-center text-[0.82rem] text-muted">
              We&apos;ll confirm your evening slot on WhatsApp.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
