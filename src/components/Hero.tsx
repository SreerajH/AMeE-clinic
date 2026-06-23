import ClockMotif from "./ClockMotif";
import Reveal from "./Reveal";
import { clinic, telLink, trustChips } from "@/lib/clinic";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* warm wash */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-butter via-butter to-soft/60" />
      <div className="absolute -right-32 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-apricot/10 blur-3xl" />
      <div className="absolute -left-32 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-clinic/10 blur-3xl" />

      <div className="wrap grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <span className="evening-dot" />
              Evening clinic · Choolaimedu
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="h-display mt-5 text-[2.6rem] sm:text-[3.6rem] lg:text-[4.4rem] leading-[1.02] font-extrabold text-deep">
              The family doctor who&apos;s open when{" "}
              <span className="text-clinic">you&apos;re free.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-6 max-w-[36rem] text-[1.08rem] leading-relaxed text-deep/80">
              {clinic.type} in {clinic.locality}, with{" "}
              <span className="font-semibold text-deep">{clinic.doctor}</span>.
              Made for people who work all day — we open at 6:00 PM, every
              weekday.
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#book" className="btn-apricot">
                Book an evening visit
              </a>
              <a href={telLink} className="btn-ghost">
                Call now
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.34}>
            <ul className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.88rem] text-deep/75">
              {trustChips.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-clinic" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Clock motif block — warm green color block with the line clock */}
        <Reveal delay={0.15}>
          <div className="relative">
            <div className="relative rounded-[28px] bg-clinic p-8 sm:p-10 shadow-lift overflow-hidden">
              <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-apricot/30 blur-2xl" />
              <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

              <p className="text-eyebrow font-semibold uppercase tracking-[0.24em] text-butter/75">
                We open at
              </p>
              <h2 className="font-display text-[3.6rem] sm:text-[4.4rem] leading-none font-extrabold text-butter mt-2">
                6:00 PM
              </h2>
              <p className="mt-1 text-butter/85 text-[1rem]">
                Every weekday. Saturdays till 8.
              </p>

              <div className="mt-6 flex justify-center">
                <ClockMotif size={300} />
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 text-[0.78rem]">
                <div className="rounded-xl bg-butter/10 px-3 py-2 text-butter/90">
                  <div className="font-semibold text-butter">Mon–Fri</div>
                  <div className="opacity-80">6:00–9:30 PM</div>
                </div>
                <div className="rounded-xl bg-butter/10 px-3 py-2 text-butter/90">
                  <div className="font-semibold text-butter">Saturday</div>
                  <div className="opacity-80">6:00–8:00 PM</div>
                </div>
                <div className="rounded-xl bg-butter/10 px-3 py-2 text-butter/90">
                  <div className="font-semibold text-butter">Sunday</div>
                  <div className="opacity-80">Closed</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
