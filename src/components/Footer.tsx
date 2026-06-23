import { clinic, telLink } from "@/lib/clinic";

export default function Footer() {
  return (
    <footer className="bg-butter-d/60 text-deep">
      <div className="wrap py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="font-display text-[1.5rem] font-extrabold text-clinic">
            AMeE
          </div>
          <p className="text-[0.74rem] uppercase tracking-[0.22em] text-deep/70 mt-1">
            Family Clinic
          </p>
          <p className="mt-5 text-deep/75 text-[0.94rem] leading-relaxed max-w-[20rem]">
            General medicine &amp; diabetology, run as a neighbourhood evening
            practice in Choolaimedu, Chennai.
          </p>
        </div>

        <div>
          <p className="text-[0.74rem] uppercase tracking-[0.2em] text-clinic font-semibold">
            Address
          </p>
          <p className="mt-3 text-deep/80 text-[0.94rem] leading-relaxed">
            {clinic.address.line1}
            <br />
            {clinic.address.line2}
            <br />
            {clinic.address.locality} – {clinic.address.postalCode}
          </p>
        </div>

        <div>
          <p className="text-[0.74rem] uppercase tracking-[0.2em] text-clinic font-semibold">
            Evening hours
          </p>
          <ul className="mt-3 text-deep/80 text-[0.94rem] space-y-1">
            <li>Mon – Fri · 6:00 – 9:30 PM</li>
            <li>Saturday · 6:00 – 8:00 PM</li>
            <li className="text-deep/60">Sunday closed</li>
          </ul>
        </div>

        <div>
          <p className="text-[0.74rem] uppercase tracking-[0.2em] text-clinic font-semibold">
            Reach us
          </p>
          <ul className="mt-3 text-deep/80 text-[0.94rem] space-y-1">
            <li>
              <a href={telLink} className="hover:text-clinic">
                {clinic.phone.display}
              </a>
            </li>
            <li>
              <a
                href={clinic.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="hover:text-clinic"
              >
                Get directions
              </a>
            </li>
            <li>
              <a
                href={clinic.reviewsLink}
                target="_blank"
                rel="noreferrer"
                className="hover:text-clinic"
              >
                Read Google reviews
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="hair">
        <div className="wrap py-5 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between text-[0.82rem] text-deep/65">
          <p>
            © {new Date().getFullYear()} {clinic.name}. All rights reserved.
          </p>
          <p>Website by Sreeraj.</p>
        </div>
      </div>
    </footer>
  );
}
