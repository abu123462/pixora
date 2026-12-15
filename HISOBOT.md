# PIXORA: loyiha hisoboti

## 1. Umumiy ma'lumot
- **Loyiha:** PIXORA, raqamli kreativ agentlik uchun premium veb-sayt (fiktiv agentlik).
- **Jonli sayt:** https://pixorauz.vercel.app
- **GitHub (Vercel shu repodan avtomatik deploy qiladi):** https://github.com/abu123462/pixora.uz
- **Zaxira repo:** https://github.com/abu123462/pixora (kodi bir xil)
- **Hosting:** Vercel, bepul Hobby tarif. `main` branchga har bir push qilinganda sayt taxminan 30 soniyada avtomatik yangilanadi.

## 2. Texnologiyalar
- Next.js 16.5 (App Router, Turbopack, `cacheComponents: true`)
- React 19, TypeScript
- Tailwind CSS 4 (sozlamalar CSS ichidagi `@theme` orqali, alohida `tailwind.config` fayli yo'q)
- Framer Motion (animatsiyalar), Lucide React (ikonkalar)
- Shriftlar: Bricolage Grotesque (sarlavhalar), Instrument Sans (matn), `next/font` orqali yuklanadi

## 3. Dizayn
- Qorong'i fon (`#07060d`) ustida binafsha (`#8b6cff`) va elektr-ko'k (`#2e8bff`) aksentlar.
- Katta tipografiya, glassmorphism (`glass` utility), scroll paytida chiqadigan animatsiyalar.
- Asosiy hero'da canvas'da chizilgan "PixelField" animatsiyasi:
  - ~30fps da ishlaydi va ekrandan chiqqanda to'xtaydi;
  - "reduced motion" yoqilgan bo'lsa harakatsiz bo'ladi;
  - nurlanish sichqonchaga ergashadi.
- Telefon, planshet va kompyuterga moslashgan (responsive). Telefonda ochiladigan menyu bor.

## 4. Sahifalar
| Yo'l | Mazmuni |
|---|---|
| `/` | Animatsiyali hero, xizmatlar, mijozlar lentasi, tanlangan ishlar, CTA |
| `/services` | Web Development, UI/UX Design, Branding; jarayon, hamkorlik turlari, FAQ |
| `/work` | 6 ta fiktiv loyiha, kategoriya bo'yicha filtr |
| `/work/[slug]` | Har bir loyiha sahifasi: muammo, yondashuv, natija, mijoz fikri |
| `/about` | Agentlik tarixi, animatsiyali statistika, qadriyatlar |
| `/contact` | Kontakt formasi, mijoz tomonida tekshiriladi (validatsiya) |
| 404 | Maxsus "sahifa topilmadi" sahifasi |

Loyiha slug'lari: `halden`, `mirela-atelier`, `kinetica`, `fjord-coffee`, `lumen-grid`, `tessera`.

## 5. Fayl tuzilmasi (asosiylari)
```
src/
  app/            sahifalar, layout.tsx, globals.css, sitemap.ts, robots.ts, opengraph-image.tsx
  components/
    layout/       SiteHeader, SiteFooter, MotionProvider
    ui/           Button, Container, Reveal, SectionIntro, PageHero, CtaBand, Logo
    home/         Hero, PixelField, ServiceRows, ClientMarquee
    work/         ProjectCard, ProjectCover, WorkGrid
    services/     Faq
    about/        CountUp
    contact/      ContactForm
  lib/
    site.ts       sayt sozlamalari (nom, URL, email, menyu)
    services.ts   xizmatlar, jarayon, FAQ ma'lumotlari
    projects.ts   6 ta loyiha ma'lumotlari
    contact.ts    forma validatsiyasi va yuborish funksiyasi
```

## 6. SEO va accessibility
- **SEO:**
  - Har bir sahifada metadata bor (sarlavha shabloni "%s | Pixora").
  - Open Graph rasmi, `sitemap.xml`, `robots.txt`, canonical havolalar.
  - Bosh sahifada JSON-LD (Organization).
- **Accessibility:**
  - Skip link, `focus-visible` stillari.
  - Telefon menyusida focus trap bor va Escape tugmasi menyuni yopadi.
  - `aria-pressed` filtrlar, formada xato xabarlari `aria`'ga bog'langan.
- Barcha manzillar `https://pixorauz.vercel.app` ga sozlangan (`src/lib/site.ts` dagi `url`).

## 7. Tekshiruvlar
- `npm run lint`, `npm run typecheck` va `npm run build` xatosiz o'tgan. 18 ta yo'l oldindan tayyorlanadi (prerender).
- Playwright testlari o'tgan:
  - barcha havolalar ishlaydi (singan link yo'q);
  - forma validatsiyasi ishlaydi;
  - filtr ishlaydi;
  - telefon menyusi ishlaydi;
  - konsolda xato yo'q.
- Jonli saytda barcha sahifalar ochiladi (200), noma'lum manzil 404 qaytaradi.

## 8. Buyruqlar
```
npm install
npm run dev        # lokal ishga tushirish (http://localhost:3000)
npm run lint
npm run typecheck  # next typegen && tsc --noEmit
npm run build
```

## 9. Hali qilinmagan / keyingi qadamlar
1. **Kontakt formasi xabarni hech qayerga yubormaydi.** `submitInquiry` (`src/lib/contact.ts`) hozircha faqat yuborishni taqlid qiladi. Haqiqiy yuborish uchun email xizmati (masalan Resend) yoki Telegram bot ulash kerak.
2. **Domen yo'q.** `pixora.uz` sotib olinmagan, "pixora.uz" hozircha faqat Vercel loyihasining nomi. Domen olingach:
   - Vercel → Settings → Domains bo'limiga qo'shiladi;
   - registratorda DNS sozlanadi;
   - `src/lib/site.ts` dagi `url` yangilanadi.
3. **Google'da chiqmaydi.** Buning uchun saytni Google Search Console'ga qo'shib, `sitemap.xml` ni yuborish kerak.
4. **Kontentning hammasi fiktiv:** loyihalar, mijozlar, statistika, manzil va telefon. Haqiqiy agentlik uchun ularni almashtirish kerak.

## 10. Muhim eslatma
Bu loyihada Next.js 16.5 ishlatilgan, uning API'lari eski versiyalardan farq qiladi. Kod yozishdan oldin `node_modules/next/dist/docs/` dagi hujjatlarni o'qish kerak (`AGENTS.md` ga qarang).
