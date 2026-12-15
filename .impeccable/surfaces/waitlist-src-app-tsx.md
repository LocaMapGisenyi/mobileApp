---
version: 1
slug: "waitlist-src-app-tsx"
primary_target: "waitlist/src/App.tsx"
related_targets: []
---

# Surface brief — waitlist LocaMap (/)

## Scope and mode

- Target: `waitlist/` standalone public FR/EN signup site (Vite + React), route `/` and `/auth/callback`.
- Mode: Persuade. The visitor must want to stay, understand LocaMap, pick a path (renter or host) and create an account.
- Audience: renters and hosts in Gisenyi / Rubavu, Lake Kivu, reading mostly on mobile, sometimes on limited connections.
- Job: feel the warmth of Gisenyi, trust the product, create a Supabase account with email confirmation.
- Action: the hero signup panel and repeated "Créer mon compte" CTAs.
- Constraints: keep working Supabase signup and callback, FR/EN parity, accessible forms and states, reduced motion, no invented stats/testimonials/prices/availability, no fake legal links. Photos are supplied later by the user; existing approved Gisenyi lake photo is the temporary fallback.

## Direction

Redesign the waitlist surface inside LocaMap's established palette (#F58F20 orange, #467434 green, #363636 ink, #F7F8F6 paper) with the hospitality and photo-first craft of Airbnb as the reference bar, not as a clone. One authored hero moment, photo-led path cards, a local image rail, clear step and trust sections, warm orange closing panel.

Memorable moment: a full-bleed rounded Gisenyi lake photo with the headline rising over it and an elevated white signup card that feels like booking a stay.

## Direction contract

THESIS: LocaMap's signup site as a warm, photo-led lakeside welcome — Airbnb's photographic hospitality and booking-style conversion engine translated into LocaMap's orange, green and ink palette and Gisenyi identity. It refuses the small-type editorial cards and repeated eyebrow labels of the previous page.

OWN-WORLD: Green-tinted paper #F7F8F6 and white surfaces; orange #F58F20 reserved for primary actions, status and the closing field; forest green #467434 and deep #223D24 for structure, trust and links; ink #363636. Large rounded photo frames (20–32px), pill controls, one elevated white signup card, Bricolage Grotesque display over Figtree body, drawn stroke icons, speed-line-free soft elevation.

STORY: The visitor feels Gisenyi's lakeside calm and local warmth, sees that LocaMap is for both finding and sharing a home, chooses a path, and creates an account in a panel that is already on screen in the first viewport.

FIRST VIEWPORT: Desktop: sticky pill header; below it a rounded full-width lake photo card with a dark green scrim, status chip, oversized display headline on the left, and an elevated white signup card overlapping the right side. Mobile: compact header; photo with headline at the top; the signup card overlaps the photo's lower edge. The primary orange submit button sits inside the card above the fold.

FORM: Photo-led hospitality landing inside the established LocaMap world; pinned by the user's direction "inspire-toi d'Airbnb, mais garde les couleurs de l'application" and "professionnalise ce site waiting list". seed: none (pinned)

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
