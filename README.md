# Focus Forward Solutions: website

Marketing website for **Focus Forward Solutions**, a Pune-based EdTech company that builds industry–academia engagement programmes for management and engineering universities.

> *Focused minds. Brighter futures.*

## Stack

- [Astro](https://astro.build) static site (no server needed). Deploys to Netlify, Vercel, Cloudflare Pages, GitHub Pages or any static host
- Vanilla CSS design system (`src/styles/global.css`) and a small dependency-free script (`src/scripts/main.ts`) for animations and forms
- Self-hosted fonts: Fraunces (display), Manrope (text), Cinzel (brand caps, matching the logo)
- Optimised WebP photography in two sizes with responsive `srcset`

## Getting started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve the production build
```

Requires Node 22+.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, intro, services, process, gallery mosaic, audiences, CTA |
| `/about/` | Story, mission and vision, values, locations |
| `/services/` | All six programmes |
| `/services/<slug>/` | One page per service (generated from `src/data/services.ts`) |
| `/gallery/` | Filterable photo gallery with lightbox |
| `/contact/` | Contact cards, enquiry form, appointment booking, FAQs |
| `/404` | Not-found page |

## Editing content

| What | Where |
| --- | --- |
| Company name, email, phone, WhatsApp, LinkedIn, hours | `src/data/site.ts` |
| Services (titles, descriptions, inclusions, outcomes, photos) | `src/data/services.ts` |
| Gallery photos and captions | `src/data/gallery.ts` |
| Photos | `public/images/<name>-800.webp` and `-1600.webp`, sizes listed in `src/data/images.json` |
| Logo and favicons | `public/brand/` |

## Forms, WhatsApp and booking

The **enquiry** and **appointment** forms validate input in the browser and then:

1. If `PUBLIC_FORM_ENDPOINT` is set (see `.env.example`), they `POST` the details as JSON to that URL. Any JSON form backend works (Formspree, Getform, Web3Forms, your own API).
2. Otherwise, or if the request fails, they open WhatsApp with the enquiry pre-filled for the visitor to send.

Booking requests also offer an **Add to calendar** (`.ics`) download for the chosen slot (marked tentative). Sundays and past dates are blocked; slots run Mon–Sat in IST.

A floating WhatsApp button appears on every page.

## Before going live: checklist

These placeholders still need real values:

- [ ] **Phone number and WhatsApp number** in `src/data/site.ts` (currently `+91 00000 00000`)
- [ ] **Email address** in `src/data/site.ts` (currently `connect@focusforwardsolutions.in`)
- [ ] **Domain**: set `SITE_URL` at build time and update `public/robots.txt`
- [ ] **Form backend** (optional): set `PUBLIC_FORM_ENDPOINT`
- [ ] **Copy review**: the company introduction (About page) and service descriptions are drafts written from the brief and event photos
- [ ] Confirm the brand name spelling (“Solutions”, as on the logo, vs “Solution”)

## Photography

Event photos were cropped to remove the GPS-camera overlays and all EXIF/location metadata was stripped during export.
