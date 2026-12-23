# Plan: manage all content and images from admin

Status: all six phases are built.

## Goal

The studio owner changes any text, price, photo or video from `/admin`, and the
site updates without a developer or a redeploy. Layout, colours and fonts stay
in code, so an edit cannot break the design.

## Today

| Managed in admin | Fixed in code |
| --- | --- |
| Frames: details, photos, try-it cut-out | Everything else |

### Images and videos to move

| Where | What | Count |
| --- | --- | --- |
| Home slideshow | photos | 4 |
| Capture the Moment | photos | 4 |
| Films and stills | 2 photos, 2 videos | 4 |
| Photo shoots (Home, Shoots) | one per shoot | 6 |
| Gallery | photos | 8 |
| Services, Printing, Passport, Home service cards | photos | 4 |
| About | portrait | 1 |
| Store | header photo | 1 |
| Header, footer, intro animation | white logo | 1 |
| Link preview when shared, browser tab icon | images | 2 |

### Text and data to move

- **Business details:** name, town, year, phone, WhatsApp, email, address, hours, map, social links
- **Menus:** header and footer links (labels, order, show or hide)
- **Lists:** photo shoots, gallery, packages, print and cup prices, frame size prices, passport price, team, reviews, FAQ
- **Page text:** headings and intro lines on every page, slideshow words, About features, service descriptions and bullet points, "How ordering works", booking banner
- **Legal:** Privacy and Terms sections
- **Intro animation:** it shows "EST. 1949", fixed in code. Please confirm that year is real.
- **Search:** page titles and descriptions

## Design

### 1. One editor driven by a field list

A single file describes each section and its fields (text, long text, price,
link, image, video, list). The admin forms and the server's checks are both
generated from it. Adding a field later is one line, not a new screen.

### 2. Storage

- One MongoDB collection, `contents`: one document per section (`business`, `home`, `gallery`, ...).
- Files stay in GridFS, as frame photos do now.
- Today's text and images become the **built-in defaults**. An empty database shows the site exactly as it is now, so there is no migration step and no blank page.

### 3. Images

Each image field holds the file, a description for screen readers, and a
**focus point**: the owner taps the face, and every crop on desktop and phone
keeps it in view. This fixes the cut-off heads problem for future photos.

Photos are shrunk in the browser before upload, as frames are now.

### 4. Videos

MP4 only, 4 MB each at most. The file route needs "range requests" added,
because iPhones will not play a video without them. Larger videos would need a
video host; not included.

### 5. Updates go live

Pages are cached, and saving a section clears the cache for the pages that use
it. If the database is unreachable, the site shows the built-in defaults.

### 6. Safety

- Every save and upload requires an admin login.
- Links accept only site paths and `https` addresses.
- The last 10 versions of each section are kept, with **Restore**.
- A file still in use cannot be deleted.

### Admin menu

Dashboard, Business details, Home page, Photo shoots, Gallery, Services and
prices, Packages, Frames (existing), About and team, Reviews, FAQ, Legal,
Menus and search, Media library.

## Phases

Each phase ends with a working site, checked at desktop and phone size.

| # | Delivers | Done when |
| --- | --- | --- |
| 1 | Foundation: storage, defaults, field list, editor, image field with focus point, **Business details** | A phone number saved in admin appears in the header, contact page and WhatsApp links |
| 2 | **Home page**: slideshow, both collages, videos, headings | Every home photo and video can be replaced |
| 3 | **Gallery, photo shoots, packages** | Add, remove and reorder all work |
| 4 | **Services and prices**: services, printing, passport, frame sizes | A price changed once shows everywhere |
| 5 | **About, team, reviews, FAQ, legal** | No page text is left in code |
| 6 | **Logo, intro, menus, search text, media library, version restore** | Nothing in the tables above is fixed in code |

Phase 1 is the largest: later phases mostly add fields and point pages at them.

## Not included

- Changing layout, colours or fonts, or adding new page types
- Drafts and preview before publishing (saves go live; restore covers mistakes)
- Separate staff roles, or a second language for the site

Say if you need any of these.

## Assumptions to confirm

1. One person or a few trusted staff edit the site, all with full admin rights.
2. Hosting is not chosen yet. The 4 MB upload limit keeps both a normal server and Vercel possible.
3. Admin screens are in English.
