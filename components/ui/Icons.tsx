import type { ReactElement, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function LeafIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} {...props}>
      <path d="M5 21c0-9 5-15 14-16-1 9-5 15-14 16Z" />
      <path d="M5 21c4-6 8-9 12-10.5" />
    </svg>
  );
}

/* ---- Iconițe facilități ---- */

const facilityIcons: Record<string, ReactElement> = {
  lake: (
    <>
      <path d="M3 7c1.8-1.4 3.7-1.4 5.5 0s3.7 1.4 5.5 0 3.7-1.4 5.5 0" />
      <path d="M3 12c1.8-1.4 3.7-1.4 5.5 0s3.7 1.4 5.5 0 3.7-1.4 5.5 0" />
      <path d="M3 17c1.8-1.4 3.7-1.4 5.5 0s3.7 1.4 5.5 0 3.7-1.4 5.5 0" />
    </>
  ),
  fountain: (
    <>
      <path d="M5 21h14" />
      <path d="M7 21c0-2.5 2.2-4 5-4s5 1.5 5 4" />
      <path d="M9.5 13.5c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5" />
      <path d="M12 11V6" />
      <path d="M12 6c-1.2 0-2-.9-2-2 1.2 0 2 .9 2 2Z" />
      <path d="M12 6c1.2 0 2-.9 2-2-1.2 0-2 .9-2 2Z" />
    </>
  ),
  gazebo: (
    <>
      <path d="M4 10 12 4l8 6" />
      <path d="M6 10v9" />
      <path d="M18 10v9" />
      <path d="M5 19h14" />
      <path d="M6 13.5h12" />
    </>
  ),
  camera: (
    <>
      <path d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  parking: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M9.5 16V8h3.2a2.4 2.4 0 0 1 0 4.8H9.5" />
    </>
  ),
  guests: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.8 19.5c0-3.4 2.8-5.5 6.2-5.5s6.2 2.1 6.2 5.5" />
      <path d="M16.5 5.2a3.2 3.2 0 0 1 0 6.2" />
      <path d="M18 14.2c2.4.6 3.9 2.6 3.9 5.3" />
    </>
  ),
  // Iconițe pentru tipuri de evenimente
  rings: (
    <>
      <circle cx="9.5" cy="14" r="5" />
      <circle cx="15.5" cy="14" r="5" />
      <path d="M8 6.5 9.5 4l1.5 2.5" />
    </>
  ),
  dove: <path d="M12 4c2.8 4 4.6 6.3 4.6 9a4.6 4.6 0 1 1-9.2 0c0-2.7 1.8-5 4.6-9Z" />,
  balloon: (
    <>
      <path d="M12 3.5a5 5 0 0 1 5 5c0 3.6-3 6.2-5 6.7-2-.5-5-3.1-5-6.7a5 5 0 0 1 5-5Z" />
      <path d="M12 15.2v2.3" />
      <path d="M10.8 20.5c0-1 .6-1.5 1.2-2 .6.5 1.2 1 1.2 2" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3.5 13.7 9 19 10.7 13.7 12.5 12 18l-1.7-5.5L5 10.7 10.3 9Z" />
      <path d="M18.5 16.5 19 18l1.5.5L19 19l-.5 1.5L18 19l-1.5-.5L18 18Z" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3.5" y="8" width="17" height="11" rx="2" />
      <path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8" />
      <path d="M3.5 13h17" />
    </>
  ),
};

export function FacilityIcon({ name, className, ...props }: IconProps & { name: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} {...props}>
      {facilityIcons[name] ?? facilityIcons.lake}
    </svg>
  );
}

/* ---- Iconițe UI ---- */

export function PhoneIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} {...props}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function ArrowLeftIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} {...props}>
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

export function ArrowRightIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} {...props}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export function CloseIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function MenuIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function ChevronDownIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} {...props}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

/* ---- Iconițe social (cu umplere) ---- */

export function TikTokIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...props}>
      <path d="M16.5 3c.4 2.3 1.8 3.9 4 4.2v2.7c-1.5.1-2.9-.3-4.2-1v6.2c0 3.3-2.6 5.9-5.9 5.9S4.5 18.4 4.5 15.1s2.6-5.9 5.9-5.9c.3 0 .7 0 1 .1v2.9c-.3-.1-.7-.2-1-.2-1.7 0-3 1.4-3 3.1s1.3 3.1 3 3.1 3-1.4 3-3.1V3h2.6Z" />
    </svg>
  );
}

export function FacebookIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...props}>
      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

export function StarIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...props}>
      <path d="M12 3.6l2.5 5.1 5.6.8-4.05 3.95.96 5.55L12 16.4l-5.07 2.6.96-5.55L3.9 9.5l5.6-.8z" />
    </svg>
  );
}

export function GoogleIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...props}>
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.6 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C39.9 36.2 44 30.7 44 24c0-1.3-.1-2.6-.4-3.5z"
      />
    </svg>
  );
}
