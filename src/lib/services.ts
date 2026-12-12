export type ServiceId = "web-development" | "ui-ux-design" | "branding";

export type Service = {
  id: ServiceId;
  title: string;
  short: string;
  summary: string;
  description: string;
  deliverables: string[];
  tools: string[];
  timeline: string;
  startingAt: string;
};

export const services: Service[] = [
  {
    id: "web-development",
    title: "Web Development",
    short: "Fast, accessible sites and web apps on a modern stack.",
    summary:
      "Marketing sites, platforms and product front-ends that load fast, rank well and stay easy to change.",
    description:
      "We write production code the way we design: deliberately. Every build ships with a component library your team can extend, a CMS your editors enjoy using, and performance budgets we hold ourselves to after launch.",
    deliverables: [
      "Next.js and React applications",
      "Headless CMS setup and editor training",
      "Component libraries with documentation",
      "Core Web Vitals and accessibility audits",
      "Analytics, SEO and launch support",
    ],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity", "Vercel"],
    timeline: "8 to 16 weeks",
    startingAt: "€24k",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    short: "Interfaces grounded in research and tested with real people.",
    summary:
      "Product strategy, interaction design and design systems for apps that people return to.",
    description:
      "We start with the people who will use the product, not with screens. Interviews, journey maps and prototypes come first, so that by the time we reach high-fidelity design the hard decisions have been tested and settled.",
    deliverables: [
      "User research and usability testing",
      "Information architecture and user flows",
      "Interactive prototypes",
      "High-fidelity interface design",
      "Design systems in Figma with tokens",
    ],
    tools: ["Figma", "Maze", "Dovetail", "Rive", "Storybook"],
    timeline: "6 to 12 weeks",
    startingAt: "€18k",
  },
  {
    id: "branding",
    title: "Branding",
    short: "Identities with a clear idea behind every mark and colour.",
    summary:
      "Positioning, naming, visual identity and guidelines that hold up from a favicon to a billboard.",
    description:
      "A brand is a set of decisions people can recognise. We help you make those decisions on purpose, from what you stand for and how you sound to the logo, type and motion that carry it, then document it so anyone can use it well.",
    deliverables: [
      "Brand strategy and positioning",
      "Naming and verbal identity",
      "Logo, typography and colour systems",
      "Motion and illustration language",
      "Brand guidelines and asset libraries",
    ],
    tools: ["Illustrator", "Glyphs", "After Effects", "Figma", "Notion"],
    timeline: "5 to 10 weeks",
    startingAt: "€15k",
  },
];

export const serviceById = (id: ServiceId) =>
  services.find((s) => s.id === id) as Service;

export const processSteps = [
  {
    title: "Discover",
    duration: "1–2 weeks",
    body: "Workshops, stakeholder interviews and a look at your data. We leave with a written brief everyone has agreed to.",
  },
  {
    title: "Define",
    duration: "1–3 weeks",
    body: "Strategy, architecture and the core concept. Rough prototypes test the riskiest assumptions before we polish anything.",
  },
  {
    title: "Design and build",
    duration: "4–10 weeks",
    body: "Design and engineering in weekly cycles, with a working preview you can click through from the second week.",
  },
  {
    title: "Launch and grow",
    duration: "Ongoing",
    body: "A measured release, a handover your team can own, and a 60-day support window to tune what real usage teaches us.",
  },
];

export const engagements = [
  {
    name: "Project",
    price: "From €15k",
    body: "A defined scope with a fixed price and timeline. Best for launches, rebrands and new products.",
  },
  {
    name: "Design sprint",
    price: "€9.5k",
    body: "Five days to take one hard question from problem to tested prototype, with a recommendation at the end.",
  },
  {
    name: "Retainer",
    price: "From €7k / month",
    body: "A dedicated designer and engineer working inside your team on a rolling roadmap, reviewed monthly.",
  },
];

export const faqs = [
  {
    q: "How soon can you start?",
    a: "We usually book new projects four to six weeks ahead. Design sprints can often start within two weeks. Tell us your deadline and we'll be honest about whether we can meet it.",
  },
  {
    q: "Do you work with teams outside Portugal?",
    a: "Most of our clients are in the EU, the UK and North America. We overlap at least four working hours with your time zone and travel for kick-off workshops when it helps.",
  },
  {
    q: "Can you work with our in-house developers?",
    a: "Yes. We often design and build the foundations, then pair with your engineers so they own the codebase after launch. Every project ends with documentation and a recorded walkthrough.",
  },
  {
    q: "What does a typical team look like?",
    a: "A project lead, one or two designers and one or two engineers. You speak to the people doing the work, not an account manager relaying messages.",
  },
];
