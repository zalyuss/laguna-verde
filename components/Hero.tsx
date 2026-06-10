"use client";

import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/lib/content";
import FloatingLeaves from "./FloatingLeaves";
import VideoBackground from "./VideoBackground";
import { ChevronDownIcon } from "./ui/Icons";

export default function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
  };
  const item = {
    hidden: reduce ? {} : { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="acasa"
      className="relative flex h-[100svh] min-h-[600px] items-center justify-center overflow-hidden"
    >
      {/* Fundal video (clipul de eveniment) */}
      <div className="absolute inset-0 scale-105">
        <VideoBackground
          src={hero.video.mp4}
          poster={hero.video.poster}
          alt={hero.imageAlt}
          objectPosition="center 62%"
          preload="auto"
        />
      </div>

      {/* Overlay verde pentru lizibilitate */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/45 to-forest/75" />

      <FloatingLeaves />

      {/* Conținut */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-3xl px-5 text-center text-white"
      >
        <motion.p
          variants={item}
          className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-gold"
        >
          Laguna Verde · Craiova
        </motion.p>
        <motion.h1
          variants={item}
          className="font-serif text-4xl leading-[1.1] [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {hero.title}
        </motion.h1>
        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-xl text-base text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.5)] sm:text-lg"
        >
          {hero.subtitle}
        </motion.p>
        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href={hero.primaryCta.href}
            className="w-full rounded-full bg-gold px-8 py-3.5 font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            {hero.primaryCta.label}
          </a>
          <a
            href={hero.secondaryCta.href}
            className="w-full rounded-full border border-white/70 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-forest sm:w-auto"
          >
            {hero.secondaryCta.label}
          </a>
        </motion.div>
      </motion.div>

      {/* Indicator scroll */}
      <a
        href="#despre"
        aria-label="Derulează în jos"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-white/80 transition-colors hover:text-white"
      >
        <ChevronDownIcon className="h-7 w-7 animate-bounce-slow" />
      </a>
    </section>
  );
}
