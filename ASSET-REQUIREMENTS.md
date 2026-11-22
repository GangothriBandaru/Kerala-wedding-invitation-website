# Asset Requirements — Kerala Hindu Wedding Invitation

**Version 3: final refinements.** Realistic lotus-lake hero with optional layered artwork, envelope-style opening invitation, arch-topped formal invitation, and the four celebrations (Mehendi · Haldi & Sangeet · Wedding / Muhurtham · Reception).

This document is the complete list of visual and audio assets for the 10-section website, organised section by section. Every ratio, crop and safe zone below comes from the **current redesigned layout**.

Put every file inside the existing **`Assets/`** folder at the exact path shown, and the website picks it up automatically. **Nothing here asks you to delete, rename or replace anything already in `Assets/`.**

---

## How to read this document

### Priority

| Label | Meaning |
|---|---|
| **ESSENTIAL** | The site isn't complete without it. A clearly labelled placeholder shows until it is supplied. |
| **RECOMMENDED** | The site already looks finished using a built-in illustrated stand-in, but the real asset noticeably raises the quality. |
| **OPTIONAL DECOR** | A purely decorative upgrade. Without it, nothing looks broken. |

### Code status

| Label | Meaning |
|---|---|
| **Plug-in ready** | A slot already exists. Drop the file at the exact path and it appears, with no code change. |
| **Needs wiring** | A drawn SVG or CSS version is used today. During Phase 3, I'll connect the file **without changing the approved layout**. |

### Desktop and mobile

| Label | Meaning |
|---|---|
| **ONE IMAGE** | One file serves every screen. The site crops and positions it, so **keep the subject inside the stated safe zone**. |
| **SEPARATE VERSIONS** | Phones need their own composition. Both versions must show **the same characters, clothing, setting and look**. |

### File rules

- **Extensions are flexible.** The site matches files by **name**, so `hero-couple.jpg` works in place of `hero-couple.webp`. Keep each name exactly as written: lowercase, with hyphens.
- **Formats:**
  - Illustrations and photographs: `.webp` at quality 80–85, or `.jpg`.
  - Cut-outs: `.png` or `.webp` **with transparency**.
  - Audio: `.mp3`.
- **Size targets:**
  - Full-screen artwork: under ~700 KB.
  - Section images: under ~350 KB.
  - Cut-outs: under ~300 KB.
- Keep master files elsewhere; put only web-ready exports in `Assets/`.

### Screens the layout is designed for

| Device | Viewport | Notes |
|---|---|---|
| Desktop | 1440 × 900, up to 2560 wide | The content area is up to 1240 px wide. |
| Tablet | 768–1024 wide | It uses the **desktop** version wherever two versions exist. |
| Mobile | 390 × 844 | The phone layout starts below 720 px wide. |

---

## Global art direction (applies to every asset)

### Realistic 3D illustration — the signature style
Use it for the **hero** (essential) and, if you like, for the couple portraits, the Muhurtham feature and a few signature objects.

- **Between photorealistic 3D rendering and fine artistic illustration**, in the spirit of a high-end animated feature's concept art rather than a game or cartoon.
- **Natural human proportions** and realistic faces, with no exaggerated eyes or features. **No cartoon, chibi or toy-like characters.**
- **Real fabric behaviour:** the Kasavu saree's gold zari border catching light, the soft drape of the mundu, the sheen of cotton.
- **Detailed jewellery:** temple jewellery, *palakka mala*, *mullamottu mala*, a small bindi, and fresh jasmine in the hair.
- **Soft, cinematic natural light** (golden hour or a soft overcast morning), with gentle depth of field and atmospheric haze.
- **The same two characters** (face, build, clothing) wherever they appear: hero desktop, hero mobile and the couple portraits.

### Colour grading
Grade every image to sit inside the site palette:
- Ivory `#F8F5EB`, biscuit `#E8D8BD`, sage `#D5DEC9`.
- Leaf green `#65765C` and forest green `#354B37`.
- Kasavu gold `#B89A62` and lotus pink `#D9A9A2`.

**Keep the lotus pink soft and dusty.** The magenta in the reference photos is too saturated for this site.

### Cultural elements and where they belong
| Element | Where | Frequency |
|---|---|---|
| Pink and white lotus | Hero, invitation, Muhurtham, dividers, closing | **Recurring motif** |
| Coconut palms and fronds, banana leaves | Opening, hero, couple, countdown, ceremony, venue, closing | Atmosphere throughout |
| Nilavilakku | Opening, Muhurtham, ceremony, closing | Recurring |
| Kasavu borders, jasmine | Cards, dividers, frames | Recurring detail |
| Nalukettu architecture, wooden doors, mukhappu gable | Opening, venue | Two sections |
| Kerala mandapam | Ceremony, Muhurtham | Two sections |
| **Kathakali** | Reception card (Celebrations) | **Signature accent: one place only** |
| **Chenda / Chenda Melam** | Countdown, Haldi & Sangeet (Celebrations) | **Signature accent: two places** |

---

## Folder structure

```
Assets/
├── audio/
├── images/
│   ├── opening/        01 Opening Invitation
│   ├── hero/           02 Wedding Hero
│   ├── invitation/     03 Wedding Invitation
│   ├── couple/         04 Meet the Couple
│   ├── countdown/      05 Wedding Countdown
│   ├── celebrations/   06 Wedding Celebrations
│   ├── ceremony/       07 Ceremony Details
│   ├── venue/          08 Venue & Directions
│   ├── gallery/        09 Wedding Gallery
│   ├── rsvp/           10 RSVP & Thank You
│   └── decor/          Shared cultural cut-outs
└── social/             Link-preview image (WhatsApp etc.)
```

