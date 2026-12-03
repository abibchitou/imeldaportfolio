export interface SocialLink {
  label: string;
  href: string | null; // null = à renseigner avant mise en ligne
}

export const siteConfig = {
  name: "IMELDA BATAMOUSSI",
  role: "SCÉNARISTE · AUTRICE",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://imelda-batamoussi.vercel.app",
  tagline: "Des histoires qui interrogent le réel et révèlent l'humain.",
  shortBio:
    "Je suis Imelda BATAMOUSSI, scénariste béninoise. J'explore les histoires, les imaginaires et les expériences humaines à travers différents formats narratifs.",
  contactCta: "Et si nous racontions une nouvelle histoire ?",
  // Variables d'environnement à renseigner dès réception des coordonnées exactes
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || null,
    whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || null,
  },
  socials: [
    { label: "Instagram", href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || null },
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || null },
    { label: "TikTok", href: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK || null },
    { label: "YouTube", href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || null },
  ] as SocialLink[],
  media: {
    heroPortrait: null as string | null, // ex: "/images/portraits/imelda-hero.jpg"
    aboutPortrait: null as string | null, // ex: "/images/portraits/imelda-about.jpg"
  },
};