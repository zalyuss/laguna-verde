/**
 * Conținutul site-ului într-un singur loc.
 * Editează textele de aici fără să umbli prin componente.
 *
 * NOTĂ: site-ul folosește DOAR clipuri video (fără fotografii).
 */

export const site = {
  name: "Laguna Verde",
  fullName: "Laguna Verde Craiova",
  phoneDisplay: "0734 469 337",
  phoneHref: "tel:+40734469337",
  area: "Craiova, Dolj",
  tiktokHandle: "@lagunaverdecraiova",
  tiktok: "https://www.tiktok.com/@lagunaverdecraiova",
  // TODO: înlocuiește cu URL-ul exact al paginii de Facebook
  facebook: "https://www.facebook.com/lagunaverdecraiova",
  // Folosit pentru date structurate SEO și Open Graph
  url: "https://lagunaverdecraiova.ro",
  // Link către recenziile de pe Google (editează dacă se schimbă)
  googleReviews:
    "https://www.google.com/travel/search?gsas=1&ts=CAESCAoCCAMKAggDGiAKABIcEhQKBwjqDxAGGBwSBwjqDxAGGB0YATIECAAQAA&qs=MhNDZ29JNjdlTTR0VDh6WVJfRUFFOAI&ap=MAC6AQdyZXZpZXdz&ictx=111&biw=1920&bih=953&ved=0CAAQ5JsGahcKEwiY0-uuvPqUAxUAAAAAHQAAAAAQKw",
};

export const navLinks = [
  { label: "Acasă", href: "#acasa" },
  { label: "Despre", href: "#despre" },
  { label: "Evenimente", href: "#evenimente" },
  { label: "Video", href: "#pe-viu" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  title: "Locul unde momentele devin amintiri",
  subtitle:
    "Cea mai frumoasă locație de evenimente din Craiova — în mijlocul naturii, lângă lac, într-un cadru de poveste.",
  // Imagine folosită doar pentru Open Graph / date structurate (posterul clipului)
  image: "/videos/eveniment-poster.jpg",
  imageAlt:
    "Aranjament cu arcadă și baloane pastelate pentru eveniment la Laguna Verde Craiova",
  // Fundal video (cu poster pentru fallback / mișcare redusă)
  video: { mp4: "/videos/eveniment.mp4", poster: "/videos/eveniment-poster.jpg" },
  primaryCta: { label: "Cere ofertă", href: "#contact" },
  secondaryCta: { label: "Vezi pe viu", href: "#pe-viu" },
};

export const about = {
  eyebrow: "Despre noi",
  title: "Un colț de natură făcut pentru evenimente",
  paragraphs: [
    "Laguna Verde este cea mai nouă locație de evenimente din Craiova — un spațiu generos în mijlocul naturii, așezat chiar lângă lac.",
    "Grădini amenajate cu grijă, statui clasice albe, fântână arteziană, foișoare și o arcadă florală pentru nunți: totul într-un cadru liniștit, elegant și de poveste.",
  ],
};

export const eventTypes = [
  {
    icon: "rings",
    title: "Nunți",
    text: "Spune „Da” sub arcada florală, într-un decor natural de neuitat.",
  },
  {
    icon: "dove",
    title: "Botezuri",
    text: "O zi specială pentru cei mici, în grădini liniștite și luminoase.",
  },
  {
    icon: "balloon",
    title: "Aniversări",
    text: "Sărbătorește printre trandafiri și verdeață, alături de cei dragi.",
  },
  {
    icon: "sparkles",
    title: "Petreceri private",
    text: "Spațiu generos pe gazon, sub cerul liber, pentru orice ocazie.",
  },
  {
    icon: "briefcase",
    title: "Evenimente corporate",
    text: "Un cadru elegant și relaxant pentru întâlnirile companiei tale.",
  },
];

export const showcase = {
  eyebrow: "Pe viu",
  title: "Vezi atmosfera în mișcare",
  text: "Câteva momente filmate chiar la Laguna Verde — de la liniștea de lângă lac până la decorurile pregătite pentru evenimentele voastre.",
  video: {
    mp4: "/videos/lac.mp4",
    poster: "/videos/lac-poster.jpg",
    alt: "Lacul și grădinile de la Laguna Verde Craiova",
  },
  cta: { label: "Cere ofertă", href: "#contact" },
};

export const features = {
  eyebrow: "De ce Laguna Verde",
  title: "Un cadru gândit până la ultimul detaliu",
  items: [
    {
      icon: "lake",
      title: "Cadru natural lângă lac",
      text: "Verdeață, liniște și priveliște spre lac.",
    },
    {
      icon: "fountain",
      title: "Grădini cu statui și fântână",
      text: "Statui clasice albe și fântână arteziană.",
    },
    {
      icon: "gazebo",
      title: "Foișoare",
      text: "Zone umbrite, perfecte pentru relaxare și foto.",
    },
    {
      icon: "camera",
      title: "Zone foto",
      text: "Decoruri naturale pentru amintiri de poveste.",
    },
    {
      icon: "parking",
      title: "Parcare",
      text: "Spațiu de parcare comod pentru invitații tăi.",
    },
    {
      icon: "guests",
      title: "Capacitate generoasă",
      text: "Spațiu amplu pentru evenimente mari și mici.",
    },
  ],
};

// Recenzii reale ale clienților (Google), ușor ajustate pentru afișare.
export const testimonials = [
  {
    quote:
      "Super locație! Am făcut evenimente acolo, notă 10. Curățenie și organizare super — tot ce ceri și stabilești cu organizatorii. Recomand!",
    author: "— Robert Preda",
  },
  {
    quote:
      "Mi-am aniversat ziua chiar ieri — totul superb, de la locație (ca în Parcul Romanescu) până la mâncare și servire. Recomand cu drag!",
    author: "— Adrian Adi",
  },
  {
    quote:
      "Liniște, natură, atmosferă și distracție sunt cuvintele care definesc această locație. Personalul impecabil, mereu zâmbitor și primitor!",
    author: "— Ionela Brat",
  },
  {
    quote:
      "O locație absolut superbă, un mediu foarte liniștitor și primitor! Profesionalism la cel mai înalt nivel!",
    author: "— Ana Maria Serban",
  },
  {
    quote: "O locație splendidă și plină de oameni minunați! Recomand cu drag!",
    author: "— Daniel Berceanu",
  },
  {
    quote: "O locație deosebită, un mediu primitor și prietenos! Recomand!",
    author: "— Andreea Manda",
  },
];

export const location = {
  eyebrow: "Locație",
  title: "Ne găsești în Craiova, Dolj",
  text: "Suntem la marginea Craiovei, într-un cadru natural lângă lac. Sună-ne pentru indicații și o vizită la fața locului.",
  // TODO: înlocuiește cu embed-ul exact al adresei
  // (Google Maps → caută locația → Share → Embed a map → copiază link-ul din src)
  mapSrc:
    "https://www.google.com/maps?q=Craiova%2C%20Dolj%2C%20Rom%C3%A2nia&output=embed",
};

export const contact = {
  eyebrow: "Contact & Rezervare",
  title: "Hai să planificăm evenimentul tău",
  text: "Completează formularul și revenim cu o ofertă personalizată. Sau sună-ne direct — îți răspundem cu drag.",
  eventOptions: [
    "Nuntă",
    "Botez",
    "Aniversare",
    "Petrecere privată",
    "Eveniment corporate",
    "Altul",
  ],
};
