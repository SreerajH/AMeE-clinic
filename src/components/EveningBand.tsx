import { clinic } from "@/lib/clinic";

/* The can't-miss strip. Apricot-accented. Spells out the evening-only hours. */

export default function EveningBand() {
  const items = [
    { day: "Mon – Fri", time: "6:00 – 9:30 PM" },
    { day: "Saturday", time: "6:00 – 8:00 PM" },
    { day: "Sunday", time: "Closed" },
    { day: "Note", time: clinic.hours.note },
  ];

  return (
    <section
      aria-label="Evening clinic timings"
      className="bg-deep text-butter relative overflow-hidden"
    >
      <div className="absolute inset-y-0 left-0 w-1.5 bg-apricot" />
      <div className="wrap py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3 shrink-0">
            <span className="evening-dot" />
            <span className="eyebrow text-apricot">Evening clinic</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-4 md:flex md:items-center md:gap-x-10">
            {items.map((i) => (
              <div key={i.day} className="leading-tight">
                <div className="text-[0.72rem] uppercase tracking-[0.2em] text-butter/60">
                  {i.day}
                </div>
                <div className="font-display text-[1.08rem] font-semibold mt-0.5">
                  {i.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
