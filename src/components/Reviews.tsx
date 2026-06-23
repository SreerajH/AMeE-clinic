import { reviews, clinic } from "@/lib/clinic";
import Reveal from "./Reveal";

export default function Reviews() {
  return (
    <section className="py-20 sm:py-28 bg-soft/60">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <Reveal>
              <p className="eyebrow">From real reviews</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="h-display mt-3 text-[2.2rem] sm:text-[2.6rem] font-bold text-deep leading-tight max-w-2xl">
                4.9★ across 126 reviews — and the same words keep coming back.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <a
              href={clinic.reviewsLink}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost text-sm"
            >
              Read on Google
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.07}>
              <article className="rounded-card bg-white p-7 h-full ring-1 ring-line shadow-soft flex flex-col">
                <div className="flex items-center gap-1 text-apricot">
                  {"★★★★★".split("").map((s, j) => (
                    <span key={j} aria-hidden>
                      {s}
                    </span>
                  ))}
                </div>
                <p className="text-eyebrow text-clinic mt-3">{r.topic}</p>
                <blockquote className="mt-3 text-deep/85 text-[1rem] leading-relaxed flex-1">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <footer className="mt-5 pt-4 hair text-sm text-deep/70">
                  — {r.name}
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
