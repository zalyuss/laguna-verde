import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { features } from "@/lib/content";
import { FacilityIcon } from "./ui/Icons";

export default function Features() {
  return (
    <section id="facilitati" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading eyebrow={features.eyebrow} title={features.title} />

        <div className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mint text-sage">
                  <FacilityIcon name={f.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-medium text-forest">{f.title}</h3>
                  <p className="mt-1 text-sm text-forest/70">{f.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
