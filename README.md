# Botanika — Urbana Kafana

![Botanika landing page](screenshot.png)

A single-page, bilingual (Macedonian / English) marketing site for **Botanika**, an urban kafana (restaurant) in Skopje. Built with vanilla HTML, CSS, and JavaScript—no frameworks—to showcase menu, location, and ordering options in a clean, accessible layout.

## About the project

Botanika is a real restaurant landing page focused on clear presentation of the full menu, contact details, and delivery/order links (Korpa, Wolt). The site is fully responsive and supports MK/EN language switching so both local and international visitors can browse comfortably. Ideal for a GitHub profile to demonstrate front-end fundamentals: semantic HTML, custom CSS, and vanilla JS for i18n and interactions.

## Features

- **Bilingual (MK / EN)** — Language toggle with a small `translations` object in `main.js` and `data-i18n` attributes in the HTML; no external i18n library.
- **Structured menu** — Categories: Salads, Burger, Urban Meze, Traditional Meze, Main Dishes, Fish & Seafood, Risotto & Pasta, Bread & Potatoes, Desserts. Each item shows name, price (MKD), and localized ingredients.
- **Collapsible menu on mobile** — Accordion-style category headers to keep the page scannable on small screens.
- **Hero section** — Headline, short tagline, and primary CTAs: Call, Order via Korpa, Order via Wolt.
- **Gallery** — Image gallery with lightbox for viewing photos.
- **Instagram** — "Follow us" micro-section and header link to [@botanika.urbana.kafana](https://www.instagram.com/botanika.urbana.kafana/).
- **Location & contact** — Address, phone, opening hours, and embedded Google Maps.
- **Mobile sticky CTA bar** — Quick actions (Call, Korpa, Wolt) appear after scrolling past the hero on mobile, driven by `IntersectionObserver`.

## Tech stack

| Area | Choices |
|------|--------|
| **Markup** | HTML5, semantic single-page layout |
| **Styling** | Plain CSS — custom properties (colors, typography, spacing), no frameworks. Fonts: **Lora** (headings), **Inter** (body) via Google Fonts. |
| **Script** | Vanilla JavaScript (`main.js`) — no build step, no dependencies |

**JavaScript highlights:**

- Client-side i18n (MK/EN) with a simple key-value `translations` object and `data-i18n` attribute handling.
- Collapsible menu categories (accordion) for mobile.
- `IntersectionObserver` to show/hide the mobile sticky CTA based on hero visibility.
- Gallery lightbox behavior and smooth scrolling.

## Project structure

```text
Botanika/
├── index.html    # Page structure and all content
├── style.css     # Layout, typography, components
├── main.js       # i18n, menu accordion, lightbox, mobile CTA logic
├── logo.jpg      # Header logo
├── screenshot.png
└── README.md
```

## Run locally

No build or install step. Use any static file server from the project root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. You can also open `index.html` directly (some features may behave slightly differently without a server).

## Editing content

- **Copy and structure** — Edit `index.html`.
- **Translations** — Edit the `translations` object in `main.js` (both `mk` and `en`).
- **Menu items and prices** — Update the menu markup in `index.html` and the matching translation keys in `main.js`.
