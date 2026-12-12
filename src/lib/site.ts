export const site = {
  name: "Pixora",
  url: "https://pixorauz.vercel.app",
  email: "hello@pixora.studio",
  phone: "+351 213 400 182",
  phoneHref: "tel:+351213400182",
  address: ["Rua da Boavista 71, 3º", "1200-066 Lisboa, Portugal"],
  description:
    "Pixora is an independent design and engineering studio in Lisbon. We build websites, digital products and brand identities for ambitious teams.",
} as const;

export type NavItem = { href: string; label: string };

export const mainNav: NavItem[] = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
