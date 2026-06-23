import Reveal from "./Reveal";
import { clinic, telLink } from "@/lib/clinic";

export default function Visit() {
  return (
    <section id="visit" className="py-20 sm:py-28">
      <div className="wrap">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-14">
          <div>
            <Reveal>
              <p className="eyebrow">Visit us</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="h-display mt-3 text-[2.2rem] sm:text-[2.6rem] font-bold text-deep leading-tight">
                Choolaimedu, off Andavar Street.
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="mt-8 space-y-5 text-[0.98rem]">
                <div>
                  <dt className="text-[0.74rem] uppercase tracking-[0.2em] text-clinic font-semibold">
                    Address
                  </dt>
                  <dd className="mt-1 text-deep/85">
                    {clinic.address.line1}
                    <br />
                    {clinic.address.line2}
                    <br />
                    {clinic.address.locality} – {clinic.address.postalCode}
                  </dd>
                </div>

                <div>
                  <dt className="text-[0.74rem] uppercase tracking-[0.2em] text-clinic font-semibold">
                    Evening hours
                  </dt>
                  <dd className="mt-1 text-deep/85">
                    <div>Mon – Fri · 6:00 – 9:30 PM</div>
                    <div>Saturday · 6:00 – 8:00 PM</div>
                    <div className="text-deep/65">Sunday closed</div>
                  </dd>
                </div>

                <div>
                  <dt className="text-[0.74rem] uppercase tracking-[0.2em] text-clinic font-semibold">
                    Call &amp; WhatsApp
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={telLink}
                      className="text-deep font-semibold hover:text-clinic"
                    >
                      {clinic.phone.display}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={clinic.mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-apricot"
                >
                  Get directions
                </a>
                <a href={telLink} className="btn-ghost">
                  Call the clinic
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="rounded-[24px] overflow-hidden ring-1 ring-clinic/15 shadow-lift h-[420px] sm:h-[480px] bg-soft">
              <iframe
                src={clinic.mapsSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Find AMeE Family Clinic on Google Maps"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
