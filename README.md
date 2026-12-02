# 3Star Cables — Website

**Powering a Better Tomorrow.**
The official website for 3Star Cables, an electrical cable trading and supply business (house wiring, copper cables, aluminium cables).

Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide icons**.
No database, no admin panel, no authentication.

---

## 1. Quick start

```bash
npm install
cp .env.example .env.local      # then fill in the values (see §3)
npm run dev                     # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run check` | Typecheck + lint + build in one go |
| `npm run images:download` | Copy all photos from Unsplash into `public/images` (see §5) |

Requires Node.js 18.18+ (tested on Node 22).

---

## 2. Pages

| Route | Page |
|---|---|
| `/` | Home — cinematic hero, categories, about, why choose 3Star, popular products, who we serve, CTA |
| `/about` | About Us — brand story, commitments, product range |
| `/products` | Catalogue — category filters, search, responsive grid. Supports `?category=house-wiring` and `?q=` |
| `/products/[slug]` | Product details — gallery, description, applications, specifications, WhatsApp & quote |
| `/contact` | Contact form + WhatsApp + contact details |
| `/quote` | Quote request. `?product=<slug>` pre-fills the product |
| `/dealers` | Dealer / wholesale enquiry |
| `/api/enquiry` | Form delivery endpoint (email via Resend) |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | SEO |

---

## 3. Configuration

**All business details live in one place:** `src/config/site.ts`, fed by environment variables.
Nothing has been invented — empty values are simply hidden on the site.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes (production) | Live URL, e.g. `https://www.3starcables.com`. Used for canonical URLs, sitemap, Open Graph |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | **Strongly recommended** | WhatsApp business number, digits only in international format: `923001234567` |
| `NEXT_PUBLIC_PHONE` | Optional | Phone number as displayed, e.g. `+92 300 1234567` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Public email address |
| `NEXT_PUBLIC_ADDRESS` | Optional | Address lines separated by `\|` |
| `NEXT_PUBLIC_BUSINESS_HOURS` | Optional | e.g. `Mon–Sat, 9:00–19:00` |
| `RESEND_API_KEY` | For email forms | API key from resend.com |
| `ENQUIRY_TO_EMAIL` | For email forms | Inbox that receives enquiries (comma-separate several) |
| `ENQUIRY_FROM_EMAIL` | For email forms | Verified sender, e.g. `3Star Cables Website <website@3starcables.com>` |
| `NEXT_PUBLIC_SELF_HOST_IMAGES` | Optional | `true` to serve photos from `/public/images` |

> `NEXT_PUBLIC_*` values and the email settings are read at **build time** for static pages — rebuild/redeploy after changing them.

### WhatsApp

- Floating button on every page (pre-fills the product on product pages)
- Product-specific enquiry buttons, general “WhatsApp Us” buttons, quote and dealer WhatsApp actions
- Every form can be sent as a formatted WhatsApp message

If no number is configured, WhatsApp buttons link to the Contact page instead of producing a broken link.

### How form delivery works (no fake submissions)

1. **Email configured** (all three Resend variables set): the form posts to `/api/enquiry`. The server re-validates, then sends via Resend. “Enquiry sent” is shown **only** when Resend returns a message ID. On failure the visitor sees an error and can send by WhatsApp instead.
2. **Email not configured, WhatsApp configured**: the submit button becomes “Send via WhatsApp”. WhatsApp opens with the enquiry typed out, and the site says “tap send in WhatsApp”. It does not claim the message was delivered.
3. **Neither configured**: the form shows a notice that online enquiries are being set up.

Spam protection: hidden honeypot field + per-IP throttling.

#### Setting up Resend (about 10 minutes)
1. Create a free account at <https://resend.com>.
2. **Domains → Add domain** → add the business domain and create the DNS records it shows (SPF/DKIM). Wait for “Verified”.
3. **API Keys → Create** → copy the key into `RESEND_API_KEY`.
4. Set `ENQUIRY_FROM_EMAIL` to an address on the verified domain and `ENQUIRY_TO_EMAIL` to the inbox that should receive enquiries.
5. Redeploy, then send a test enquiry from `/contact`.

