import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import VideoBackground from "./VideoBackground";
import { showcase } from "@/lib/content";

export default function VideoShowcase() {
  return (
    <section id="pe-viu" className="bg-forest py-20 text-cream sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow={showcase.eyebrow} title={showcase.title} align="left" light />
          <Reveal delay={0.05}>
            <p className="mt-6 text-lg leading-relaxed text-cream/80">{showcase.text}</p>
            <a
              href={showcase.cta.href}
              className="mt-7 inline-flex rounded-full bg-gold px-7 py-3 font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              {showcase.cta.label}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="flex justify-center md:justify-end">
          <div className="relative aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-[1.75rem] border border-gold/30 shadow-soft">
            <VideoBackground
              src={showcase.video.mp4}
              poster={showcase.video.poster}
              alt={showcase.video.alt}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