---

## 01 — Opening Invitation

**How it's built:** the Nalukettu entrance stays as it was: a lime-plastered wall and tiled eave, a kuruthola festoon, coconut fronds, the mukhappu gable, a carved teak door with pillars, nilavilakku on both sides, banana leaves and the brass urli.

**What's new in the centre:** the plain card is replaced by a **premium invitation envelope**, inspired by your reference videos:
- **Upper flap:** an ivory and biscuit paper flap with a Kasavu band, carrying the Ganesha blessing and the couple's names.
- **Lower pocket:** shows the "invite you to celebrate" line, the date and the venue, finished with a lotus cluster and jasmine.
- **Wax seal:** a gold lotus wax seal joins the two, gently pulsing.

**The opening sequence**, which starts when the visitor taps the seal or "Open Invitation":
1. The seal lifts away.
2. The flap folds open in 3D.
3. An inner "Shubha Vivaham" letter rises out.
4. The envelope fades.
5. The door swings open as before, and the view walks through it.

The layout is the same on mobile, sized to the screen width.

### 1.1 Ganesha blessing — ESSENTIAL · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | Emblem on the envelope flap **and** at the top of the formal invitation (section 03) |
| Visual | Lord Ganesha seated, front-facing, centred, on a transparent background, in refined gold line or relief style (like an embossed brass emblem). Not cartoon-like, and not bright purple or red. |
| Ratio / resolution | **1 : 1**, **512 × 512 px** (shown at 40–66 px) |
| Format | **PNG with transparency** |
| File | `Assets/images/opening/ganesha-blessing.png` |
| Desktop / mobile | One image, shown at a fixed size. |

