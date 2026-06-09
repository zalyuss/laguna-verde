"use client";

import { useReducedMotion } from "framer-motion";
import { LeafIcon } from "./ui/Icons";

const leaves = [
  { top: "14%", left: "7%", size: 40, delay: 0, opacity: 0.18, duration: 9 },
  { top: "24%", left: "84%", size: 56, delay: 1.4, opacity: 0.14, duration: 11 },
  { top: "62%", left: "12%", size: 32, delay: 2.2, opacity: 0.16, duration: 8 },
  { top: "70%", left: "78%", size: 44, delay: 0.8, opacity: 0.12, duration: 12 },
  { top: "40%", left: "50%", size: 28, delay: 3, opacity: 0.1, duration: 10 },
];

export default function FloatingLeaves() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {leaves.map((l, i) => (
        <LeafIcon
          key={i}
          className="absolute animate-float text-mint"
          style={{
            top: l.top,
            left: l.left,
            width: l.size,
            height: l.size,
            opacity: l.opacity,
            animationDelay: `${l.delay}s`,
            animationDuration: `${l.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
