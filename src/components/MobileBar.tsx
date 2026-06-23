import { telLink } from "@/lib/clinic";

export default function MobileBar() {
  return (
    <div
      className="fixed bottom-3 left-3 right-3 z-40 sm:hidden rounded-full bg-deep text-butter shadow-lift ring-1 ring-clinic/30 flex items-center"
      role="navigation"
      aria-label="Quick contact"
    >
      <a
        href={telLink}
        className="flex-1 py-3.5 text-center text-[0.92rem] font-semibold"
      >
        Call now
      </a>
      <span className="h-6 w-px bg-butter/20" />
      <a
        href="#book"
        className="flex-1 py-3.5 text-center text-[0.92rem] font-semibold text-apricot"
      >
        Book evening
      </a>
    </div>
  );
}
