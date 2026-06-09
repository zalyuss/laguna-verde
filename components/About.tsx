import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { about } from "@/lib/content";

export default function About() {
  return (
    <section id="despre" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-forest/80">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.05 * i}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
