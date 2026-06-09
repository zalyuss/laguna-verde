"use client";

import { useEffect, useState } from "react";
import Logo from "./ui/Logo";
import { navLinks, site } from "@/lib/content";
import { MenuIcon, CloseIcon, PhoneIcon } from "./ui/Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fundal opac când s-a derulat sau când meniul mobil e deschis
  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-cream/95 shadow-card backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#acasa" aria-label="Laguna Verde — acasă" onClick={() => setOpen(false)}>
          <Logo textClassName={solid ? "text-forest" : "text-white"} />
        </a>

        {/* Navigație desktop */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7 text-sm font-medium">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`transition-colors hover:text-gold ${
                    solid ? "text-forest" : "text-white"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#b8923f]"
          >
            <PhoneIcon className="h-4 w-4" />
            Sună acum
          </a>
        </div>

        {/* Buton meniu mobil */}
        <button
          type="button"
          className={`md:hidden ${solid ? "text-forest" : "text-white"}`}
          aria-label={open ? "Închide meniul" : "Deschide meniul"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        </button>
      </nav>

      {/* Meniu mobil */}
      {open && (
        <div className="animate-fade-down border-t border-black/5 bg-cream md:hidden">
          <ul className="flex flex-col px-5 py-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-medium text-forest transition-colors hover:text-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-5">
            <a
              href={site.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-semibold text-white"
            >
              <PhoneIcon className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
