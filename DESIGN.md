---
version: alpha
name: Kugan-Studio-design
description: |
  A photography-first system for a family studio in Chavakachcheri. White and warm
  off-white surfaces stay quiet so the photographs carry the page. Navy from the
  logo holds headings, header and footer; one deep orange is used only for actions.
  Fraunces speaks in headings, Anek does the work.

colors:
  brand: "#002748"
  brand-light: "#0d3b63"
  accent: "#c2401f"
  accent-pressed: "#a8341a"
  accent-bright: "#f05b3a"
  on-accent: "#ffffff"
  on-brand: "#ffffff"
  canvas: "#ffffff"
  gray-50: "#fbfbf9"
  gray-100: "#f6f6f3"
  gray-200: "#e5e5e0"
  gray-300: "#dadad3"
  gray-400: "#767670"
  gray-500: "#62625b"
  gray-600: "#55554f"
  gray-700: "#33332e"
  gray-800: "#262622"
  gray-900: "#211f1c"
  error: "#9e0a0a"
  focus: "#435ee5"
  whatsapp: "#00a63e"

typography:
  title-page: { fontFamily: Fraunces, fontSize: 30px / 48px, fontWeight: 600 }
  title-section: { fontFamily: Fraunces, fontSize: 24px / 36px, fontWeight: 600 }
  title-card: { fontFamily: Fraunces, fontSize: 20px, fontWeight: 600 }
  text-lead: { fontFamily: Anek Latin, fontSize: 16px / 18px, lineHeight: 1.625 }
  body: { fontFamily: Anek Latin, fontSize: 16px, lineHeight: 1.5 }
  body-sm: { fontFamily: Anek Latin, fontSize: 14px }
  eyebrow: { fontFamily: Anek Latin, fontSize: 14px, fontWeight: 500, textTransform: uppercase }
  button: { fontFamily: Anek Latin, fontSize: 14px, fontWeight: 500 }

rounded:
  badge: 6px
  control: 8px
  surface: 12px
  full: 9999px

spacing:
  gutter: 16px / 32px
  content-width: 1152px
  section: 64px / 80px
  section-compact: 48px
  card-padding: 20px
  grid-gap: 16px / 24px / 32px

components:
  button-primary: { background: "{colors.accent}", text: "{colors.on-accent}", radius: "{rounded.control}" }
  button-secondary: { background: "{colors.canvas}", border: "{colors.gray-300}", text: "{colors.gray-800}" }
  card: { background: "{colors.canvas}", border: "{colors.gray-200}", radius: "{rounded.surface}" }
  field: { background: "{colors.canvas}", border: "{colors.gray-300}", radius: "{rounded.control}" }
  page-intro: { background: "{colors.gray-100}" }
  booking-band: { background: "{colors.brand}", text: "{colors.on-brand}" }
---

# Kugan Studio design system

## Overview

The structure borrows from Pinterest's system (photographs first, warm neutrals,
one action colour). The colours and type are the studio's own.

Where things live:

| What | File |
|---|---|
| Tokens and component classes | `src/app/globals.css` |
| Shared React components | `src/components/ui/`, `src/components/site/`, `src/components/PageIntro.jsx` |
| Studio details, services, prices, FAQ | `src/lib/studio.js` |
| Living reference | `/styleguide` (only with `npm run dev`) |

## Colour

- **Accent** (`#c2401f`) is for actions, small icons and eyebrows. It is never a
  large background. White text on it has 5.2:1 contrast.
- **Accent bright** (`#f05b3a`, the logo orange) is for details on navy only. White
  text on it fails (3.4:1).
- **Brand navy** (`#002748`) is for headings, links, header, footer and the booking band.
- **Warm greys** replace Tailwind's default grey scale. Body text is `gray-700` or
  `gray-600`; secondary text is `gray-500`; nothing lighter than `gray-400`.
- **Error** is darker than the accent so the two are not confused. Always pair it with words.
- **WhatsApp green** appears only on the floating WhatsApp button.

There is no dark mode.

## Typography

One `h1` per page, then `h2` for sections and `h3` for cards, without skipping levels.
Public headings use Fraunces through `.title-page`, `.title-section` and
`.title-card`. Tamil text falls to Anek Tamil, Anek Latin's sister family. Admin screens use Anek headings so they read as a tool.

## Layout

- `.container-page` gives every section, the header and the footer the same edges.
- `.section` on the home page, `.section-compact` on inner pages.
- Inner pages open with `PageIntro`.
- Card grids: one column on phones, two from 640px, three or four from 1024px.

## Elevation and shape

Flat by default: borders separate surfaces. Shadows are only for the header and the
floating WhatsApp button. Controls are 8px, cards and photographs 12px.

## Components

| Component | Use |
|---|---|
| `.btn-primary` | The main action |
| `.btn-secondary` | Everything else |
| `.card`, `.field`, `.link` | Surfaces, form controls, inline links |
| `.eyebrow`, `.note`, `.badge` | Small label, short notice, discount |
| `.photo-zoom` | Wrap a photograph that should ease in on hover |
| `PageIntro` | Title band for inner pages |
| `PriceTable` | Any list of prices |
| `ServiceCards`, `InStudio` | Photo shoots and counter services |
| `ContactDetails`, `StudioMap`, `EnquiryForm` | Ways to reach the studio |
| `Reviews`, `BookingBand` | Social proof and the closing prompt |

## Motion

Small and optional: photographs zoom 3% on hover, linked cards lift 2px, and the home
slideshow changes every 6 seconds. All of it stops under "Reduce motion".

## Writing

Plain, short sentences from the studio's point of view. Say what the customer gets and
what to do next. Buttons name the action ("Book your date"). Prices are written `Rs. 1,500`.

## Do and don't

**Do**
- Use the tokens and classes above before adding a new colour, size or radius.
- Use the studio's own photographs, with alt text that describes them.
- Keep tap targets at least 44px tall.

**Don't**
- Put two accent buttons side by side.
- Publish a review, number or claim that has not come from a real customer or record.
- Add text under photographs as captions.

## Responsive

Check at 375, 768, 1024 and 1440px. The navigation becomes a menu below 1024px.

## Known gaps

- `ServiceCards`, admin screens and the home collage still carry some one-off classes.
- The home slideshow has no pause control (a deliberate choice).
- `tailwind.config.js` is not loaded by Tailwind 4 and can be removed.
- Frame prices by size are one shared list, not per frame.
