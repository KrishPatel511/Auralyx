<div align="center">

<br />

# AURALYX CLINIC

### A luxury skin, hair & longevity clinic website, built for the modern web.

Elegant Korean-inspired design · Smooth motion · SEO-ready · Fully responsive

<br />

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-Animations-88CE02?style=for-the-badge&logo=greensock&logoColor=black)

<br />

<img src="docs/screenshots/home.jpg" alt="Auralyx Clinic home page" width="100%" />

<br />

</div>

---

## About the project

**Auralyx Clinic** is a multi-page marketing and booking-style website for a premium aesthetic clinic in **Ahmedabad, India**. It presents the clinic's treatments, skin concerns, products, doctors and educational blog in a calm, high-end visual style, with a focus on speed, accessibility and search visibility.

A visitor can:

- Explore signature **treatments** such as HydraGlass™ facials, microneedling, injectables, body contouring and hair growth.
- Find the right care by **skin concern**: acne, scarring, pigmentation, wrinkles, dull skin and more.
- Browse the **skincare and merchandise shop**, with product details in a quick-view modal.
- See **before / after** results with an interactive comparison slider.
- Meet the **doctors and team**, read the **blog**, check the **FAQs** and **contact** the clinic.

> **Note:** This is a portfolio / showcase build. Contact details, prices, team names and testimonials are placeholder content, and the contact and careers forms are demo endpoints (they validate input but do not send or store anything).

---

## Preview

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/hydraglass.jpg" alt="HydraGlass treatment page" /></td>
    <td width="50%"><img src="docs/screenshots/microneedling.jpg" alt="Microneedling cocktail menu page" /></td>
  </tr>
  <tr>
    <td align="center"><b>Treatment pages</b><br />Rich storytelling with video hero cards</td>
    <td align="center"><b>Microneedling cocktail menu</b><br />Collections, myths-and-truths tabs, FAQs</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/shop.jpg" alt="Shop page" /></td>
    <td width="50%" align="center"><img src="docs/screenshots/mobile.jpg" alt="Mobile home page" width="200" /></td>
  </tr>
  <tr>
    <td align="center"><b>Skincare shop</b><br />Filters, sorting and product quick view</td>
    <td align="center"><b>Mobile first</b><br />Fully responsive on every screen size</td>
  </tr>
</table>

---

## Features

| | Feature | Details |
|---|---|---|
| 🎨 | **Premium design system** | Fraunces serif headlines with Hanken Grotesk body text, a warm emerald and champagne-gold palette, and rounded, layered cards. |
| 🎞️ | **Smooth motion** | GSAP and Framer Motion scroll reveals, plus Lenis smooth scrolling and Swiper sliders. |
| 🎥 | **Video-led treatment pages** | Compressed 9:16 treatment videos, each under 2.5 MB, for fast loading. |
| 🧴 | **Interactive shop** | Category filters, sorting, product quick-view modal and INR pricing. |
| ↔️ | **Before / after slider** | Drag-to-compare transformation results. |
| 🗂️ | **Concern-based journeys** | Seven dedicated pages that connect a skin concern to the right treatments. |
| 📝 | **Static blog** | Ten original skincare articles with category filters, pagination and related posts, with no CMS needed. |
| ❓ | **FAQs & policies** | Category-filtered questions (treatments, concerns, clinic) and a privacy policy. |
| 📬 | **Validated forms** | React Hook Form + Zod with spam protection (honeypot, origin check and basic rate limiting). |
| ♿ | **Accessible** | Semantic HTML, keyboard-friendly tabs and descriptive alt text. |

---

## SEO & discoverability

The site is built to be found on Google, and to be understood by search engines and AI crawlers.

