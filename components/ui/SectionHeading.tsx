import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  const centered = align === "center";

  return (
    <Reveal className={centered ? "text-center" : "text-left"}>
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-medium uppercase tracking-[0.2em] ${
            light ? "text-gold" : "text-sage"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl leading-tight sm:text-4xl md:text-[2.75rem] ${
          light ? "text-cream" : "text-forest"
        }`}
      >
        {title}
      </h2>
      <span
        className={`mt-5 block h-px w-20 bg-gold ${centered ? "mx-auto" : ""}`}
        aria-hidden
      />
    </Reveal>
  );
}
