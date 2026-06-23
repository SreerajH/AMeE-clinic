import Image from "next/image";
import Reveal from "./Reveal";

/* The one real photo — the signboard — used as the "find us" anchor. */

export default function Clinic() {
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <Reveal>
          <div className="relative rounded-[28px] overflow-hidden ring-1 ring-clinic/15 shadow-lift bg-deep">
            <Image
              src="/images/amee-signboard.jpg"
              alt="AMeE Family Clinic signboard — Physician & Diabetologist, No. 3 Janaki Apartment, Choolaimedu, Chennai"
              width={1400}
              height={760}
              className="w-full h-auto object-cover"
              priority={false}
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-butter">
              <div className="rounded-full bg-deep/80 backdrop-blur px-4 py-1.5 text-[0.78rem] uppercase tracking-[0.18em]">
                The signboard
              </div>
              <div className="rounded-full bg-apricot px-4 py-1.5 text-[0.78rem] font-semibold uppercase tracking-[0.18em]">
                Open 6 PM
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">The clinic</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="h-display mt-3 text-[2.2rem] sm:text-[2.6rem] font-bold text-deep leading-tight">
              You&apos;ll recognise it by the green sign on Andavar Street.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 text-[1.04rem] leading-relaxed text-deep/80 max-w-[34rem]">
              Ground floor of Janaki Apartment, opposite the usual evening
              bustle of Choolaimedu. The space is clean, well-kept, and quiet
              enough that a consultation actually feels like one — not a
              corridor conversation.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-8 space-y-4">
              <div className="flex gap-4">
                <dt className="w-24 shrink-0 text-[0.74rem] uppercase tracking-[0.2em] text-clinic font-semibold pt-1">
                  Address
                </dt>
                <dd className="text-deep/85 text-[0.98rem]">
                  No. 3, Janaki Apartment, Andavar Street, Anna Nedumpathai,
                  Veerapandi Nagar, Choolaimedu, Chennai – 600094
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-24 shrink-0 text-[0.74rem] uppercase tracking-[0.2em] text-clinic font-semibold pt-1">
                  Walk-in
                </dt>
                <dd className="text-deep/85 text-[0.98rem]">
                  Welcome, but the doctor recommends an appointment so you
                  don&apos;t wait through the evening rush.
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
