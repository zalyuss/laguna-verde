import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { location, site } from "@/lib/content";
import { PhoneIcon } from "./ui/Icons";

export default function Location() {
  return (
    <section id="locatie" className="bg-mint py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow={location.eyebrow} title={location.title} align="left" />
          <Reveal delay={0.05}>
            <p className="mt-6 text-lg leading-relaxed text-forest/80">{location.text}</p>
            <a
              href={site.phoneHref}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 font-semibold text-cream transition-colors hover:bg-forest/90"
            >
              <PhoneIcon className="h-5 w-5" />
              {site.phoneDisplay}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-2xl shadow-soft">
            <iframe
              src={location.mapSrc}
              title="Harta Laguna Verde Craiova"
              className="aspect-[4/3] w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
