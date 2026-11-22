# PROJECT HANDOFF — Kerala Hindu Wedding Invitation Website

> **Purpose of this document:** to give a fresh Claude Code session everything it needs to continue this project without losing context: decisions, implementation state, references, assets and rules.
>
> **Prepared:** 22 November 2026, at the end of the first working session.
> **Rule zero:** this document describes the code *as it was when written*. **Verify it against the actual files before acting** (see §12, NEXT SESSION — START HERE).

---

## Table of contents
1. [Project overview](#1-project-overview)
2. [Folder structure](#2-folder-structure)
3. [Architecture and how the code works](#3-architecture-and-how-the-code-works)
4. [Design system (approved)](#4-design-system-approved)
5. [The finalised 10-section structure](#5-the-finalised-10-section-structure)
6. [Section-specific decisions and requirements](#6-section-specific-decisions-and-requirements)
7. [Reference material inventory](#7-reference-material-inventory)
8. [Asset inventory and management](#8-asset-inventory-and-management)
9. [Implementation status](#9-implementation-status)
10. [Known issues, gaps and technical notes](#10-known-issues-gaps-and-technical-notes)
11. [Workflow, project rules and restrictions](#11-workflow-project-rules-and-restrictions)
12. [NEXT SESSION — START HERE](#12-next-session--start-here)

---

## 1. Project overview

| | |
|---|---|
| **Project** | Kerala Hindu Wedding Invitation Website |
| **Concept** | A premium, immersive **digital wedding invitation** for a traditional Kerala Hindu wedding. It should feel like opening a beautifully made physical invitation and stepping into a Kerala wedding celebration. It is **not** a commercial or business site. |
| **Tone** | Premium, elegant, romantic, culturally authentic, minimal but rich. Uses Kerala heritage, lush tropical greenery, lotus flowers, Kasavu gold detailing and cinematic, realistic (non-cartoon) illustration. |
| **Content status** | **All wedding details are placeholders** in `[square brackets]`: names, dates, families, venue, times and contacts. Nothing real has been provided yet, and nothing may be invented. |
| **Owner workflow** | Iterative, in phases (see §11). The user approves work **section by section**. |

### Technology stack
| Layer | Choice | Notes |
|---|---|---|
| Build tool | **Vite 5** (`vite@^5.4.11`) | The project root holds `index.html` and `vite.config.js`. |
| UI | **React 18** (`react`, `react-dom` `^18.3.1`) with JSX | Function components and hooks. No TypeScript. |
| React plugin | `@vitejs/plugin-react@^4.3.4` | |
| Styling | **Plain CSS**: global design tokens plus one `.css` file per component or section | No Tailwind, no CSS-in-JS. |
| Animation | CSS transitions and keyframes, IntersectionObserver, a small `requestAnimationFrame` parallax hook | **No animation library.** |
| Fonts | Google Fonts, loaded in `index.html` | Cormorant Garamond (400/500/600, italic 400/500) and Manrope (300–600). |
| Map | Google Maps embed `<iframe>` (no API key) plus a Directions deep link | |
| Other dependencies | **None.** Keep it that way unless there's a strong reason. | |

### Development environment
- **OS:** Windows 11. The project path **contains spaces**: `c:\kerala wedding invitation website`. Quote paths in shell commands.
- **Node** v24.13.0, **npm** 11.6.2. `node_modules` is installed.
- **Editor:** VS Code with the Claude Code extension.
- **Git:** ⚠ **The folder is NOT a git repository.** There's no version history. Consider asking the user whether to run `git init` before making large changes.
- **Not available:** `ffmpeg`, and Python OpenCV (an install was blocked). To view reference **videos**, see §10.4.

### Commands
```bash
npm install          # only needed if node_modules is missing
npm run dev          # dev server (Vite default http://localhost:5173)
npm run build        # production build to dist/
npm run preview      # serve the production build
```
- **Dev convenience:** add **`?skip-intro`** to the URL (for example, `http://localhost:5173/?skip-intro`) to bypass the opening overlay. This **only works in dev mode** (`import.meta.env.DEV`).
- **Deep links:** `#invitation`, `#rsvp` and similar work. The page scrolls there once the invitation is opened.
- The previous session ran the dev server on port **5179** (`npx vite --port 5179 --strictPort`). Any port works.

---

## 2. Folder structure

```
kerala wedding invitation website/
├── ASSET-REQUIREMENTS.md     ← Detailed asset brief and checklist (version 3). Keep it updated.
├── PROJECT-HANDOFF.md        ← This document
├── index.html                ← Vite entry HTML: Google Fonts, meta, favicon (inline SVG lotus)
├── package.json / package-lock.json
├── vite.config.js            ← React plugin, publicDir: false (no public/ folder by design)
├── .gitignore                ← node_modules, dist
├── node_modules/             ← installed dependencies
├── dist/                     ← build output (generated; safe to delete or rebuild)
│
├── Assets/                   ← THE USER'S PRODUCTION ASSETS FOLDER. Currently EMPTY.
│                               Capital "A". Never delete, rename or overwrite anything here.
│
├── Inspirations/             ← REFERENCE MATERIAL ONLY (not production assets). See §7.
│   ├── Screenshot 2026-11-22 162804.png / 162823.png / 162846.png
│   ├── Screen Recording 2026-11-22 162653.mp4 / 163108.mp4 / 163805.mp4
│   ├── 3d2512c7-….png / 5f05aad9-….png / ad808db6-….png   (lotus-lake couple references)
│   └── WhatsApp Video 2026-11-22 at 6.06.25 PM.mp4 / 6.06.26 PM.mp4
│
└── src/
    ├── main.jsx              ← React root; imports tokens.css, base.css, ui.css
    ├── App.jsx               ← Composes the 10 sections, nav and music; opening-overlay state; ?skip-intro
    │
    ├── data/
    │   ├── wedding.js        ← ★ ALL editable wedding CONTENT (placeholders). Edit text here.
    │   └── assets.js         ← ★ Asset registry: auto-discovers Assets/** at build time; ASSETS slot map
    │
    ├── styles/
    │   ├── tokens.css        ← ★ Design tokens: palette, type scale, spacing, radii, shadows, Kasavu, motion
    │   └── base.css          ← Reset, layout helpers (.container, .section--*), .eyebrow, .reveal, reduced motion
    │
    ├── hooks/
    │   ├── useInView.js        ← IntersectionObserver, fires once (drives <Reveal>)
    │   ├── useReducedMotion.js ← prefers-reduced-motion
    │   ├── useMediaQuery.js    ← generic media-query hook (hero chooses its desktop or mobile composition)
    │   ├── useParallax.js      ← gentle rAF translateY parallax (off with reduced motion)
    │   ├── useCountdown.js     ← live days, hours, minutes, seconds
    │   ├── useActiveSection.js ← highlights the current nav item
    │   └── useScrollLock.js    ← reference-counted body scroll lock (opening, lightbox, mobile menu)
    │
    ├── components/
    │   ├── ui/                 ← Reusable UI
    │   │   ├── Reveal.jsx          scroll reveal wrapper (up, fade, zoom, left, right; delay)
    │   │   ├── SectionHeading.jsx  numbered eyebrow, title, flourish, intro (center or left; light)
    │   │   ├── Button.jsx          forwardRef button or link (primary, gold, outline, ghost-light; md or lg)
    │   │   ├── AssetImage.jsx      ★ renders Assets/ file OR a labelled placeholder OR a custom fallback
    │   │   ├── AddToCalendar.jsx   Google Calendar link and .ics download menu
    │   │   ├── KasavuDivider.jsx   KasavuDivider (bands and white lotus) and KasavuEdge (full-width zari strip)
    │   │   └── ui.css              buttons, headings, dividers, lotus cluster, placeholders (.asset-ph, .ph-tag), ATC menu
    │   ├── motifs/
    │   │   ├── Motifs.jsx      ← SVG motifs: Lotus (line), LotusBloom (pink or white), LotusCluster, Nilavilakku,
    │   │   │                     CoconutPalm, Jasmine, BananaLeaf, Pookalam, OmEmblem, Flourish, TempleBell,
    │   │   │                     Kathakali, Chenda
    │   │   └── Botanicals.jsx  ← seeded() RNG, CoconutFrond, LotusPad, LotusPond, BloomPaths, Kuruthola,
    │   │                         Mukhappu (Kerala gable), Urli (brass bowl), Petal
    │   └── layout/
    │       ├── Navigation.jsx/.css   fixed nav (appears after opening), active-section highlight, mobile drawer
    │       └── MusicToggle.jsx/.css  floating music button: OFF by default, plays only on click
    │
    └── sections/               ← One folder per section, numbered in page order
        ├── 01-OpeningInvitation/   OpeningInvitation.jsx/.css
        ├── 02-WeddingHero/         WeddingHero.jsx/.css, LotusLakeScene.jsx (illustrated stand-in scene)
        ├── 03-WeddingInvitation/   WeddingInvitation.jsx/.css
        ├── 04-MeetTheCouple/       MeetTheCouple.jsx/.css
        ├── 05-WeddingCountdown/    WeddingCountdown.jsx/.css
        ├── 06-WeddingCelebrations/ WeddingCelebrations.jsx/.css, EventArt.jsx (four illustrated stand-ins)
        ├── 07-CeremonyDetails/     CeremonyDetails.jsx/.css
        ├── 08-VenueDirections/     VenueDirections.jsx/.css, NalukettuScene.jsx (illustrated venue stand-in)
        ├── 09-WeddingGallery/      WeddingGallery.jsx/.css (grid and lightbox)
        └── 10-RsvpThankYou/        RsvpThankYou.jsx/.css, RsvpForm.jsx
```

There is no `public/` folder; this is intentional (`publicDir: false`). Assets come from `Assets/` through the registry.

---

## 3. Architecture and how the code works

### 3.1 Content is data-driven
`src/data/wedding.js` holds **every piece of wedding content**:
- the couple (names, bios, parents, hometown, profession)
- `dateISO`, used by the countdown and calendar (currently the **placeholder** `2027-02-14T10:30:00+05:30`)
- `dateLabel`, plus `dateParts` (weekday, day, month, year) for the formal invitation's date band
- the blessing and invitation messages (`invitationMessage`, `invitationIntro`, `invitationRequest`)
- families, venue (`mapQuery` drives the map and directions; currently `'Kerala, India'`)
- the **four events** (`events[]`): ceremony details and rituals, RSVP (`endpoint`, deadline, contacts), and the closing texts

**Note:** `dateLabel` and `dateParts` both need editing when the real date is known.

### 3.2 Asset registry and placeholders (key mechanism)
- `src/data/assets.js` uses `import.meta.glob('/Assets/**/*.{jpg,jpeg,png,webp,avif,svg,gif,mp3,m4a,ogg,wav}')`. Every file in `Assets/` is discovered at build time.
- `asset(path)` resolves a path relative to `Assets/`. **The extension is flexible**: it matches by name, so `.jpg` can replace `.webp`.
- `ASSETS` is the central slot map: every asset path the site expects. **It must stay in sync with `ASSET-REQUIREMENTS.md`.**
- `<AssetImage path=… fallback=…>` renders the real file if it exists. Otherwise it shows the given `fallback` (an illustrated stand-in) or a default labelled placeholder showing the expected `Assets/...` path. **This is how the "drop a file in and it appears" workflow works.** No broken images.
- **After adding files to `Assets/`, restart the dev server** if they don't appear, because the glob runs at build time.

### 3.3 App flow
1. `App.jsx` shows `<OpeningInvitation>` as a full-screen overlay (`role="dialog"`, with scroll locked) until it's opened.
2. When opened, `opened = true`: the overlay unmounts, the nav and music button appear, and the hero's entrance animation starts (`ready` prop). The page scrolls to the URL hash if there is one, otherwise to the top.
3. `<main>` renders sections 02–10 in order.

### 3.4 Styling conventions
- **Design tokens only.** Use `var(--c-*)`, `--fs-*`, `--space-*` and so on from `tokens.css`. Don't hard-code new colours in sections, except inside illustrations.
- BEM-like class names per section (`.hero__*`, `.invite__*`, `.event__*`…).
- Every section CSS file ends with its responsive media queries. Breakpoints in use:
  - **720px:** phone layout.
  - **900px / 1024px:** tablet adjustments.
  - The hero also uses **`(max-aspect-ratio: 4/5)`**, so portrait tablets get the portrait composition.
- **Reduced motion** is respected globally in `base.css`, and per section for continuous animations.

---

## 4. Design system (approved)

### 4.1 Colour palette (final, set in `tokens.css`)
| Token | Name | Hex | Usage |
|---|---|---|---|
| `--c-ivory` | Warm Ivory | `#F8F5EB` | **Primary background** |
| `--c-biscuit` | Light Biscuit Beige | `#E8D8BD` | **Primary background** (warm sections, flat-lays) |
| `--c-sage` | Soft Sage Green | `#D5DEC9` | Supporting backgrounds, decorative areas |
| `--c-leaf` | Leaf Green | `#65765C` | Supporting, labels, foliage |
| `--c-forest` | Deep Forest Green | `#354B37` | **Selected contrasting sections** (countdown, Mehendi card, footer), primary buttons |
| `--c-gold` | Kasavu Gold | `#B89A62` | Kasavu borders, ornaments, fine detailing |
| `--c-lotus` | Lotus Pink | `#D9A9A2` | **Selected floral compositions only** (soft and dusty, never magenta) |
| `--c-white` | White | `#FFFFFF` | Cards, form fields |
| `--c-brown` | Earth Brown | `#756044` | **Typography and occasional accents only** |

- Derived shades exist: `--c-forest-deep`, `--c-sage-soft`, `--c-gold-soft`, `--c-gold-deep`, `--c-lotus-soft`, `--c-heading` (#2F4331, a forest-tinted heading colour), `--c-ink` (#4B3D2A, body text) and so on.
- **Brown must NOT dominate.** The first prototype was rejected for being "too brown/beige". Brown appears only in text, wood (doors, boat) and small accents.
- **Vary the backgrounds between sections:** ivory, biscuit, sage, forest and lotus tints, so the page isn't monotonous.
- **Avoid** neon, heavy gradients, excessive red or maroon, and dark brown backgrounds.

### 4.2 Typography
- **Cormorant Garamond:** headings, couple names, editorial and italic "script" text (`.script`).
- **Manrope:** body text, navigation, labels, buttons and UI.
- Labels never go below about 12.5px (`--fs-label: 0.78rem`). Names and headings have strong presence (for example `--fs-display`, `--fs-2xl`). Avoid tiny or thin type.

### 4.3 Shape, depth and motion
- Restrained corners (2–10px). **Temple-arch shapes** (`--radius-arch`) for portraits and countdown elements. Pill-shaped buttons.
- Soft green-tinted shadows (`--shadow-soft`, `--shadow-card`, `--shadow-lift`, `--shadow-paper`).
- Motion should be slow, elegant and meaningful: fades, reveals, gentle parallax, slow ambient loops. **No fast carousels.**

### 4.4 Cultural visual language (use selectively and tastefully)
| Element | Role | Where it's used now |
|---|---|---|
| **Pink and white lotus** | **The recurring motif** | Hero, dividers, opening envelope, formal invitation, Muhurtham, rituals, RSVP, closing |
| Coconut palms and fronds (realistic) | Kerala atmosphere | Opening, hero, couple, countdown, closing |
| Banana leaves | Natural framing | Opening, invitation flat-lay, ceremony |
| Nilavilakku (brass lamp) | Sacred light | Opening, formal invitation, Muhurtham art, ceremony, closing |
| Kasavu borders (gold zari bands) | Signature detailing | Cards, edges, dividers everywhere |
| Jasmine | Delicate floral detail | Opening strands, cards, portraits, RSVP |
| Kerala wooden architecture (Nalukettu, mukhappu gable, teak doors) | Heritage | Opening doorway, venue illustration |
| Kerala wedding mandapam | Ceremony | Section 07 frame, Muhurtham card |
| **Chenda / Chenda Melam** | **Signature accent: rare** | Countdown (corner drums), Haldi & Sangeet card art |
| **Kathakali** figurine or motif | **Signature accent: one place** | Reception card art (gold medallion) |
| Pookalam, kuruthola, urli | Subtle supporting patterns | Countdown background, opening festoon, threshold |

**Avoid:** generic North-Indian or Rajasthani decor, excessive red, temple-heavy imagery in the hero, crowded "festival poster" layouts, and cartoon illustration.

---

## 5. The finalised 10-section structure

**This order is final. Do not add, remove or reorder sections. No "Our Story" or relationship timeline.**

| # | Section | DOM id | Purpose and expected content |
|---|---|---|---|
| 01 | **Opening Invitation** | `opening` (overlay) | An immersive welcome: a Kerala wooden doorway with a central invitation (Ganesha blessing, names, date, venue, an Open Invitation CTA). Tapping it plays a cinematic reveal, then the door opens. |
| 02 | **Wedding Hero** | `hero` | A full-screen cinematic **Kerala lotus lake with the couple in a traditional boat**, plus names and date. **Highest-priority visual.** |
| 03 | **Wedding Invitation** | `invitation` | Formal, authentic Kerala invitation **stationery**: Ganesha blessing, family message, names, date, ceremony details, venue. |
| 04 | **Meet the Couple** | `couple` | Bride and groom portraits with short personal details. No timeline. |
| 05 | **Wedding Countdown** | `countdown` | A live, elegant countdown (days, hours, minutes, seconds) to the Muhurtham. |
| 06 | **Wedding Celebrations** | `celebrations` | **Exactly four** events: Mehendi · Haldi & Sangeet · Wedding / Muhurtham · Reception. |
| 07 | **Wedding Ceremony Details** | `ceremony` | Muhurtham time, Nakshatram, arrival, sadya, dress code, and the rituals of the day. |
| 08 | **Venue & Directions** | `venue` | Venue name, address, notes, embedded map, Get Directions and Copy Address. |
| 09 | **Wedding Gallery** | `gallery` | An editorial photo grid with a lightbox. |
| 10 | **RSVP & Thank You** | `rsvp` | An RSVP form (attendance, guests, events, dietary needs, message), a closing blessing and thank-you, then the footer. |

**Supporting elements (not sections):** responsive navigation, a floating music toggle (off by default), smooth scrolling, Add to Calendar, Kasavu dividers, lotus decorations, reveal transitions and accessible focus states.

---

## 6. Section-specific decisions and requirements

### 01 — Opening Invitation
- ✅ **Keep** the traditional Kerala wooden doorway concept: teak doors, mukhappu gable, pillars, kuruthola festoon, coconut fronds, nilavilakku, banana leaves, brass urli.
- ✅ **Preserve** the door-opening interaction: the doors swing open in 3D and the view moves through the doorway.
- The central invitation **needed refinement** (the user disliked the "plain white rectangular card"). The **two WhatsApp reference videos** are specifically for this section's presentation and animation (see §7). **They are NOT references for Section 03.**
- **Current implementation (version 3, awaiting review):** a premium **envelope**.
  - **Flap:** Ganesha (an Om placeholder), the blessing and the names.
  - **Pocket:** "invite you to celebrate", date, venue, lotus cluster and jasmine.
  - **Seal:** a gold lotus **wax seal** joins the two and pulses gently.
  - **Sequence when the seal or button is tapped:** the seal lifts → the flap folds open in 3D → an inner "Shubha Vivaham" letter rises → the envelope fades → **the doors open** → the view walks through. Total about 4.6s; reduced motion gives a 0.45s fade.
  - Uses paper-texture and wax-seal slots when those assets exist.

### 02 — Wedding Hero (highest priority)
**Desired environment:** a lake full of pink and white lotus flowers and large green lotus leaves, with a traditional Kerala wooden boat. It has **realistic coconut trees**, lush tropical Kerala greenery, and a beautiful natural sky with soft sunlight and reflections. **The bride and groom sit together in the boat.**
- **Bride:** ivory or white Kerala **Kasavu saree** with a gold border, traditional gold jewellery, **jasmine** in her hair.
- **Groom:** cream or ivory traditional shirt, **Kerala mundu**.
- **Rendering:** **realistic and cinematic**: natural proportions, realistic fabric and jewellery, realistic water and light, atmospheric depth. **Not cartoon, toy or game-like.** No random stock photos and no real-person wedding photos as the hero.

**Reference distinction (critical):**
- The **lotus-lake images** in `Inspirations/` (three PNGs of couples in lotus lakes or boats) are **composition and environment references only**. They are photos of other real couples and must not be used in the site.
- A **video** was described by the user as the reference for **rendering quality and atmosphere only**. **Do NOT copy its temple. Do NOT add any temple to the hero.** See §7 for which file this is: it's ambiguous and needs confirming with the user.
- **Composition:** desktop is a wide landscape with names in the open sky on the left and the couple and boat on the right. Mobile is a portrait recomposition with names at the top and the boat and couple in the lower centre. Use **separate desktop and mobile artwork**, not a crop.
- **Entrance animation (implemented):**
  1. The lake fades in.
  2. The lotus field settles.
  3. The boat glides in.
  4. The names and date reveal.

  Then the boat bobs, ripples spread, light shimmers on the water, foreground lotuses sway and petals drift. Everything is slow, with no slideshow.
- **Current implementation:** an **illustrated SVG stand-in** of exactly this scene (`LotusLakeScene.jsx`), with separate desktop and portrait compositions, labelled "Placeholder · 3D couple artwork" above the empty boat. **The realistic rendering can only come from supplied artwork.** Code cannot produce photorealistic 3D. Two artwork modes are wired (see §8):
  - **Option A:** single images.
  - **Option B:** layered scene plus boat-and-couple images, for the full staged entrance.

### 03 — Wedding Invitation (formal stationery; separate from 01)
- It must look like **authentic Kerala Hindu wedding invitation stationery**:
  - ivory or biscuit paper texture
  - Kasavu-inspired borders and muted gold detailing
  - lotus and jasmine decoration
  - the Ganesha blessing, family invitation message, bride and groom names, wedding date, ceremony details and venue
- **Not** a text-heavy, plain rectangular card.
- **Current implementation (version 3, awaiting review):** an **arch-topped card** inside a triple Kasavu frame, on a biscuit linen flat-lay (sage envelope with a gold seal, jasmine, banana leaf, lotuses on the corners). The content is split into six tiers:
  1. a Ganesha medallion and "॥ Om Shri Ganeshaya Namah ॥"
  2. both families' parents side by side
  3. large names separated by a lotus cluster
  4. an engraved date band (day · DD / Month · year) and the Malayalam date
  5. Muhurtham and Nakshatram tiles with icons
  6. the venue, a directions link and Add to Calendar

### 04 Meet the Couple · 05 Countdown · 07 Ceremony · 08 Venue · 09 Gallery · 10 RSVP & Thank You
**Their visual direction is APPROVED. Do not redesign them unnecessarily.** Only small consistency fixes, if genuinely needed.
- **04:** an asymmetric editorial layout on sage. Arched portraits with offset biscuit or lotus-pink backdrops, very large names, and a gold "&" divider.
- **05:** forest green with large ivory numerals divided by gold hairlines and lotus markers, a rotating Pookalam, Chenda drums in the corners, coconut fronds and Kasavu edges.
- **07:** a kuruthola festoon. A mandapam frame (green canopy, Kasavu band, brass pillars) holds the Muhurtham details, beside an image with an offset gold frame. Then an alternating rituals timeline with lotus nodes.
- **08:** a full-width illustrated Nalukettu band (stand-in for the venue photo) with parallax. The venue card and a postcard-style map overlap it.
- **09:** an editorial grid (tall, wide, standard and large 2×2 tiles) with captions and a keyboard-accessible lightbox.
- **10:** a sage reply panel beside the RSVP form card. Then the closing ("Sarve Bhavantu Sukhinah", "Thank you", lamps, fronds, a lotus pond) and a forest-green footer.

### 06 — Wedding Celebrations (final categories)
**Exactly these four cards, in this order:**
1. **Mehendi:** forest green and henna copper, a henna mandala, paisleys, jasmine.
2. **Haldi & Sangeet:** **one combined card**. Turmeric yellow, marigold garlands, twinkling string lights, drums.
3. **Wedding / Muhurtham:** the feature card. Kerala mandapam, Kasavu band, lotuses, nilavilakku, "Main Ceremony" badge.
4. **Reception:** ivory and gold, a floral arch, evening bokeh lights, a Kathakali medallion.

- **Never** add Engagement (Nischayam) or Family Gathering. These existed in earlier versions and were removed at the user's request.
- Every card has editable `name`, `subtitle`, `date`, `time`, `place` and `description` placeholders in `wedding.js → events[]`.
- **Desktop layout:** row 1 is [Mehendi 5/12 | Haldi & Sangeet 7/12]; row 2 is [Muhurtham feature 7/12 | Reception 5/12].
- **Tablet:** two cards, then each feature card at full width. **Mobile:** one column in chronological order.

---

## 7. Reference material inventory

All files are in `Inspirations/`. **They are references, not production assets.** Never copy them into `Assets/` or use them on the site. **No reference website names or URLs were recorded** by the user. The site names below are only what's visible in the recordings.

| File | Type | What it shows (inspected) | Relates to | Inspiration taken | What NOT to take |
|---|---|---|---|---|---|
| `Screenshot 2026-11-22 162804.png`, `162823.png`, `162846.png` | Screenshots of reference wedding sites | Centred Ganesha blessing, large serif couple names, temple pillars with jasmine garlands and nilavilakku, a garland-framed hero, a floating music button | General direction, sections 01–02 | Centred blessing and name hierarchy, garland framing, floating music button | Their maroon or red palette, North-Indian styling, Tamil gopuram or temple imagery |
| `Screen Recording 2026-11-22 162653.mp4` (32s) | Desktop scroll-through of a site ("Vijay & Rashmika") | Lattice-pattern loader, illustrated temple hero with banana leaves and clouds, a "Couple" scroll card, "Wedding Journey" event cards (Mehendi, Haldi & Sangeet…), boxed maroon countdown, venue with photo and map, maroon footer | Overall flow, events, countdown, venue | Ornamental loader idea, event-card listing, venue card with map | Maroon palette, temple hero, boxed timer |
| `Screen Recording 2026-11-22 163108.mp4` (25s) | Site ("Ishan & Priya") | Navy and cream, a circular couple portrait intro, photo hero, an "Here's our story" timeline, wedding-day schedule, closing photo | Typography and spacing reference only | Elegant serif and cream editorial feel | **The "Our Story" timeline (explicitly excluded)**, navy palette, real-photo hero |
| `Screen Recording 2026-11-22 163805.mp4` (28s) | Site ("Vaibhav & Kalindi") | Illustrated arch hero with bells and a temple spire; a **realistic 3D-style scene of a couple walking to a temple**; golden mandala and jali transitions; peacock and chhatri illustrations; arched event cards; RSVP; a **realistic lotus lake with pink lotuses and a decorated elephant** | **Likely the hero's "rendering quality and atmosphere" reference** (see note) | Realistic, cinematic, painterly 3D rendering; lush lotus-lake water and flowers; warm light | **Temples, elephants, chhatris, peacocks, North-Indian styling.** Never put a temple in the hero. |
| `3d2512c7-….png`, `5f05aad9-….png`, `ad808db6-….png` | Images | Couples in lotus-filled lakes or traditional boats, pink lotuses, tropical surroundings | **Section 02 hero**: composition and environment | Low water-level camera, boat in a lotus field, foreground lotuses for depth, palms behind | These are real people; never use them as site images |
| `WhatsApp Video 2026-11-22 at 6.06.25 PM.mp4` (2.5s) | Phone recording of a site on a tablet | Illustrated hero with a **maroon embroidered envelope and gold seal**, "You're Invited"; tapping the seal opens it, revealing an illustrated temple and the couple, then fades to white with floating petals | **Section 01 opening** (per the user) | Tap-the-seal envelope reveal, petals | Maroon colour, temple |
| `WhatsApp Video 2026-11-22 at 6.06.26 PM.mp4` (2.2s) | Phone recording | A **white envelope with a gold wax seal** and names; a finger taps the seal and it opens to a realistic temple-at-sunset scene with names and hanging bells | **Section 01 opening** (per the user) | Ivory envelope, wax seal, tap-to-open, premium paper feel | Temple scene |

**⚠ Ambiguity to confirm with the user:** the user said **"two reference videos for the Opening Invitation"** and **"a fourth uploaded video for the hero's rendering quality only (do not copy its temple)"**. Only two new videos (the WhatsApp clips) appeared. Both show an envelope opening, so they were treated as the Section 01 references. The best match for the hero rendering reference is **`Screen Recording 163805.mp4`** (realistic 3D scenes and a lotus lake, with a temple). **Ask the user to confirm.** If a separate hero rendering video was meant, **it is not in the project folder and must be supplied again.** Note that the user also referred to an `inspiration/hero-style/` folder: **it does not exist**. The lotus-lake PNGs are directly in `Inspirations/`.

---

## 8. Asset inventory and management

### 8.1 Current state
- **`Assets/` is EMPTY.** No production assets have been collected yet. Every image on the site is either an illustrated SVG stand-in or a labelled placeholder.
- **Do not invent, generate or download "final" assets.** Don't use stock photos or reference images.

### 8.2 Requirements document
- **`ASSET-REQUIREMENTS.md` exists (version 3)** and is the authoritative brief. For every asset it gives the purpose, visual description, desktop and mobile requirements, ratio, resolution, format, filename and exact path, plus a **checklist**:
  - **Essential: 16**
  - **Recommended: 10**
  - **Optional: 24**
- **Asset art direction:** the global brief (realistic 3D, natural proportions, palette grading, soft dusty lotus pink) is at the top of the document.
- **Only the hero needs separate desktop and mobile artwork.** Everything else is one image with a stated safe zone.
  - **Hero, desktop:** 16:9, 3200×1800, used on desktop and landscape tablets. Couple right of centre, left half calm sky.
  - **Hero, mobile:** 1:2, 1290×2580, used on phones and **portrait tablets**. Top half sky, couple in the lower centre.
  - **Option B (layered):** `hero-scene(.webp/-mobile)` plus a transparent `hero-couple-boat(.png/-mobile)` at the same size and camera.

### 8.3 Folder layout and naming (from the requirements document)
```
Assets/
├── audio/            background-music.mp3
├── images/
│   ├── opening/      ganesha-blessing.png, wax-seal.png, envelope-paper.webp,
│   │                 kerala-door-left.webp, kerala-door-right.webp, opening-backdrop.webp
│   ├── hero/         hero-couple.webp, hero-couple-mobile.webp, hero-foreground-lotus.png,
│   │                 hero-scene.webp, hero-scene-mobile.webp, hero-couple-boat.png, hero-couple-boat-mobile.png
│   ├── invitation/   paper-texture.webp, arch-ornament.png (needs wiring)
│   ├── couple/       groom-portrait.webp, bride-portrait.webp
│   ├── countdown/    countdown-backdrop.webp
│   ├── celebrations/ event-mehendi.webp, event-haldi-sangeet.webp, event-muhurtham.webp, event-reception.webp
│   ├── ceremony/     ceremony-mandapam.webp
│   ├── venue/        venue-exterior.webp
│   ├── gallery/      gallery-01.webp … gallery-09.webp
│   ├── rsvp/         thank-you-backdrop.webp
│   └── decor/        D1–D14 cut-outs (nilavilakku, lotus-white, lotus-pink, banana-leaf, coconut-frond,
│                     jasmine-strand, kathakali, kasavu-border, chenda, nalukettu, pookalam, urli,
│                     kuruthola, mukhappu): ALL need wiring
└── social/           share-preview.jpg (needs wiring)
```
- **Naming:** lowercase with hyphens, exactly as listed. **The extension is flexible** (webp, jpg, png).
- **Formats:** photos and illustrations as WebP at quality 80–85; cut-outs as PNG with transparency; audio as MP3.
- Slot paths live in `src/data/assets.js → ASSETS`. **If you add a slot, update both `assets.js` and `ASSET-REQUIREMENTS.md`.**

### 8.4 "Plug-in ready" vs "needs wiring"
- **Plug-in ready** (a slot exists, so dropping the file in shows it):
  - Ganesha, wax seal, envelope paper, door leaves, opening backdrop
  - hero: options A and B, plus the foreground
  - paper texture, both portraits, countdown backdrop
  - the four event images, mandapam, venue, 9 gallery images
  - thank-you backdrop, music
- **Needs wiring** (no slot yet; I'll connect these in Phase 3 without changing the layout):
  - D1–D14 decor cut-outs
  - `invitation/arch-ornament.png`
  - `social/share-preview.jpg` (also needs `og:` meta tags in `index.html`)
  - an extra-hero-scenes crossfade

---

## 9. Implementation status

### 9.1 Already implemented (working, verified in headless Chrome at 1440px, 820px and 390px; no console errors; production build passes)
- All **10 sections** in the correct order, each with its own component and CSS.
- **Opening:** the doorway scene, the envelope with wax seal, the multi-stage reveal, then the door-opening and walk-through. Scroll is locked while it's showing, and the CTA receives focus.
- **Navigation:** fixed, appears after opening, active-section highlight, mobile drawer (closes on Escape), smooth scrolling.
- **Hero:** layered illustrated lotus lake (desktop and portrait compositions), staged entrance, parallax, boat bob, ripples, shimmer, drifting petals, swaying foreground lotuses. Supports artwork options A and B.
- **Countdown:** live, ticking every second; shows "The auspicious day is here" when it reaches zero.
- **Add to Calendar:** Google Calendar link and `.ics` download (with a one-day reminder). Used in sections 03 and 05.
- **Venue:** map iframe, Get Directions (Google Maps), Copy Address (clipboard with feedback).
- **Gallery:** grid and lightbox (keyboard ←/→/Esc, focus restore, scroll lock, previous and next).
- **RSVP form:** validation (name, phone, optional email, attendance; event choice if attending), guest count, event chips, dietary needs, message. Success and error states, and focus moves to the first error.
- **Music toggle:** off by default and only plays on click. Shows "Music will be added soon" while no audio file exists.
- **Reveal-on-scroll animations**, parallax (hero, venue), reduced-motion support throughout.
- **Responsive layouts** for phone, tablet and desktop in every section. No horizontal overflow at 390px.
- **Accessibility:** skip link, `aria` on dialog, menu, timer, lightbox and form errors, and visible focus states.

### 9.2 Partially implemented / placeholder state
- **Every image area uses an illustrated stand-in or a labelled placeholder** (`Assets/` is empty). Visible "Placeholder · …" tags appear in:
  - the hero (above the boat)
  - all four event cards
  - the venue band
  - portraits, mandapam and gallery tiles (which show the expected file path)
- **Hero realism:** the illustrated SVG approximates the concept. **Realistic 3D can only come from the supplied artwork.**
- **All content** is placeholder text in `wedding.js`, and the countdown targets a placeholder date.
- **RSVP storage:** with `rsvp.endpoint` empty, responses are saved **only in the visitor's browser** (`localStorage`). Real collection needs a form backend URL, such as Formspree or Google Apps Script.
- **Map:** `mapQuery: 'Kerala, India'` is a placeholder.
- **Music:** no audio file yet.

### 9.3 Planned, not implemented
- Phase 3 asset integration, including wiring the "needs wiring" items in §8.4.
- Social sharing meta (`og:image`, `og:title`) and a real `<title>` with the couple's names.
- An optional hero crossfade between multiple scenes.
- Phase 4: per-section final refinement with user approval.

### 9.4 Status of the user's latest priority list
The user's most recent brief listed these priorities. **Items 1–5 were implemented in the previous session, but the user has NOT yet reviewed or approved them.**

| # | Priority | Status |
|---|---|---|
| 1 | Hero: lotus lake, boat, realistic coconut trees | ✅ Implemented as an illustrated stand-in, with artwork slots (A and B) ready. **Awaiting review.** |
| 2 | Opening Invitation refinement (dedicated references) | ✅ Envelope and wax-seal reveal implemented. **Awaiting review.** |
| 3 | Authentic Kerala formal invitation card | ✅ Arch-topped tiered stationery implemented. **Awaiting review.** |
| 4 | Celebrations: four final categories | ✅ Mehendi · Haldi & Sangeet · Wedding / Muhurtham · Reception. **Awaiting review.** |
| 5 | Asset requirements for desktop and mobile | ✅ `ASSET-REQUIREMENTS.md` version 3. |
| 6 | **Review on localhost before final asset collection** | ⏳ **PENDING: this is the next step.** |

### 9.5 Approved design decisions (do not revisit without the user asking)
- The 10-section structure and order; no Our Story.
- The palette and fonts above; brown is not dominant.
- Sections 04, 05, 07, 08, 09 and 10: visual direction approved.
- The door-opening concept for section 01.
- The hero concept: lotus lake, wooden boat, realistic coconut palms, couple in the boat, no temple, realistic (not cartoon).
- Exactly four celebration categories, with Haldi & Sangeet combined.
- Kathakali and Chenda are rare signature accents; lotus is the recurring motif.

---

## 10. Known issues, gaps and technical notes

### 10.1 Known UI caveats
- **Placeholder tags are visible by design.** They'll disappear when assets are supplied (`AssetImage` fallback logic).
- The hero's **illustrated** coconut palms and lotus lake are stylised, not photoreal. This is a known limitation until the artwork arrives.
- The Opening has a secondary "Open Invitation" button below the envelope (`aria-hidden`, `tabIndex=-1`). **The wax seal is the accessible primary control.**
- On very short landscape screens (under 700px tall), the envelope is scaled down. Worth a manual check during review.

### 10.2 Technical notes
- **Not a git repo.** There's no undo history. Recommend `git init` plus an initial commit (with the user's consent) before major work.
- **`Assets/` must stay with a capital A**: the glob in `assets.js` uses `/Assets/**`. `Inspirations/` is also capitalised.
- New files in `Assets/` are picked up at build or dev-server start. **Restart `npm run dev`** if a file doesn't appear.
- `src/components/motifs/Motifs.jsx` exports a few currently **unused** items: `TempleBell`, `CoconutPalm` and the `MOTIFS` map. They're harmless and can stay.
- Illustrated SVG scenes (`LotusLakeScene.jsx`, `NalukettuScene.jsx`, `EventArt.jsx`) use a **seeded RNG**, so they render identically every time. Their SVG `id`s are namespaced per variant and layer to avoid clashes.
- In `useParallax`, the parent element's position drives the transform. Elements using it must sit inside a positioned, overflow-hidden parent.
- `App.jsx` sets `aria-hidden` on `<main>` while the opening overlay is shown.

### 10.3 Content that must come from the user
Every `[bracketed]` value in `src/data/wedding.js`:
- names and full names, parents, family house names and places
- the real **dateISO**, `dateLabel`, `dateParts` and Malayalam date
- Muhurtham time, Nakshatram, arrival, sadya, dress code
- the four events' dates, times, venues and descriptions
- venue name, hall, address, `mapQuery` and notes
- RSVP deadline, contacts and `endpoint`
- signatures, hashtag, bios, professions and gallery captions (captions are in `WeddingGallery.jsx`)

### 10.4 How to view reference videos (no ffmpeg available)
The previous session extracted frames by:
1. Loading the `.mp4` into an HTML `<video>` in **headless Chrome** (`C:/Program Files/Google/Chrome/Application/chrome.exe`, with `--allow-file-access-from-files`).
2. Seeking to several timestamps and drawing them onto a `<canvas>` contact sheet.
3. Taking a screenshot over the DevTools protocol, driven by a small Node script (Node 24 has a global `WebSocket`).

Those helper scripts lived in the old session's temporary scratchpad and **are gone**. Recreate them if needed. The same approach (Chrome over DevTools protocol) was used for visual QA screenshots at 1440×900, 820×1180 and 390×844.

---

## 11. Workflow, project rules and restrictions

### 11.1 Phased workflow (agreed with the user)
1. **Phase 1, prototype:** done, followed by two visual redesign rounds.
2. **Phase 2, asset planning:** done (`ASSET-REQUIREMENTS.md` version 3).
3. **Phase 3, asset integration:** **not started**. Begin only after the user supplies assets to `Assets/`.
4. **Phase 4, section-by-section refinement:** finalise **one section at a time**, and **don't move on until the user approves** the current one. Preserve approved sections.

### 11.2 How the next session must work
1. Read `PROJECT-HANDOFF.md` completely.
2. Inspect the project and codebase.
3. Verify the actual implementation against this document, and report any discrepancies to the user.
4. Inspect `Assets/` (expected to be empty unless the user has added files) and `Inspirations/`.
5. **Never rebuild the website from scratch.** Make targeted, incremental edits.
6. Preserve the 10-section structure, approved sections and all working functionality.
7. Don't integrate final assets until they've been collected and supplied.
8. Finalise one section at a time, with the user's approval.
9. After visual changes: run `npm run build`, check the console for errors, and check desktop, tablet and mobile.

### 11.3 ❌ DO NOT
- ❌ Change the 10-section order, or add or remove major sections.
- ❌ Add an "Our Story" or relationship timeline section.
- ❌ Add Engagement / Nischayam or Family Gathering events. Separate Haldi and Sangeet cards are also not allowed.
- ❌ Add a temple (or palace, elephant or North-Indian architecture) to the Wedding Hero.
- ❌ Make the hero or any characters cartoonish, toy-like or game-like.
- ❌ Use random or unrelated stock photographs, or use reference images (`Inspirations/`) as site assets.
- ❌ Overwrite, delete, rename or move anything in `Assets/` or `Inspirations/`.
- ❌ Redesign approved sections (04, 05, 07, 08, 09, 10) unnecessarily.
- ❌ Invent real wedding details (names, dates, venues, families).
- ❌ Begin final asset integration before the assets are supplied.
- ❌ Replace the architecture (Vite, React, plain CSS, data-driven content, asset registry) or add heavy dependencies without a valid reason.
- ❌ Let brown dominate backgrounds, or use excessive red or maroon, neon or heavy gradients.
- ❌ Autoplay music. It must stay off until the visitor presses the button.

---

## 12. NEXT SESSION — START HERE

1. **Read this file fully**, then open:
   - `src/App.jsx`
   - `src/data/wedding.js`
   - `src/data/assets.js`
   - `src/styles/tokens.css`
   - the four recently changed sections: `src/sections/01-OpeningInvitation/`, `02-WeddingHero/`, `03-WeddingInvitation/` and `06-WeddingCelebrations/`
2. **Check the folders.**
   - `Assets/`: is it still empty? If files were added, compare them against `ASSET-REQUIREMENTS.md` and its checklist.
   - `Inspirations/`: are there any new files?
3. **Run it:** `npm run dev`. Open `/` to see the opening envelope and door, and `/?skip-intro` to go straight to the hero. Run `npm run build` to confirm it compiles cleanly.
4. **First task:** **support the user's localhost review** of the four recently changed sections (priority 6 in §9.4):
   - 02 Hero
   - 01 Opening envelope
   - 03 Formal invitation
   - 06 Celebrations (four cards)

   Ask for feedback and apply only the changes they request, **one section at a time**. The hero is the highest priority.
5. **Ask the user to confirm** the open questions:
   - **(a)** Is `Screen Recording 163805.mp4` the hero "rendering quality" reference video? If not, ask them to supply the missing video.
   - **(b)** Do they want `git init` for version history?
   - **(c)** Do they have real wedding details yet?
6. **Only after the user approves** these sections and supplies files in `Assets/`, start **Phase 3 asset integration**, following `ASSET-REQUIREMENTS.md` without changing approved layouts.