### 1.2 Wax seal — RECOMMENDED · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | The seal at the centre of the envelope that guests tap to open it. Today a drawn gold wax seal stands in. |
| Visual | A **realistic wax seal**, photographed or 3D-rendered, top-down. Muted antique-gold or Kasavu-gold wax with an uneven poured edge, pressed with a **lotus** (or the couple's initials inside a lotus). Soft natural shadow. Avoid red or maroon wax. |
| Ratio / resolution | **1 : 1**, **600 × 600 px** (shown at 70–88 px) |
| Format | **PNG with transparency** |
| File | `Assets/images/opening/wax-seal.png` |
| Desktop / mobile | One image. |

### 1.3 Envelope paper texture — OPTIONAL DECOR · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | Real paper grain on the envelope flap, pocket and inner letter |
| Visual | Warm ivory or light-biscuit **handmade or cotton paper**, evenly lit, with no folds or shadows, **tiling seamlessly**. A faint gold fleck is welcome. |
| Ratio / resolution | **1 : 1**, **1024 × 1024 px** (tiled) |
| Format | WebP or JPG |
| File | `Assets/images/opening/envelope-paper.webp` |
| Desktop / mobile | One image, tiled. |

### 1.4 Kerala door leaves (left and right) — OPTIONAL DECOR · Plug-in ready · ONE IMAGE per leaf
| | |
|---|---|
| Visual | **One leaf, straight on, filling the frame edge to edge.** Dark teak or jackwood with carved panels, brass studs, a central brass boss and a ring near the inner edge. |
| Ratio / resolution | **1 : 2.6**, **1000 × 2600 px** each |
| Format | WebP |
| Files | `Assets/images/opening/kerala-door-left.webp`, `Assets/images/opening/kerala-door-right.webp` |
| Desktop / mobile | One image per leaf. Mobile crops the sides, so keep the ring and boss **within the central 70% of the width**. |

### 1.5 Opening backdrop — OPTIONAL DECOR · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Visual | A soft **Nalukettu verandah or lime-plastered wall** with dappled coconut-leaf shadows. The door covers the centre, so put the interest at the edges. |
| Ratio / resolution | **16 : 9**, **2560 × 1440 px** |
| Format | WebP |
| File | `Assets/images/opening/opening-backdrop.webp` |
| Desktop / mobile | One image. |

**Shared decor used here:** D1 nilavilakku, D2/D3 lotus, D4 banana leaf, D5 coconut frond, D6 jasmine, D8 Kasavu, D12 urli, D13 kuruthola, D14 mukhappu.

---

## 02 — Home / Wedding Hero · signature artwork

**Concept:** a **realistic Kerala lotus lake**.
- **The lake:** pink and white lotus blooms and buds, large green lotus leaves (flat and upright), soft reflections and sun glitter on the water.
- **Surroundings:** a traditional wooden *vallam* (boat) in the lake, **realistic coconut palms** framing the scene and lining the far bank, and lush distant greenery under an open, softly lit sky.
- **The couple:** the bride and groom sit together in the boat.
- **No temple** or other buildings. The reference video was used only for its rendering quality and light.

**How it's built:** a full-screen layered scene.
- **Desktop:** names and date set in the open sky on the left, with the boat and couple at the right.
- **Mobile:** names at the top, with the boat and couple centred in the lower half.
- **Entrance, once the invitation opens:**
  1. The lake environment fades in.
  2. The lotus field settles.
  3. The boat glides into view.
  4. The names and date reveal, softening in from a gentle blur.
- **Ongoing motion:** the boat bobs gently, ripples spread, light shimmers on the water, foreground lotuses sway and petals drift down.
- **Stand-in:** an illustrated version of this exact scene, with a **"Placeholder · 3D couple artwork"** label where the couple will sit.

You can supply the artwork **in one of two ways**. The site detects which files exist and uses the best option.

| Option | Files | Entrance |
|---|---|---|
| **A · Single artwork (simplest)** | 2.1 + 2.2 | The complete scene fades in as one image. |
| **B · Layered artwork (best)** | 2.5–2.8 | The lake appears first, then the boat and couple glide in. This is the full cinematic sequence. |

### Art direction for every hero file
- **Environment:** realistic, not a flat illustration.
  - Detailed lotus flowers and leaves, real water with reflections and ripples.
  - **Real coconut palms**, with ringed trunks, drooping fronds and coconut clusters, plus lush tropical vegetation.
  - Atmospheric haze in the distance and soft, warm sunlight (golden hour or early morning).
  - Rich but natural colour, graded to the site palette, with **soft dusty lotus pink** (not magenta).
- **Couple:** a realistic 3D render with **natural human proportions, realistic faces and natural expressions**. **No cartoon, toy, chibi or game-style characters.**
  - **Bride:** ivory or white **Kasavu saree with a gold border**, elegant gold temple jewellery, **jasmine in her hair**.
  - **Groom:** cream or ivory traditional shirt (*juba*) with a **Kerala mundu** (Kasavu border).
  - They sit together in the boat, relaxed, turned slightly towards each other.
- **Boat:** a slender traditional Kerala wooden *vallam* with upturned ends, optionally garlanded with lotus and jasmine.
- **Consistency:** the desktop and mobile versions must show **the same characters, faces, clothing, boat and environment**, ideally rendered from the same 3D scene with two cameras.
- **Not allowed:** temples, stock photos, or real-person wedding photographs.

### 2.1 Hero artwork — desktop — ESSENTIAL (option A) · Plug-in ready · **SEPARATE VERSIONS**
| | |
|---|---|
| Purpose | The complete hero scene on desktop **and tablet** |
| **Composition** | The boat sits **right of centre**, at about **x 58–82%, y 74–86%**, with the couple's heads at about **y 56–66%**.<br>The **left half from y 12% to y 70% must be calm sky and soft horizon**, because the names sit there in dark green.<br>The horizon sits at about **63–66%** of the height.<br>Coconut palms frame the right edge (and optionally the far left), with a palm-lined far bank.<br>Larger, softly blurred lotuses fill the bottom 15%. |
| Tablet | Landscape tablets use this desktop version (keep the couple **within x 40–88%**). **Portrait tablets and phones use the mobile version (2.2).** |
| Ratio | **16 : 9** |
| Resolution | **3200 × 1800 px** (minimum 2560 × 1440) |
| Format | WebP, under ~700 KB |
| File | `Assets/images/hero/hero-couple.webp` |

### 2.2 Hero artwork — mobile — ESSENTIAL (option A) · Plug-in ready · **SEPARATE VERSIONS**
| | |
|---|---|
| Why separate | Phones are about 1 : 2.2. Cropping the desktop art would lose the boat or leave no sky for the names. |
| **Composition** | The **top 50% is sky, palm crowns and the distant bank**, where the names and date sit, centred.<br>The boat is **centred horizontally**, at about **y 70–80%**, with the couple's heads at about **y 58–66%**.<br>One or two coconut palms rise along the left and right edges.<br>Lotus leaves and blooms fill the bottom 20%. |
| Safe zone | Keep the couple within **x 18–82%**. |
| Ratio / resolution | **1 : 2**, **1290 × 2580 px** (minimum 1080 × 2160) |
| Format | WebP, under ~600 KB |
| File | `Assets/images/hero/hero-couple-mobile.webp` |

### 2.3 Foreground lotus layer — RECOMMENDED · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | A depth layer across the bottom of the hero that moves at its own speed when scrolling (parallax) and fades in as part of the entrance |
| Visual | **Softly out-of-focus** lotus leaves and two or three pink and white blooms with stems, matching the hero's render and light. **Transparent above the plants.** Keep the larger elements at the left and right edges and the centre low. |
| Ratio / resolution | **4.5 : 1**, **3200 × 720 px** |
| Format | **PNG with transparency** |
| File | `Assets/images/hero/hero-foreground-lotus.png` |
| Desktop / mobile | One image. It covers the bottom 34% (desktop) or 20% (mobile), anchored to the bottom. |

### 2.4 Additional scenes for a slow crossfade — OPTIONAL · **Needs wiring**
If you have two or three **equally strong** versions of the scene (for example, golden hour and early morning), I can add a slow 10–12 second crossfade. Each needs a desktop and mobile pair.
- Files: `hero-couple-2.webp` / `hero-couple-2-mobile.webp`, and so on, in `Assets/images/hero/`.

### 2.5 – 2.8 Layered hero artwork — OPTIONAL (option B) · Plug-in ready
Render the same scene as **two aligned layers per device**, at the **same size and camera**:

| # | Layer | Contents | Ratio / resolution | Format | File |
|---|---|---|---|---|---|
| 2.5 | Scene, desktop | Lake, lotuses, palms, sky, **without the boat or couple** (fill naturally behind them) | 16 : 9 · 3200 × 1800 | WebP | `Assets/images/hero/hero-scene.webp` |
| 2.6 | Boat + couple, desktop | **Only** the boat, couple, their reflection and ripples, in the **exact same position** as in 2.1; everything else transparent | 16 : 9 · 3200 × 1800 | **PNG with transparency** | `Assets/images/hero/hero-couple-boat.png` |
| 2.7 | Scene, mobile | As 2.5, framed as in 2.2 | 1 : 2 · 1290 × 2580 | WebP | `Assets/images/hero/hero-scene-mobile.webp` |
| 2.8 | Boat + couple, mobile | As 2.6, positioned as in 2.2 | 1 : 2 · 1290 × 2580 | **PNG with transparency** | `Assets/images/hero/hero-couple-boat-mobile.png` |

If both layers exist for a device, the site uses option B for it; otherwise it falls back to option A.

---

## 03 — Formal Wedding Invitation

**How it's built:** an **arch-topped invitation card**, like a temple arch, on a biscuit linen background.
- **The card:** handmade ivory paper inside a **triple Kasavu frame** that follows the arch, with a broad zari band at the foot.
- **Around it:** a sage envelope with a gold lotus seal behind the card, a jasmine sprig, a banana leaf, and pink and white lotuses resting on the lower corners.

The content is split into clear tiers instead of one block of text:
1. **Ganesha blessing:** a framed medallion, then "॥ Om Shri Ganeshaya Namah ॥" and "Shubha Vivaham".
2. **Family invitation message:** both sets of parents side by side, between two short italic lines.
3. **Bride and groom names:** very large, separated by a pink and white lotus cluster.
4. **Wedding date:** an engraved-style date band (day · **DD / Month** · year), with the Malayalam date below.
5. **Ceremony details:** Muhurtham and Nakshatram on soft sage tiles with lamp and lotus icons.
6. **Venue:** name, short address, a "Venue & directions" link, then Add to Calendar.

On mobile the arch is gentler, and the family names and detail tiles stack.

### 3.1 Handmade paper texture — RECOMMENDED · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | Real cotton or handmade-paper grain on the invitation card |
| Visual | Warm ivory or **light biscuit** handmade paper, evenly lit, with no folds, **tiling seamlessly** |
| Ratio / resolution | **1 : 1**, **1024 × 1024 px** (tiled) |
| Format | WebP or JPG |
| File | `Assets/images/invitation/paper-texture.webp` |
| Desktop / mobile | One image, tiled. *(It can be the same image as 1.3.)* |

### 3.2 Gold ornamental corner / arch ornament — OPTIONAL DECOR · **Needs wiring** · ONE IMAGE
| | |
|---|---|
| Purpose | A fine gold filigree ornament for the top of the arch, like foil-printed stationery |
| Visual | Symmetrical muted-gold line art: a lotus at the centre with tendrils and small jasmine buds spreading left and right. **Transparent background.** |
| Ratio / resolution | **4 : 1**, **1600 × 400 px** |
| Format | **PNG with transparency** or SVG |
| File | `Assets/images/invitation/arch-ornament.png` |
| Desktop / mobile | One image, scaled to the card width. |

**Shared decor used here:** 1.1 Ganesha, D2/D3 lotus, D4 banana leaf, D6 jasmine, D8 Kasavu.

---

## 04 — Meet the Couple

**How it's built:** an editorial layout on sage.
- **Desktop:** the groom's arched portrait (left) beside large display text, a gold "&" divider, then the bride's text beside her portrait (right).
- **Frames:** each portrait has a coloured offset backdrop (biscuit for the groom, lotus pink for the bride), a gold outline, jasmine and a lotus.
- **Mobile:** each portrait stacks above its text. **The arch keeps a 4 : 5 ratio everywhere.**

### 4.1 Groom portrait — ESSENTIAL · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | The groom inside the arch |
| Visual | **Either** a refined photograph **or** a 3D-rendered portrait of the **same groom character as the hero** (recommended, for visual consistency). Waist-up or three-quarter, turned slightly **towards the right**. Cream juba with a Kasavu mundu. Soft background of heritage wall, greenery or pillar, graded to the palette. |
| Safe zone | The arch rounds off the **top corners**: leave headroom and keep the face in the **upper-middle third**. |
| Ratio / resolution | **4 : 5**, **1200 × 1500 px** |
| Format | WebP |
| File | `Assets/images/couple/groom-portrait.webp` |
| Desktop and mobile | One image; same frame shape on every screen. |

### 4.2 Bride portrait — ESSENTIAL · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Visual | The **same medium, framing and light as 4.1**, so the two read as a pair. Turned slightly **towards the left**. Kasavu saree, temple jewellery, jasmine. |
| Ratio / resolution / format | **4 : 5**, **1200 × 1500 px**, WebP |
| File | `Assets/images/couple/bride-portrait.webp` |
| Desktop and mobile | One image. |

**Shared decor used here:** D2/D3 lotus, D5 coconut frond, D6 jasmine.

---

## 05 — Wedding Countdown · Chenda signature

**How it's built:** a deep forest-green interlude between Kasavu edges.
- **Countdown:** large ivory numerals divided by gold hairlines with lotus markers, over a slowly turning gold Pookalam.
- **Signature accents:** two **Chenda** drums in gold line-art (lower corners) and dark coconut fronds (upper corners).
- **Backdrop:** an optional image blended softly at **20% opacity**.

### 5.1 Countdown backdrop — Chenda Melam — RECOMMENDED · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | Adds rich texture to the signature Chenda moment |
| Visual | A **close-up texture of Chenda drums**: rows of drum skins, rope lacing and sticks mid-strike, in warm low light. It must work **as a texture**, with no faces and no single central subject. |
| Ratio / resolution | **16 : 9**, **2560 × 1440 px** |
| Format | WebP (under ~350 KB, since it's mostly soft) |
| File | `Assets/images/countdown/countdown-backdrop.webp` |
| Desktop and mobile | One image. On mobile only the central strip shows; a texture-like composition handles that. |

**Shared decor used here:** D9 Chenda (replaces the line-art drums), D5 coconut frond, D11 Pookalam.

---

## 06 — Wedding Celebrations

There are **exactly four celebrations**: Mehendi, Haldi & Sangeet (one combined event), Wedding / Muhurtham and Reception. All text (name, date, time, venue, description) is an editable placeholder in `src/data/wedding.js`.

**How it's built:** each card has its own visual identity.

| Event | Desktop layout | Card identity | Image area: desktop → tablet → mobile |
|---|---|---|---|
| **Mehendi** | Top row, left (5/12 width) | Forest green, henna copper, jasmine | about **1.9 : 1 → 1.7 : 1 → 1.6 : 1** |
| **Haldi & Sangeet** | Top row, right (7/12 width) | Warm turmeric yellow, marigolds, string lights, drums | about **2.7 : 1 → 1.7 : 1 → 1.6 : 1** |
| **Wedding / Muhurtham** | Bottom row, large feature (7/12); the image fills the card, with text over the **lower 50%** | Kerala mandapam, Kasavu band, lotus, nilavilakku | about **1.15 : 1 → 1.6 : 1 → 0.55 : 1** |
| **Reception** | Bottom row, right (5/12); ivory card with a double gold border | Ivory, gold, floral arch, evening lights, Kathakali medallion | about **1.6 : 1 → 1 : 1 → 1.6 : 1** |

Today each card shows an illustrated stand-in with a placeholder label. Use **one consistent style across all four**: realistic 3D renders (to match the hero), illustrations or styled photographs, graded to the site palette.

### 6.1 Mehendi — RECOMMENDED · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | Visual identity for the Mehendi card |
| Visual | A close-up of **hands with intricate henna** resting on green banana leaves or silk, with jasmine and marigold petals, brass bowls of henna cones, and soft green and copper tones. Elegant and celebratory. **No faces needed.** |
| Safe zone | Desktop and mobile crop to wide strips, so keep the subject within the **central 60% of the width × central 50% of the height**. |
| Ratio / resolution | **3 : 2**, **1800 × 1200 px** |
| Format | WebP |
| File | `Assets/images/celebrations/event-mehendi.webp` |
| Desktop / mobile | One image. |

### 6.2 Haldi & Sangeet (combined) — RECOMMENDED · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | **One** image representing both the Haldi and the Sangeet |
| Visual | A warm, festive scene that bridges both: **brass urlis of turmeric paste and marigold garlands** in the foreground, **festive string lights, drums (Chenda, mridangam or dholak) and a softly blurred music and dance setting** behind. Golden-yellow light, joyful but refined. |
| Safe zone | The desktop crop is very wide (about 2.7 : 1), so keep the key elements in the **central horizontal band (y 25–75%)**. |
| Ratio / resolution | **2 : 1**, **2400 × 1200 px** |
| Format | WebP |
| File | `Assets/images/celebrations/event-haldi-sangeet.webp` |
| Desktop / mobile | One image. |

### 6.3 Wedding / Muhurtham — RECOMMENDED · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | Feature image for the main ceremony |
| Visual | An authentic **Kerala Hindu wedding mandapam**: an ivory and gold **Kasavu** canopy with jasmine strands, brass or carved pillars, a lit **nilavilakku** pair, and **pink and white lotuses** on banana leaves with the thali. Or the hero's 3D couple seated at the mandapam. Restrained ivory, gold and green, **no red or maroon**. |
| Safe zone | Text covers the **lower 50%**. Keep the key subject in **x 20–80%, y 8–50%**. |
| Ratio / resolution | **1 : 1**, **2000 × 2000 px** |
| Format | WebP |
| File | `Assets/images/celebrations/event-muhurtham.webp` |
| Desktop / mobile | One image. The mobile card is tall (about 0.55 : 1), so it shows the vertical centre band; the safe zone covers it. |

### 6.4 Reception — RECOMMENDED · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | Visual identity for the evening reception |
| Visual | An **elegant evening setting** in ivory and gold: a floral arch of white and blush flowers, warm bokeh lights, gold candle stands, perhaps a refined **Kathakali** figurine as a signature accent on a side table. Soft, romantic and premium. |
| Safe zone | Keep the subject within the **central 60% of the width × central 60% of the height**. |
| Ratio / resolution | **3 : 2**, **1800 × 1200 px** |
| Format | WebP |
| File | `Assets/images/celebrations/event-reception.webp` |
| Desktop / mobile | One image. |

---

## 07 — Wedding Ceremony Details

**How it's built:** a kuruthola festoon across the top of the section.
- **Desktop:** a **mandapam frame** (forest-green canopy with a Kasavu band, brass pillars) holds the Muhurtham time and details on the left. On the right is an image with an offset gold frame, a banana leaf and a pink lotus.
- **Rituals:** an alternating timeline with lotus markers.
- **Mobile:** the image moves below the frame.

### 7.1 Kerala wedding mandapam — ESSENTIAL · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Visual | A **Kerala-style mandapam**, rendered in 3D or photographed: carved wooden or brass pillars, an ivory and gold Kasavu canopy, jasmine and *thengin pookula* (coconut flower) decoration, **lit nilavilakku**, banana leaves with *para* (paddy measure) and *ashtamangalyam*. Restrained and elegant, graded to the palette. **Avoid red or maroon North-Indian or Tamil mandaps.** |
| Desktop / mobile crop | **4 : 5 on desktop → 4 : 3 on mobile** |
| Safe zone | Keep the key subject within the **central 60% of the height**. |
| Ratio / resolution | **4 : 5**, **1600 × 2000 px** |
| Format | WebP |
| File | `Assets/images/ceremony/ceremony-mandapam.webp` |
| Desktop and mobile | One image. |

**Shared decor used here:** D1 nilavilakku, D2/D3 lotus, D4 banana leaf, D13 kuruthola.

---

## 08 — Venue & Directions

**How it's built:** a **full-width venue band**, with the venue card and a postcard-style map overlapping its lower edge.
- **Band size:** up to 640 px tall on desktop and about 300–460 px on mobile, with gentle parallax.
- **Stand-in:** until the photo arrives, an illustrated **Nalukettu facade** with palms and banana plants is shown.
- **Overlap:** the cards cover roughly the **bottom 25%** of the band on desktop and the bottom 15% on mobile.

### 8.1 Venue photograph — ESSENTIAL · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Purpose | Helps guests recognise the venue on arrival |
| Visual | The venue's **entrance or facade** in soft daylight, with its Kerala architecture (sloping tiled roof, verandah, gopuram or courtyard) and greenery around it. Photograph from straight on with generous space on both sides. |
| Crop range | It's very wide on large desktops (up to about 3 : 1) and nearly square on phones (about 1 : 1). |
| Safe zone | Keep the building's key features within the **central 55% of the width** and the **upper-middle band (y 15–65%)**. |
| Ratio / resolution | **16 : 9**, **2560 × 1440 px** |
| Format | WebP |
| File | `Assets/images/venue/venue-exterior.webp` |
| Desktop and mobile | **One image.** A facade photographed with generous margins survives both crops. A separate mobile version is needed only if your photo is tightly framed; tell me and I'll add a slot. |

---

## 09 — Wedding Gallery

**How it's built:** an editorial grid of nine tiles in four shapes. Tapping a tile opens a lightbox showing the **whole, uncropped image**. Captions appear on hover on desktop and are always visible on phones.

| Tile shape | Used by | Desktop crop | Mobile crop |
|---|---|---|---|
| Tall | 01 | about **0.6 : 1** | about **0.5 : 1** |
| Wide | 02, 08, 09 | about **2.6 : 1** | about **2.1 : 1** |
| Standard | 03, 04, 06, 07 | about **1.3 : 1** | about **1 : 1** |
| Large (2 × 2) | 05 | about **1.3 : 1** | about **1 : 1** |

### 9.1 – 9.9 Gallery images — ESSENTIAL · Plug-in ready · ONE IMAGE each
| # | Shape | Supply as | Suggested content | File |
|---|---|---|---|---|
| 01 | Tall | Portrait 2 : 3 | Bride detail: jasmine, Kasavu, jewellery | `Assets/images/gallery/gallery-01.webp` |
| 02 | Wide | Landscape 3 : 2, subject in the central horizontal band | Couple in a backwater or palm landscape | `Assets/images/gallery/gallery-02.webp` |
| 03 | Standard | 4 : 3 or 1 : 1 | Couple candid | `Assets/images/gallery/gallery-03.webp` |
| 04 | Standard | 4 : 3 or 1 : 1 | Families together | `Assets/images/gallery/gallery-04.webp` |
| 05 | Large | **4 : 3 or 1 : 1**, the hero photo of the set | The couple's best portrait | `Assets/images/gallery/gallery-05.webp` |
| 06 | Standard | 4 : 3 or 1 : 1 | Hands, rings, thali or lotus detail | `Assets/images/gallery/gallery-06.webp` |
| 07 | Standard | 4 : 3 or 1 : 1 | Groom detail: mundu, juba | `Assets/images/gallery/gallery-07.webp` |
| 08 | Wide | Landscape 3 : 2, subject in the central horizontal band | Couple walking: temple pathway or Nalukettu courtyard | `Assets/images/gallery/gallery-08.webp` |
| 09 | Wide | Landscape 3 : 2, subject in the central horizontal band | Lotus pond, sunset or closing frame | `Assets/images/gallery/gallery-09.webp` |

| | |
|---|---|
| Resolution | **2000 px on the long edge** |
| Format | WebP, around 250–400 KB each |
| Desktop and mobile | **One image each.** The lightbox shows the original, and tiles crop around the centre. |
| Note | These can be real pre-wedding photos or additional 3D scenes; it's your choice. Grade them to the palette either way. Captions are edited in code, and more photos can be added in Phase 3. |

---

## 10 — RSVP & Thank You

**How it's built:**
- **RSVP:** a sage panel (reply-by date, contacts, a small lotus pond) beside an ivory form card with a Kasavu top.
- **Thank you:** the background shades from ivory to sage. Coconut fronds frame the top corners, with a nilavilakku on each side and a lotus cluster above the blessing.
- **Bottom:** a pink and white **lotus pond** runs along the base, then a slim forest-green footer.
- **Backdrop:** an optional image sits at **30% opacity**.

### 10.1 Thank-you backdrop — OPTIONAL DECOR · Plug-in ready · ONE IMAGE
| | |
|---|---|
| Visual | Soft, airy and light: **a misty lotus pond at dawn**, or ivory lamplight and jasmine, heavily out of focus. It must stay **light** (the text is dark green) and work as a texture. |
| Ratio / resolution | **16 : 9**, **2560 × 1440 px** |
| Format | WebP (under ~350 KB) |
| File | `Assets/images/rsvp/thank-you-backdrop.webp` |
| Desktop and mobile | One image; centre-cropped on phones. |

**Shared decor used here:** D1 nilavilakku, D2/D3 lotus, D5 coconut frond, D6 jasmine, D8 Kasavu.

---

## Shared cultural decor (D-series)

All of these exist today as **palette-tinted SVG illustrations**, so the site is complete without them. Supplying **realistic 3D-rendered cut-outs** in the same style as the hero lifts the whole site.

- **Every item:** a transparent background, one image for all screen sizes, and **needs wiring** in Phase 3.
- **One consistent style across the set.** Don't mix flat and 3D.

| ID | Asset | Visual notes | Used in | Ratio | Resolution | File |
|---|---|---|---|---|---|---|
| D1 | **Nilavilakku** | Brass standing lamp, lit wick, front view, soft glow | 01, 07, 10 | 2 : 5 | 600 × 1500 | `Assets/images/decor/nilavilakku.png` |
| D2 | **White lotus** | Single open bloom, side view, soft petals | 01, 03, 04, dividers | 3 : 2 | 900 × 600 | `Assets/images/decor/lotus-white.png` |
| D3 | **Pink lotus** | Single open bloom, **soft dusty pink**, side view | 01, 03, 04, 06, 07, 10 | 3 : 2 | 900 × 600 | `Assets/images/decor/lotus-pink.png` |
| D4 | **Banana leaf** | Single, gently curved and slightly torn, natural green | 01, 03, 07 | 2 : 1 | 1600 × 800 | `Assets/images/decor/banana-leaf.png` |
| D5 | **Coconut frond** | One arching frond with drooping leaflets, for corner framing | 01, 04, 05, 10 | 4 : 3 | 1600 × 1200 | `Assets/images/decor/coconut-frond.png` |
| D6 | **Jasmine strand / sprig** | Fresh *mulla* string, vertical | 01, 03, 04, 10 | 1 : 8 | 200 × 1600 | `Assets/images/decor/jasmine-strand.png` |
| D7 | **Kathakali** | Figurine or bust with kireedam: an alternative to 6.4 if you prefer a cut-out | 06 | 1 : 1 | 1000 × 1000 | `Assets/images/decor/kathakali.png` |
| D8 | **Kasavu border strip** | Real zari band scan, **seamless horizontally** | All Kasavu edges | 32 : 1 | 2048 × 64 | `Assets/images/decor/kasavu-border.png` |
| D9 | **Chenda** | Single drum with crossed sticks, brass rims | 05 (both corners), 06 | 4 : 5 | 1000 × 1250 | `Assets/images/decor/chenda.png` |
| D10 | **Nalukettu illustration** | Facade with tiled roof and mukhappu: a nicer stand-in than the drawn one until the venue photo exists | 08 | 21 : 9 | 2560 × 1100 | `Assets/images/decor/nalukettu.png` |
| D11 | **Pookalam** | Top-down floral pattern, monochrome line art | 05 | 1 : 1 | 2000 × 2000 | `Assets/images/decor/pookalam.png` |
| D12 | **Brass urli** | Wide bowl with floating lotus and jasmine, three-quarter view | 01 | 2 : 1 | 1200 × 600 | `Assets/images/decor/urli.png` |
| D13 | **Kuruthola festoon** | Tender-coconut-leaf pendants on a string, **seamless horizontally** | 01, 07 | 12 : 1 | 2400 × 200 | `Assets/images/decor/kuruthola.png` |
| D14 | **Mukhappu gable** | Carved wooden triangular gable, front view | 01 | 8 : 3 | 1600 × 600 | `Assets/images/decor/mukhappu.png` |

> Line-art items (D8, D11, D13) can also be supplied as **`.svg`**, which stays sharp at any size.

---

## Audio and sharing

### A1 Background music — RECOMMENDED · Plug-in ready
| | |
|---|---|
| Behaviour | Off by default. It plays only when the visitor presses the floating music button, and loops quietly. |
| Content | Soft instrumental Kerala music: nadaswaram, veena or flute. **Licensed or royalty-free.** Not a full Chenda Melam recording, which is too intense to loop. |
| Format | 2–4 minutes, MP3, 128–192 kbps, under ~4 MB |
| File | `Assets/audio/background-music.mp3` |

### A2 Link-preview image — RECOMMENDED · **Needs wiring**
| | |
|---|---|
| Purpose | The card shown when the link is shared on WhatsApp or social apps. This is the first thing most guests see. |
| Visual | A crop of the hero artwork with the couple's names, content centred (WhatsApp may crop it square) |
| Ratio / resolution | **1.91 : 1**, **1200 × 630 px** |
| Format | JPG, under 300 KB |
| File | `Assets/social/share-preview.jpg` |

---

## Desktop and mobile summary

| Asset | Decision | Reason |
|---|---|---|
| **Hero artwork (2.1 / 2.2, or the layered 2.5–2.8)** | **SEPARATE VERSIONS**: 16:9 desktop (3200×1800) and 1:2 mobile (1290×2580), same characters and scene | Wide → very tall full-screen crop. The names need clear sky on the left (desktop) or at the top (mobile), and the couple must stay whole. **This is the only asset that needs two versions.** |
| 2.3 Hero foreground lotus | One image | A transparent strip anchored to the bottom; side-cropped on phones |
| Wax seal, envelope paper, door leaves, opening backdrop | One image each | A fixed-size seal, a tiled texture, and decorative scenery |
| Couple portraits | One image each | The arch keeps a fixed 4:5 ratio |
| Countdown / thank-you backdrops | One image each | Shown faintly as a texture, so any crop works |
| Celebration images | One image each | A square or 3:2 original with the subject in the stated safe zone survives every crop |
| Mandapam | One image | 4:5 → 4:3 crop handled by the safe zone |
| Venue | One image | A facade with generous margins survives the wide → square crop |
| Gallery | One image each | The lightbox shows the original |
| All D-series decor, Ganesha, paper texture | One image each | Transparent cut-outs or tiles that scale with the layout |

---

## Collection checklist

Tick items as you add them to `Assets/`.

| Group | Count | What's in it |
|---|---|---|
| **Essential** | **16** | Ganesha, hero desktop and mobile (option A), both portraits, mandapam, venue, 9 gallery photos |
| **Recommended** | **10** | Wax seal, hero foreground, paper texture, Chenda backdrop, 4 celebration images, music, share image |
| **Optional** | **24** | Envelope paper, doors, opening backdrop, arch ornament, layered hero (2.5–2.8), extra hero scenes, thank-you backdrop, D1–D14 |

### Essential
- [ ] 1.1 `Assets/images/opening/ganesha-blessing.png`
- [ ] 2.1 `Assets/images/hero/hero-couple.webp` *(lotus-lake artwork, desktop)*
- [ ] 2.2 `Assets/images/hero/hero-couple-mobile.webp` *(lotus-lake artwork, mobile)*
- [ ] 4.1 `Assets/images/couple/groom-portrait.webp`
- [ ] 4.2 `Assets/images/couple/bride-portrait.webp`
- [ ] 7.1 `Assets/images/ceremony/ceremony-mandapam.webp`
- [ ] 8.1 `Assets/images/venue/venue-exterior.webp`
- [ ] 9.1 `Assets/images/gallery/gallery-01.webp` *(tall)*
- [ ] 9.2 `Assets/images/gallery/gallery-02.webp` *(wide)*
- [ ] 9.3 `Assets/images/gallery/gallery-03.webp`
- [ ] 9.4 `Assets/images/gallery/gallery-04.webp`
- [ ] 9.5 `Assets/images/gallery/gallery-05.webp` *(large)*
- [ ] 9.6 `Assets/images/gallery/gallery-06.webp`
- [ ] 9.7 `Assets/images/gallery/gallery-07.webp`
- [ ] 9.8 `Assets/images/gallery/gallery-08.webp` *(wide)*
- [ ] 9.9 `Assets/images/gallery/gallery-09.webp` *(wide)*

### Recommended
- [ ] 1.2 `Assets/images/opening/wax-seal.png`
- [ ] 2.3 `Assets/images/hero/hero-foreground-lotus.png`
- [ ] 3.1 `Assets/images/invitation/paper-texture.webp`
- [ ] 5.1 `Assets/images/countdown/countdown-backdrop.webp` *(Chenda texture)*
- [ ] 6.1 `Assets/images/celebrations/event-mehendi.webp`
- [ ] 6.2 `Assets/images/celebrations/event-haldi-sangeet.webp`
- [ ] 6.3 `Assets/images/celebrations/event-muhurtham.webp`
- [ ] 6.4 `Assets/images/celebrations/event-reception.webp`
- [ ] A1 `Assets/audio/background-music.mp3`
- [ ] A2 `Assets/social/share-preview.jpg` *(needs wiring)*

### Optional
- [ ] 1.3 `Assets/images/opening/envelope-paper.webp`
- [ ] 1.4 `Assets/images/opening/kerala-door-left.webp`
- [ ] 1.4 `Assets/images/opening/kerala-door-right.webp`
- [ ] 1.5 `Assets/images/opening/opening-backdrop.webp`
- [ ] 2.4 `Assets/images/hero/hero-couple-2.webp` + `hero-couple-2-mobile.webp` *(needs wiring)*
- [ ] 2.5 `Assets/images/hero/hero-scene.webp` *(layered option B)*
- [ ] 2.6 `Assets/images/hero/hero-couple-boat.png` *(layered option B)*
- [ ] 2.7 `Assets/images/hero/hero-scene-mobile.webp` *(layered option B)*
- [ ] 2.8 `Assets/images/hero/hero-couple-boat-mobile.png` *(layered option B)*
- [ ] 3.2 `Assets/images/invitation/arch-ornament.png` *(needs wiring)*
- [ ] 10.1 `Assets/images/rsvp/thank-you-backdrop.webp`
- [ ] D1 `Assets/images/decor/nilavilakku.png`
- [ ] D2 `Assets/images/decor/lotus-white.png`
- [ ] D3 `Assets/images/decor/lotus-pink.png`
- [ ] D4 `Assets/images/decor/banana-leaf.png`
- [ ] D5 `Assets/images/decor/coconut-frond.png`
- [ ] D6 `Assets/images/decor/jasmine-strand.png`
- [ ] D7 `Assets/images/decor/kathakali.png`
- [ ] D8 `Assets/images/decor/kasavu-border.png`
- [ ] D9 `Assets/images/decor/chenda.png`
- [ ] D10 `Assets/images/decor/nalukettu.png`
- [ ] D11 `Assets/images/decor/pookalam.png`
- [ ] D12 `Assets/images/decor/urli.png`
- [ ] D13 `Assets/images/decor/kuruthola.png`
- [ ] D14 `Assets/images/decor/mukhappu.png`

---

## When you've added files (Phase 3)

Tell me which files you've added. I'll then:
1. Check each file's name, ratio, resolution and size against this document.
2. Confirm the plug-in-ready assets look right on desktop, tablet and mobile, and fine-tune focal points if a subject is cropped.
3. Wire the "Needs wiring" assets into their existing places **without changing the approved layout**.
4. Update this checklist.
