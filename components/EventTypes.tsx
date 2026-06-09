import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { eventTypes } from "@/lib/content";
import { FacilityIcon } from "./ui/Icons";

export default function EventTypes() {
  return (
    <section id="evenimente" className="bg-mint py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Evenimente" title="Pentru fiecare ocazie specială" />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {eventTypes.map((ev, i) => (
            <Reveal key={ev.title} delay={(i % 3) * 0.1}>
              <article className="group h-full rounded-2xl bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-mint text-sage transition-colors group-hover:bg-sage group-hover:text-white">
                  <FacilityIcon name={ev.icon} className="h-7 w-7" />
                </span>
                <h3 className="font-serif text-2xl text-forest">{ev.title}</h3>
                <p className="mt-2 text-forest/70">{ev.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