- Unique **title and description** on every page, plus canonical URLs.
- **Keyword-rich metadata** for terms like *clinic*, *skin clinic in Ahmedabad* and *Auralyx*.
- **Structured data (JSON-LD):** `MedicalBusiness`, `WebSite`, `Service` and `Product` / `FAQPage` schemas.
- **Open Graph and Twitter cards** with a branded share image.
- Auto-generated **`sitemap.xml`** and **`robots.txt`** (indexing is blocked on staging hosts).
- A **`llms.txt`** summary for AI assistants.
- Security headers and a strict Content Security Policy.

---

## Tech stack

| Layer | Tools |
|---|---|
| **Framework** | Next.js 16 (App Router), React 19, TypeScript |
| **Styling** | Tailwind CSS 4, `class-variance-authority`, `tailwind-merge` |
| **Animation** | GSAP, Framer Motion, Lenis, Swiper |
| **Forms** | React Hook Form, Zod, Sonner (toasts) |
| **UI extras** | Lucide & React Icons, `react-compare-slider`, Radix Slot |
| **Content safety** | `sanitize-html` for blog HTML |
| **Tooling** | ESLint 9, TypeScript strict checks |

---

## Pages

| Section | Routes |
|---|---|
| **Home** | `/` |
| **Treatments** | `/treatments/hydra-glass` · `/treatments/auralyx-signature` · `/treatments/microneedling` · `/treatments/injectables` · `/treatments/body-treatment` · `/treatments/hair-growth` |
| **Concerns** | `/concerns/acne` · `/concerns/acne-scarring` · `/concerns/dull-skin` · `/concerns/loose-skin` · `/concerns/premature-aging` · `/concerns/uneven-skin-tone` · `/concerns/wrinkles` |
| **Shop** | `/products` · `/products/skin-care` · `/products/merch` |
| **Blog** | `/blog` · `/blog/[slug]` |
| **Company** | `/about-us` · `/doctors` · `/faqs` · `/careers` · `/contact-us` |

---

## Project structure

```text
Auralyx/
├── public/
│   ├── assets/auralyx/     # Images, videos and brand assets
│   └── og-image.png        # Social share image
├── src/
│   ├── app/                # Routes (App Router), API routes, sitemap, robots
│   ├── components/
│   │   ├── common/         # Header, footer, floating CTA
│   │   ├── sections/       # Page sections grouped by page
│   │   ├── seo/            # JSON-LD schema components
│   │   └── ui/             # Buttons, typography, cards, form fields
│   ├── data/               # Static content (blog posts and more)
│   ├── lib/                # Helpers: validation, spam guard, sanitising
│   └── services/           # Blog data service
└── docs/screenshots/       # README images
```

Each page section keeps its content in a `*.data.ts` file next to the component, so copy, images and prices can be edited without touching the layout code.

---

## Getting started

**Requirements:** Node.js 20 or newer and npm.

```bash
# 1. Clone the repository
git clone https://github.com/KrishPatel511/Auralyx.git
cd Auralyx

# 2. Install dependencies
npm install

# 3. (Optional) create your environment file
cp .env.example .env

# 4. Start the development server
npm run dev
```

Open **http://localhost:3000** in your browser.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimised production build |
| `npm start` | Run the production build |
| `npm run lint` | Check the code with ESLint |

### Environment variables

No variables are required to run the site. All are optional:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public domain, used for canonical URLs, sitemap and robots |
| `NEXT_PUBLIC_ASSET_URL` | Optional CDN origin for images and videos |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification token |

---

## Deployment

The project deploys to any Node-capable host. [Vercel](https://vercel.com) is the simplest option:

1. Import the repository on Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to your real domain.
3. Deploy, then submit `/sitemap.xml` in Google Search Console.

---

## Author

**Krish Patel**
Built with care as a front-end and SEO showcase project.

[![GitHub](https://img.shields.io/badge/GitHub-KrishPatel511-181717?style=flat-square&logo=github)](https://github.com/KrishPatel511)

---

<div align="center">

**If you like this project, give it a ⭐ on GitHub!**

</div>
