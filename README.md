# Pixora — creative agency website

Marketing site for Pixora, a fictional design and engineering studio. Built with
Next.js (App Router, Cache Components), TypeScript, Tailwind CSS v4, Framer Motion
and Lucide React.

## Scripts

```bash
npm run dev        # local development
npm run lint       # ESLint
npm run typecheck  # generate route types, then tsc --noEmit
npm run build      # production build
npm start          # serve the production build
```

## Structure

- `src/app` — routes: `/`, `/services`, `/work`, `/work/[slug]` (6 statically generated case studies), `/about`, `/contact`, plus `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.svg` and `not-found.tsx`.
- `src/components` — `layout/` (header, footer), `ui/` (Button, Container, PageHero, SectionIntro, Reveal, CtaBand, Logo), and feature folders for home, services, work, about and contact.
- `src/lib` — all content and logic: `site.ts`, `services.ts`, `projects.ts`, `contact.ts` (validation and submission).

## Notes

- The hero's pixel field is a single canvas, throttled to ~30 fps, paused offscreen, and static under `prefers-reduced-motion`.
- Project covers are generated from each project's palette (`ProjectCover.tsx`), so the portfolio ships no images.
- The contact form validates on the client. `submitInquiry` in `src/lib/contact.ts` currently resolves locally; point it at a form endpoint or a Server Action to deliver messages.