---

## 4. Editing content

| What | Where |
|---|---|
| Products & categories | `src/data/products.ts`. Add verified data to `specifications: []` and it appears as a table; set `availability` only when confirmed |
| Photos | `src/data/images.ts` |
| Homepage sections | `src/components/home/*` |
| About page text | `src/app/about/page.tsx` |
| Form fields / options | `src/lib/forms.ts` (used by the browser **and** the server) |
| Colours & fonts | `src/app/globals.css` (`@theme`) |

**The logo is a temporary treatment** (`src/components/brand/Logo.tsx`, `src/app/icon.svg`), built from the brand elements in the brief: three golden stars, a stylised 3, a bold white STAR wordmark and a gold CABLES line. When the official artwork is available, save it as `public/brand/logo.svg` and swap it in. The file has instructions.

---

## 5. Images

All photography comes from **Unsplash**, free for commercial use under the [Unsplash License](https://unsplash.com/license). It is **representative** cable photography: none of it shows actual 3Star products or packaging. The site says so (“Representative image” on product galleries, a note in the footer). Replace it with real 3Star product photos when they are available.

By default images come from the Unsplash CDN, resized per device and delivered as WebP/AVIF (`src/lib/image-loader.ts`). To host them yourself:

```bash
npm run images:download                # saves 15 optimised .webp files to public/images
# then set NEXT_PUBLIC_SELF_HOST_IMAGES=true and rebuild
```

| Key | Used for | Source |
|---|---|---|
| copperCoilGold | Hero, Copper category, About | https://unsplash.com/photos/TqueZSSAloY |
| copperSpiralDark | CTA band, About hero | https://unsplash.com/photos/Uwq_F5G4yOo |
| copperBraid | About section, Copper Flexible Cable | https://unsplash.com/photos/xPVUA7Jrl58 |
| copperStrandsMixed | Multi-Core Copper Cable | https://unsplash.com/photos/eolqn65X-DE |
| houseWiresColour | House Wiring category & products | https://unsplash.com/photos/Sbxf5Dbyerk |
| houseWiresCoiled | House wiring products, About | https://unsplash.com/photos/Ko9BRlj1RzM |
| wireRollsWall | Home About section, Dealers | https://unsplash.com/photos/ioAUyH-MkYs (Troy Bridges) |
| boardWiring | Contact hero, Flexible House Wire | https://unsplash.com/photos/iOLHAIaxpDA |
| blackCablesPile | Multi-core products | https://unsplash.com/photos/WdnrKQzwEAI |
| blackCablesStack | Products hero, Copper Power Cable | https://unsplash.com/photos/EYAfw1ujabI |
| greyStrandedConductor | Aluminium category & products | https://unsplash.com/photos/LMTyPzondZQ |
| greyTwistedCable | Aluminium Service Cable | https://unsplash.com/photos/hokONTrHIAQ |
| silverWires | Multi-Core Aluminium Cable | https://unsplash.com/photos/o8uowbwIpAI |
| cableReel | Quote hero, power cables | https://unsplash.com/photos/w7Ag_LdtrmU |
| cableSpools | Who We Serve, Dealers hero | https://unsplash.com/photos/_jVZcb-Aovs |

Every photo was viewed before selection to check it shows cables or wires, with no third-party logos or branded packaging.

Fonts are self-hosted from npm (`@fontsource-variable/archivo` for wide display type, `@fontsource-variable/inter` for body text), so there are no Google Fonts requests.

---

## 6. Deployment

### Vercel (recommended)
1. Push this folder to a GitHub repository.
2. On <https://vercel.com> → **Add New → Project** → import the repo (framework detected as Next.js).
3. Add the environment variables from §3 under **Settings → Environment Variables**.
4. Deploy, then add the custom domain under **Settings → Domains**, and update `NEXT_PUBLIC_SITE_URL` to match.

### Any Node host (VPS, cPanel Node app, Railway, Render…)
```bash
npm ci
npm run build
npm start            # listens on PORT (default 3000)
```
Run it behind Nginx or the host's proxy, and use a process manager such as `pm2 start npm --name 3star -- start`.

---

## 7. Project structure

```
src/
├─ app/
│  ├─ layout.tsx              Root layout, metadata, JSON-LD, header/footer/WhatsApp
│  ├─ page.tsx                Home
│  ├─ about/ products/ products/[slug]/ contact/ quote/ dealers/
│  ├─ api/enquiry/route.ts    Form delivery (validation, honeypot, throttle, Resend)
│  ├─ sitemap.ts robots.ts opengraph-image.tsx twitter-image.tsx icon.svg not-found.tsx
│  └─ globals.css             Brand theme (colours, type, components)
├─ components/
│  ├─ brand/Logo.tsx          Temporary logo treatment
│  ├─ layout/                 Header (sticky, animated indicator, mobile menu), Footer, FloatingWhatsApp
│  ├─ home/                   Homepage sections
│  ├─ products/               Catalogue (filters+search), ProductCard, ProductGallery
│  ├─ forms/                  EnquiryForm, EnquiryLayout
│  └─ ui/                     Button, Reveal animations, SectionHeading, icons
├─ config/site.ts             ← business contact details & WhatsApp number
├─ data/products.ts           ← editable catalogue
├─ data/images.ts             ← photo library & credits
└─ lib/                       whatsapp, forms (shared validation), email, seo, image loader
scripts/download-images.mjs   Self-host images
```

---

## 8. Testing report

Run on the production build (`next build && next start`), desktop 1440px and mobile 390px, headless Chrome.

| Check | Result |
|---|---|
| TypeScript (`tsc --noEmit`) | ✅ No errors |
| ESLint | ✅ No errors or warnings |
| Production build | ✅ 26 routes generated; first-load JS 103 kB shared, 172 kB on the homepage |
| All 31 internal links on every page | ✅ HTTP 200 |
| No `#`/empty placeholder links, no unexpected external links | ✅ |
| Category filters (All 11 / House Wiring 4 / Copper 4 / Aluminium 3) & URL deep links | ✅ |
| Search (match, no match / empty state, clear) | ✅ |
| Product card → details page, gallery thumbnails, unknown product → 404 | ✅ |
| “Request Price/Quote” pre-fills product name and category | ✅ |
| WhatsApp links use configured number; product messages pre-filled with product, category and link | ✅ |
| Form validation: required fields, invalid phone, invalid email, inline errors, focus on first error | ✅ |
| WhatsApp submission path opens WhatsApp with all form data; site does **not** claim “sent” | ✅ |
| API: invalid → 422 · honeypot → 400 · no email service → 503 · provider failure → 502 (error shown, no fake success) | ✅ |
| Mobile menu open / navigate / Escape to close | ✅ |
| Images load with alt text (home, products, product, about) | ✅ |
| No horizontal overflow at 1440px and 390px | ✅ |
| Per-page title, description, canonical, Open Graph image, single `<h1>` | ✅ |
| sitemap.xml, robots.txt, OG image, favicon | ✅ |
| Browser console / runtime errors | ✅ None |
| Reduced-motion preference respected (Framer `MotionConfig reducedMotion="user"`, smooth scroll disabled) | ✅ |

**Not tested from the build environment:** a real email delivery (needs your Resend account and verified domain) and sending a real WhatsApp message (needs the business number). Both are one-time checks after configuration: see §3.

---

## 9. Before going live — checklist

- [ ] Set `NEXT_PUBLIC_WHATSAPP_NUMBER` (and phone/email/address if they should be public)
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain
- [ ] Configure Resend and send a test enquiry, or rely on WhatsApp-only forms
- [ ] Replace the temporary logo with the official artwork
- [ ] Review the sample catalogue in `src/data/products.ts`: names, descriptions, verified specifications
- [ ] Replace representative photos with real 3Star product photography when available
