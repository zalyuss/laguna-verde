import Logo from "./ui/Logo";
import { navLinks, site } from "@/lib/content";
import { PhoneIcon, TikTokIcon, FacebookIcon } from "./ui/Icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest text-cream/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo textClassName="text-cream" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            Locație de evenimente în mijlocul naturii, lângă lac, în Craiova.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-lg text-cream">Navigare</h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-lg text-cream">Contact</h3>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 text-sm transition-colors hover:text-gold"
          >
            <PhoneIcon className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
          <p className="mt-2 text-sm text-cream/60">{site.area}</p>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-lg text-cream">Social</h3>
          <div className="flex gap-3">
            <a
              href={site.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-gold hover:text-gold"
            >
              <TikTokIcon className="h-5 w-5" />
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-gold hover:text-gold"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
          </div>
          <p className="mt-3 text-sm text-cream/60">{site.tiktokHandle}</p>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-center text-xs text-cream/50">
          © {year} {site.fullName}. Toate drepturile rezervate.
        </p>
      </div>
    </footer>
  );
}
