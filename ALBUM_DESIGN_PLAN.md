# Album design: plan

The studio lays out album spreads in Photoshop (for example 30 × 12 in at 300 ppi, a 2.5:1 page).
The website should show that work and, later, let a customer approve their own album before it is printed.
Design stays in Photoshop. The site does not need an online album designer.

## Phase 1: show the albums

### What visitors see
- **`/albums`**: page heading, a short line, album covers with name and occasion (Wedding, Puberty ceremony, Birthday, Baby, Event), and an occasion filter. 12 per page.
- **`/albums/[slug]`**: the spreads shown as an open book with a centre fold. Previous and Next, "Spread 3 of 20", swipe on phones, tap to view full screen. Ends with an "Ask about an album" button to the booking form, with the occasion filled in.
- **Links in**: a "Album design" service on Services, a link at the bottom of every page, and one link from Packages (they already list 30 and 40 page albums).

### What the studio does in admin
A new **Albums** item under "Sell" in the sidebar.
1. Add album: name, occasion.
2. Select all the exported spreads at once. They upload with a progress count.
3. Reorder, remove, pick the cover.
4. Tick "The family agreed to show these photos", then Publish. Publishing is blocked without the tick.

### Data
A new `Album` collection, like frames (not the page content editor, which is built for one photo at a time and keeps ten old copies):

`title, slug, occasion, cover, spreads[], published, consent, createdAt`

### Changes elsewhere
- **Upload size**: admin uploads are already shrunk to 2400 px in the browser, so full-size exports work. A 2400 × 960 spread is sharp on screens, not print quality.
- **Media library**: count album spreads as "in use" (`src/lib/media.js`), so they cannot be deleted by mistake.
- **Dashboard**: an "Add an album" quick task and an album count.
- **Search**: an editable page title and description.

## Phase 2: customer approval

For the customer's own album, before printing.
- The studio marks an album **Private** and sends its link on WhatsApp.
- The customer views the spreads, writes a note on any spread ("change this photo"), then taps **Approve**.
- Admin shows the notes and the status: Sent, Changes asked, Approved.
- The studio uploads replacement spreads to the same link.

Private albums are left out of `/albums` and search, use a long random link with an optional PIN, and their photos need their own protected address: today anyone with an image address can open it.

## Not included
- An online album designer or drag-and-drop layouts.
- Online payment.
- Print-resolution file storage or downloads. The studio's computer stays the master copy.

## Needed from the studio
1. Two or three finished albums (exported spreads) from families who agree to be shown.
2. Album sizes, page counts and prices, if they should be listed. Nothing will be made up.
