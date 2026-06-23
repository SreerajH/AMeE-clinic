import Reveal from "./Reveal";
import { clinic } from "@/lib/clinic";

/* Type-led, no portrait. A friendly monogram block + the "motherly care" promise. */

export default function Doctor() {
  return (
    <section id="doctor" className="py-20 sm:py-28 bg-soft/60">
      <div className="wrap grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-center">
        <Reveal>
          <div className="relative">
            <div className="rounded-[28px] bg-clinic p-8 sm:p-10 shadow-lift relative overflow-hidden">
              <div className="absolute -top-10 -right-10 h-44 w-44 rounded-full bg-apricot/30 blur-2xl" />
              <p className="text-eyebrow font-semibold uppercase tracking-[0.22em] text-butter/75">
                Your physician
              </p>
              <div className="mt-3 font-display text-[5.2rem] sm:text-[6.2rem] leading-none font-extrabold text-butter">
                FM
              </div>
              <p className="mt-2 font-display text-[1.2rem] text-butter">
                Dr. Fias Musthafa
              </p>
              <p className="text-butter/75 text-sm">
                Physician &amp; Diabetologist
              </p>

              <hr className="my-6 border-butter/20" />

              <ul className="space-y-2 text-butter/85 text-[0.96rem]">
                <li className="flex gap-2">
                  <span className="text-apricot">•</span>
                  Motherly, careful, never rushed
                </li>
                <li className="flex gap-2">
                  <span className="text-apricot">•</span>
                  Clear treatment plans you understand
                </li>
                <li className="flex gap-2">
                  <span className="text-apricot">•</span>
                  Prompt follow-ups, even between visits
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">Meet your doctor</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="h-display mt-3 text-[2.2rem] sm:text-[2.8rem] font-bold text-deep leading-tight">
              The kind of doctor reviewers actually call{" "}
              <span className="text-clinic">&ldquo;motherly.&rdquo;</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 text-[1.04rem] leading-relaxed text-deep/80 max-w-[36rem]">
              {clinic.doctor} runs AMeE Family Clinic as a neighbourhood
              practice — the place you bring your parents and your kids. He
              pays attention to the small things, explains what&apos;s actually
              going on, and follows up properly. Patients say he&apos;s gentle
              and unhurried; that&apos;s the part that makes everything else
              work.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-7 grid sm:grid-cols-3 gap-3">
              <div className="card p-5">
                <div className="font-display text-[1.6rem] font-bold text-clinic">
                  4.9★
                </div>
                <div className="text-sm text-deep/70 mt-1">
                  Across 126 Google reviews
                </div>
              </div>
              <div className="card p-5">
                <div className="font-display text-[1.6rem] font-bold text-clinic">
                  6 PM
                </div>
                <div className="text-sm text-deep/70 mt-1">
                  Doors open every weekday
                </div>
              </div>
              <div className="card p-5">
                <div className="font-display text-[1.6rem] font-bold text-clinic">
                  Choolaimedu
                </div>
                <div className="text-sm text-deep/70 mt-1">
                  A neighbourhood you know
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
