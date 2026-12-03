export interface NavItem {
  label: string;
  href: string;
}

export const mainNavigation: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Univers créatif", href: "/creative-universe" },
  { label: "Contact", href: "/contact" },
];