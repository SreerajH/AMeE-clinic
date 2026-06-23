import { careAreas } from "@/lib/clinic";
import { iconByKey } from "./Icons";
import Reveal from "./Reveal";

export default function Care() {
  return (
    <section id="care" className="py-20 sm:py-28">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">What we treat</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="h-display mt-3 text-[2.2rem] sm:text-[2.8rem] font-bold text-deep max-w-3xl leading-tight">
            Family medicine and a careful eye on the long-running things.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-4 max-w-2xl text-deep/75 text-[1.04rem] leading-relaxed">
            Dr. Fias is a physician and diabetologist — so the everyday
            illnesses are handled, but the chronic conditions are properly
            watched too.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {careAreas.map((c, i) => {
            const Icon = iconByKey[c.icon];
            return (
              <Reveal key={c.title} delay={i * 0.05}>
                <article className="group h-full rounded-card bg-soft/70 hover:bg-soft p-7 transition-colors ring-1 ring-clinic/10">
                  <div className="text-clinic mb-5">
                    <Icon />
                  </div>
                  <h3 className="font-display text-[1.18rem] font-semibold text-deep">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-[0.96rem] leading-relaxed text-deep/75">
                    {c.blurb}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
