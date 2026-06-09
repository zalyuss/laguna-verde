"use client";

import { useEffect, useRef } from "react";

/**
 * Video care umple containerul părinte (care trebuie să fie `relative`).
 * - autoplay, mut, în buclă, inline (cerințe pentru redare automată pe mobil)
 * - forțăm `muted` + `play()` din cod, pentru că atributul React `muted`
 *   nu garantează mereu autoplay-ul, iar unele browsere blochează altfel.
 * - posterul se vede instant, până pornește videoul.
 */
export default function VideoBackground({
  src,
  poster,
  alt = "",
  objectPosition = "center",
  preload = "auto",
}: {
  src: string;
  poster: string;
  alt?: string;
  objectPosition?: string;
  preload?: "none" | "metadata" | "auto";
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true; // necesar pentru autoplay
    const play = () => {
      v.play().catch(() => {
        /* dacă browserul blochează totuși, posterul rămâne vizibil */
      });
    };
    if (v.readyState >= 2) play();
    else v.addEventListener("loadeddata", play, { once: true });
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      style={{ objectPosition }}
      autoPlay
      muted
      loop
      playsInline
      preload={preload}
      poster={poster}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
