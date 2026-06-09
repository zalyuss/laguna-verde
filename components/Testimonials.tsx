"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { testimonials, site } from "@/lib/content";
import { ArrowLeftIcon, ArrowRightIcon, GoogleIcon, StarIcon } from "./ui/Icons";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const count = testimonials.length;

  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  // Rotire automată (la fiecare 7s)
  useEffect(() => {
    if (count <= 1) return;
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [count, next]);

  const t = testimonials[index];

  return (
    <section className="bg-forest py-20 text-cream sm:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gold">
          Testimoniale
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl">Ce spun invitații noștri</h2>

        {/* Badge Google + stele */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-cream/80">
          <span className="inline-flex items-center gap-2">
            <GoogleIcon className="h-5 w-5" />
            <span className="text-sm">Recenzii reale de pe Google</span>
          </span>
          <span className="flex gap-0.5 text-gold" aria-label="5 din 5 stele">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="h-4 w-4" />
            ))}
          </span>
        </div>

        <span className="mx-auto mb-12 mt-6 block h-px w-20 bg-gold" aria-hidden />

        <div className="relative min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <p className="font-serif text-2xl italic leading-relaxed text-cream/95 sm:text-3xl">
                “{t.quote}”
              </p>
              <footer className="mt-6 text-sm uppercase tracking-wider text-cream/60">
                {t.author}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={prev}
            aria-label="Recenzia anterioară"
            className="rounded-full border border-cream/30 p-2.5 transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Recenzia ${i + 1}`}
                className={`h-2 w-2 rounded-full transition-colors ${
                  i === index ? "bg-gold" : "bg-cream/30"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Recenzia următoare"
            className="rounded-full border border-cream/30 p-2.5 transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>

        <a
          href={site.googleReviews}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3 text-sm font-medium text-cream transition-colors hover:border-gold hover:text-gold"
        >
          <GoogleIcon className="h-4 w-4" />
          Vezi toate recenziile pe Google
        </a>
      </div>
    </section>
  );
}
