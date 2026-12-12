import type { ServiceId } from "./services";

export type CoverVariant =
  | "fintech"
  | "fashion"
  | "health"
  | "coffee"
  | "energy"
  | "architecture";

export type Project = {
  slug: string;
  client: string;
  title: string;
  tagline: string;
  industry: string;
  location: string;
  year: number;
  duration: string;
  services: ServiceId[];
  cover: CoverVariant;
  /** Two-colour palette used by the generated cover artwork. */
  palette: { from: string; to: string; ink: string };
  challenge: string;
  approach: string[];
  outcome: string;
  results: { value: string; label: string }[];
  testimonial?: { quote: string; name: string; role: string };
};

export const projects: Project[] = [
  {
    slug: "halden",
    client: "Halden",
    title: "Banking that understands irregular income",
    tagline: "A mobile bank and web dashboard for freelancers.",
    industry: "Fintech",
    location: "Copenhagen",
    year: 2026,
    duration: "7 months",
    services: ["ui-ux-design", "web-development", "branding"],
    cover: "fintech",
    palette: { from: "#7c5cff", to: "#2e8bff", ink: "#0d0b1f" },
    challenge:
      "Freelancers make up a fifth of Denmark's workforce, yet most banking apps assume a monthly salary. Halden had a licence and a strong team, but its beta app tested poorly: users couldn't tell how much of their balance was actually theirs to spend after tax.",
    approach: [
      "We interviewed 34 freelancers across design, trades and care work and found one shared anxiety: tax day. That became the product's organising idea.",
      "The redesigned app splits every incoming payment into Spendable, Tax and Buffer pots automatically, with the split explained in plain language.",
      "We rebuilt the marketing site and the web dashboard in Next.js on a shared component library, so new features ship to both surfaces at once.",
    ],
    outcome:
      "Halden left beta four months after launch. Customers now set aside tax without thinking about it, and support tickets about balances dropped sharply.",
    results: [
      { value: "4.8", label: "App Store rating from 2,100 reviews" },
      { value: "61%", label: "Fewer balance-related support tickets" },
      { value: "38k", label: "Accounts opened in the first year" },
    ],
    testimonial: {
      quote:
        "Pixora found the one feeling our customers shared and built the whole product around it. Our board still references their research deck.",
      name: "Freja Lindqvist",
      role: "Chief Product Officer, Halden",
    },
  },
  {
    slug: "mirela-atelier",
    client: "Mirela Atelier",
    title: "Slow fashion with a fast storefront",
    tagline: "E-commerce for a made-to-order womenswear label.",
    industry: "Fashion",
    location: "Porto",
    year: 2025,
    duration: "4 months",
    services: ["web-development", "ui-ux-design"],
    cover: "fashion",
    palette: { from: "#d9a0ff", to: "#6d4bff", ink: "#160d22" },
    challenge:
      "Mirela makes every garment to order in a Porto workshop. Their old storefront hid the six-week lead time until checkout, and abandoned carts were costing them roughly a third of potential orders.",
    approach: [
      "We moved the making process to the front: each product page shows who cuts, sews and finishes the piece, and when it will arrive.",
      "A fit assistant replaces the size chart with three questions, cutting returns on a made-to-order range where returns are expensive.",
      "The headless Shopify build serves editorial pages from Sanity, so the team publishes lookbooks without a developer.",
    ],
    outcome:
      "Being upfront about the wait turned it into part of the appeal. Conversion rose and returns fell in the first season.",
    results: [
      { value: "+42%", label: "Checkout conversion" },
      { value: "−27%", label: "Size-related returns" },
      { value: "0.9s", label: "Median largest contentful paint" },
    ],
  },
  {
    slug: "kinetica",
    client: "Kinetica",
    title: "Physiotherapy that follows you home",
    tagline: "A telehealth platform pairing patients with physios.",
    industry: "Healthcare",
    location: "Amsterdam",
    year: 2025,
    duration: "9 months",
    services: ["ui-ux-design", "web-development"],
    cover: "health",
    palette: { from: "#3fd0ff", to: "#5a5cff", ink: "#081420" },
    challenge:
      "Most physiotherapy happens between appointments, and most patients stop their home exercises within a fortnight. Kinetica wanted a platform that kept patients going and gave clinicians a view of their progress.",
    approach: [
      "We ran diary studies with 18 patients recovering from knee and shoulder surgery to see where motivation broke down.",
      "Exercise sessions became short, guided videos with a camera-based rep counter and a pain check after every set.",
      "Clinicians get a calm triage dashboard that flags only the patients who need a call this week.",
    ],
    outcome:
      "Patients kept up their programmes far longer, and the clinic network behind Kinetica expanded the platform to all 40 of its locations.",
    results: [
      { value: "3.1×", label: "Longer programme adherence" },
      { value: "40", label: "Clinics live on the platform" },
      { value: "AA", label: "WCAG 2.2 conformance" },
    ],
    testimonial: {
      quote:
        "They designed for a patient in pain at nine at night, not for a demo. That's why it works.",
      name: "Dr. Joost van Riel",
      role: "Clinical Director, Kinetica",
    },
  },
  {
    slug: "fjord-coffee",
    client: "Fjord Coffee Roasters",
    title: "An identity roasted in small batches",
    tagline: "Brand identity and packaging for a Bergen roastery.",
    industry: "Food and drink",
    location: "Bergen",
    year: 2024,
    duration: "10 weeks",
    services: ["branding"],
    cover: "coffee",
    palette: { from: "#8f7bff", to: "#1fb6ff", ink: "#0a1018" },
    challenge:
      "Fjord's coffee was winning competitions but its bags looked like everyone else's kraft paper. As they moved into supermarkets, they needed a shelf presence that kept the craft without the cliché.",
    approach: [
      "Each origin got a contour line drawn from the elevation profile of the farm it comes from, so every bag carries a small, true map.",
      "A custom display face with squared terminals echoes Norwegian road signage and stays legible at shelf distance.",
      "We built a packaging system that lets the team design a new single-origin bag in under an hour.",
    ],
    outcome:
      "Fjord launched in 120 stores across Norway with packaging that sells the story before the coffee is opened.",
    results: [
      { value: "120", label: "Retail stores at launch" },
      { value: "2", label: "European packaging design awards" },
      { value: "<1h", label: "To design a new origin bag" },
    ],
  },
  {
    slug: "lumen-grid",
    client: "Lumen Grid",
    title: "Making shared solar easy to read",
    tagline: "An energy dashboard for community solar co-ops.",
    industry: "Climate tech",
    location: "Berlin",
    year: 2026,
    duration: "5 months",
    services: ["ui-ux-design", "web-development"],
    cover: "energy",
    palette: { from: "#5b8cff", to: "#9d6bff", ink: "#0a0c1f" },
    challenge:
      "Lumen Grid runs the software behind 60 community solar co-operatives. Members own panels together but couldn't see what their share produced or earned, and co-op boards were drowning in spreadsheet requests.",
    approach: [
      "We designed a member view around one question: what did my share do this month? Generation, savings and CO₂ avoided, in that order.",
      "Board members get forecasting tools and one-click reports for annual general meetings.",
      "The dashboard streams half-hourly meter data and renders hundreds of charts without dropping frames on mid-range phones.",
    ],
    outcome:
      "Member logins rose sharply and co-op boards now produce AGM reports in minutes instead of days.",
    results: [
      { value: "5×", label: "Monthly active members" },
      { value: "60", label: "Co-operatives on the platform" },
      { value: "−90%", label: "Time spent on AGM reporting" },
    ],
  },
  {
    slug: "tessera",
    client: "Tessera Architects",
    title: "A portfolio built like a floor plan",
    tagline: "Rebrand and website for an architecture practice.",
    industry: "Architecture",
    location: "Lisbon",
    year: 2024,
    duration: "3 months",
    services: ["branding", "web-development"],
    cover: "architecture",
    palette: { from: "#b8a6ff", to: "#3a7bff", ink: "#0c0b16" },
    challenge:
      "Tessera had won major public commissions but its website was a slow image gallery that said nothing about how the practice thinks. It was losing competition shortlists to firms with half its portfolio.",
    approach: [
      "The new identity is drawn from a modular tile, the tessera, that rearranges into the logo, the grid and the layouts.",
      "Project pages read like a site visit: context, constraints, drawings, then photography, with the reasoning behind each decision.",
      "Images are served at the right size for every screen, cutting page weight by more than 80 percent.",
    ],
    outcome:
      "Tessera has been shortlisted for five of its last seven competition entries since relaunch.",
    results: [
      { value: "5/7", label: "Competition shortlists since launch" },
      { value: "−84%", label: "Average page weight" },
      { value: "+2.3×", label: "Time spent on project pages" },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
