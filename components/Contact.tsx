"use client";

import { useState, type FormEvent } from "react";
import { contact, site } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { PhoneIcon, TikTokIcon, FacebookIcon } from "./ui/Icons";

type Status = "idle" | "sending" | "success" | "error";

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-forest/15 bg-cream/40 px-4 py-2.5 text-forest outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/30";

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium text-forest/80">
      {children}
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <input id={name} name={name} type={type} required={required} className={fieldClass} />
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // ============================================================
    // BACKEND: conectează aici trimiterea formularului.
    //
    // Opțiunea A — Web3Forms (fără server, gratuit):
    //   1. Ia un access_key de pe https://web3forms.com
    //   2. Decomentează blocul de mai jos și pune cheia:
    //
    //   const res = await fetch("https://api.web3forms.com/submit", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ access_key: "CHEIA_TA", ...data }),
    //   });
    //   if (!res.ok) throw new Error("fail");
    //
    // Opțiunea B — Next.js API route + email (ex. Resend):
    //   Creează app/api/contact/route.ts și înlocuiește cu:
    //   const res = await fetch("/api/contact", { method: "POST", body: JSON.stringify(data) });
    // ============================================================

    try {
      // Momentan simulăm trimiterea cu succes (înlocuiește cu unul din blocurile de mai sus).
      console.log("Cerere rezervare:", data);
      await new Promise((r) => setTimeout(r, 700));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={contact.eyebrow} title={contact.title} />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          {/* Formular */}
          <Reveal>
            <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-card sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nume" name="nume" required />
                <Field label="Telefon" name="telefon" type="tel" required />
                <div>
                  <Label htmlFor="tip">Tip eveniment</Label>
                  <select id="tip" name="tip_eveniment" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>
                      Alege…
                    </option>
                    {contact.eventOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <Field label="Data evenimentului" name="data" type="date" />
              </div>

              <div className="mt-5">
                <Label htmlFor="mesaj">Mesaj</Label>
                <textarea
                  id="mesaj"
                  name="mesaj"
                  rows={4}
                  className={fieldClass}
                  placeholder="Spune-ne câteva detalii despre eveniment…"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-6 w-full rounded-full bg-gold px-8 py-3.5 font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#b8923f] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "sending" ? "Se trimite…" : "Trimite cererea"}
              </button>

              {status === "success" && (
                <p className="mt-4 rounded-lg bg-mint px-4 py-3 text-center text-sm text-forest">
                  Mulțumim! Am primit cererea ta și revenim în cel mai scurt timp.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-center text-sm text-red-700">
                  A apărut o eroare. Te rugăm să ne suni la {site.phoneDisplay}.
                </p>
              )}
            </form>
          </Reveal>

          {/* Info contact */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-center gap-8">
              <p className="text-lg leading-relaxed text-forest/80">{contact.text}</p>

              <a href={site.phoneHref} className="group flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-cream transition-colors group-hover:bg-sage">
                  <PhoneIcon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-sm text-forest/60">Sună-ne direct</span>
                  <span className="block font-serif text-2xl text-forest">{site.phoneDisplay}</span>
                </span>
              </a>

              <div>
                <p className="mb-3 text-sm uppercase tracking-wider text-forest/60">Urmărește-ne</p>
                <div className="flex gap-3">
                  <a
                    href={site.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-forest hover:text-cream"
                  >
                    <TikTokIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={site.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-forest hover:text-cream"
                  >
                    <FacebookIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
