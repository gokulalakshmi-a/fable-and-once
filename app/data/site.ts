export const SITE = {
  name: "FABLE & ONCE",
  tagline: "Stories worth coming back to.",
  description:
    "FABLE & ONCE is a design studio crafting brand identities, creative campaigns and digital experiences that people remember, one idea at a time.",
  keywords: [
    "design agency",
    "brand identity",
    "web design",
    "creative campaigns",
    "storytelling",
  ],
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;
