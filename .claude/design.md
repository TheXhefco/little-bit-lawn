# Master Design Brief for Stitch AI
## A Little Bit Of Everything Lawncare LLC — Premium Animated Website

**Role you are playing:** Senior UI/UX Designer, Art Director, and Motion Designer (15+ years, agency-grade).
**Deliverable:** A complete, premium, fully responsive, richly 2D-animated marketing website with a full design system.
**Client:** A Little Bit Of Everything Lawncare LLC — Lake Wales, Florida.
**North-star goal:** A high-converting, visually distinctive, custom-feeling site that drives phone calls and quote requests. It must look bespoke and hand-crafted — never like a template or a generic "AI landscaping site."

---

## 0. How To Use This Brief

This document is exhaustive on purpose. Work through it in order:
1. Read **Section 1** (master prompt) for the vision.
2. Lock the **design system** (Sections 3–6) before any page.
3. Build the **component library** (Section 8) so pages assemble from reusable parts.
4. Lay out pages using the **section-by-section wireframes** (Sections 7, 9–14).
5. Validate against the **UX rules and QA checklist** (Sections 15–17).

When a choice isn't specified, default to: more whitespace, more asymmetry, more craft, less cliché.

---

## 1. The Master Prompt (paste into Stitch AI first)

> Design a complete, premium, modern, richly animated marketing website for **A Little Bit Of Everything Lawncare LLC**, a local owner-operated landscaping and full-service property company in Lake Wales, Florida. Their brand promise is **"No job is too big or small."** The site must feel like a high-end boutique service brand — the precision and polish of an Apple product page crossed with the warmth and trust of a beloved local craftsman. Use an **asymmetric, editorial, layered layout** with **organic shapes**, **topographic contour-line motifs**, a **confident forest-green color system**, and **rich, tasteful 2D scroll-and-hover motion** throughout. Every section needs intentional micro-interactions. The feeling: trustworthy, premium, energetic, distinctly Florida-outdoors, neighborly. Absolutely avoid: centered-everything layouts, bright clipart grass-green, three-identical-cards-in-a-row, and stocky generic landscaping clichés. The primary conversion goals are **"Call Now"** and **"Get a Free Quote,"** which must be reachable from anywhere on the site.

---

## 2. Brand Foundation (real data — use everywhere, invent nothing else)

| Field | Value |
|---|---|
| Legal name | A Little Bit Of Everything Lawncare LLC |
| Display name | A Little Bit Of Everything Lawncare |
| Tagline | "No job is too big or small" |
| Owner / operator | Bradley V. Church |
| Address | 132 W Stuart Ave #4, Lake Wales, FL 33853 |
| Phone | (863) 513-4939 |
| Hours | Open 24 hours · 7 days a week |
| Founded | June 17, 2021 |
| Years in business | ~4 |
| Entity | Limited Liability Company (LLC) |
| Google rating | 5.0 ★ (3 reviews) |
| BBB rating | A+ (not accredited) |
| Facebook | facebook.com/profile.php?id=100075642507825 |
| Service area | Lake Wales & greater Polk County, FL |

**Full service list (10):** Landscaping · Lawn care & maintenance · Pressure washing · Sod installation · Grade work · Specialty concrete · Tree removal · Whole-yard cleanup · Hauling / junk removal · Car detailing *(newest offering)*.

**Real testimonials (use verbatim):**
- **Leyah Childress** (7 reviews, 17 photos): "Signed them up for my lawn care and they came when they said they would and did what they said they would at a great price. Highly recommended."
  - *Owner reply:* "Thank you very much! We appreciate you giving us a shot. Look forward to a long line of business with you guys."
- **Imelda Cata** (Local Guide, 21 reviews): "Very professional and always responded on time." *(Positive: Responsiveness)*
  - *Owner reply:* "We thank you very much for letting us take care of your property for the time you did. We hope the very best to you and yours!"

> Note: only 3 real Google reviews exist. Do not fabricate additional reviews — instead amplify the real ones and lean on the 5.0★ and A+ BBB badges for proof.

---

## 3. Brand Personality & Positioning

- **Archetype:** The dependable Everyman craftsman with a Creator's range. Personable, capable, honest.
- **Voice:** Confident, warm, plain-spoken, locally proud. Short punchy headlines, no corporate jargon.
- **Emotional targets:** Trust ("they show up when they say"), relief ("one call handles everything"), value ("fair price"), pride ("my place looks great").
- **Differentiator:** The breadth — most competitors do lawns OR concrete OR detailing. This brand does *a little bit of everything*, owner-operated, 24/7 reachable.
- **Audience:** Lake Wales / Polk County homeowners (35–70), small commercial property owners, busy professionals, retirees. Many on mobile, value-conscious, trust-driven.

---

## 4. Visual Identity & Design System

### 4.1 Color tokens
A sophisticated, premium green system. Greens stay deep and natural; brightness comes only from controlled accents on lots of negative space.

| Token | Hex | Usage |
|---|---|---|
| `--forest` (Primary) | `#1B3A2B` | Headers, nav (scrolled), footer, primary text |
| `--fairway` (Secondary) | `#2E7D4F` | Buttons, links, key accents |
| `--lime` (Accent) | `#A8E063` | Hover states, animated SVG strokes, highlights |
| `--clay` (Warm accent) | `#C56B3E` | Sparing warmth — detailing/concrete cues, badges |
| `--sand` (Surface) | `#F4EFE6` | Alternating section backgrounds |
| `--cream` (Base) | `#FBFAF7` | Page background |
| `--charcoal` (Ink) | `#1A1A18` | Body copy on light surfaces |
| `--mist` (Muted) | `#6E7B70` | Secondary/caption text |
| `--line` (Hairline) | `#DDE3D8` | Borders, dividers |

Gradients: subtle, organic, low-contrast (e.g., `--forest → #14271E` radial behind hero). Never neon, never harsh.

### 4.2 Typography (exact fonts + scale)
- **Display / Headlines — Clash Display** (alt: Cabinet Grotesk). Weights 600–700. Tight tracking (-1% to -2%). For hero, section titles, big numbers.
- **Body / UI — General Sans** (alt: Inter). Weights 400/500/600. Line-height 1.6 body, 1.3 UI.
- **Accent / Quotes / Tagline — Fraunces** (variable, optical sizing on). Italic for pull-quotes, the tagline, eyebrow flourishes. Adds craft + warmth.

**Type scale (desktop / mobile):**
| Role | Font | Desktop | Mobile | Weight |
|---|---|---|---|---|
| Hero H1 | Clash Display | 72px / 1.05 | 40px | 700 |
| H2 (section) | Clash Display | 48px / 1.1 | 30px | 600 |
| H3 | Clash Display | 30px | 22px | 600 |
| Eyebrow label | General Sans (uppercase, +8% tracking) | 13px | 12px | 600 |
| Body L | General Sans | 19px / 1.6 | 17px | 400 |
| Body | General Sans | 16px / 1.6 | 15px | 400 |
| Pull-quote | Fraunces italic | 28px / 1.4 | 22px | 500 |
| Caption | General Sans | 13px | 12px | 500 |
| Big stat | Clash Display | 64px | 44px | 700 |

### 4.3 Spacing, radius, elevation
- **Spacing scale (8px base):** 4, 8, 16, 24, 32, 48, 64, 96, 128.
- **Section vertical padding:** 128px desktop / 72px mobile.
- **Container max-width:** 1280px content; allow full-bleed media to break out.
- **Radius:** soft organic — 16px (cards), 24px (large surfaces), 999px (pills/buttons). Selectively use blob/leaf clip-paths instead of plain corners on imagery.
- **Shadows:** soft, low-spread, green-tinted — `0 12px 40px rgba(27,58,43,0.10)`. No harsh black drop shadows.
- **Grid:** 12-column, 24px gutters desktop; 4-column mobile. Deliberately place content off the centerline to create asymmetry and overlap.

### 4.4 Iconography & illustration system
- Custom 2D **line-and-fill icons**, rounded-organic style, 2px stroke, consistent 64px artboard, one per service.
- Recurring motifs: **topographic contour lines** (grade work), **leaf/grass-blade silhouettes**, **organic blobs** as image masks and background shapes.
- A small **wordmark + monogram** logo: a single curved leaf forming an "e," with "A Little Bit Of Everything" set in Clash Display and "LAWNCARE · LAKE WALES, FL" as a Fraunces/General Sans lockup beneath.

### 4.5 Imagery direction
- Large, real before/after photography, soft natural light, full-bleed crops.
- Apply subtle **forest+sand duotone** to select photos for cohesion.
- Mask hero/feature imagery with organic blob or leaf clip-paths; let images overlap section edges.
- Texture: faint paper/linen grain on sand sections for tactility.

---

## 5. 2D Animation & Motion System (detailed specs)

Motion is central to the premium feel. Tasteful, performant, meaningful — never decorative noise.

### 5.1 Global motion tokens
- **Easing:** primary `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-expo) for reveals; `cubic-bezier(0.34,1.56,0.64,1)` (gentle overshoot) for playful elements.
- **Durations:** micro 150–200ms; standard reveal 500–700ms; hero sequences 900–1400ms.
- **Stagger:** 60–90ms between sibling elements.
- **Scroll trigger:** start animation when element is ~20% into viewport.
- **Always** honor `prefers-reduced-motion: reduce` → swap motion for instant/opacity-only.

### 5.2 Signature animations
1. **Hero entrance:** layered parallax — back layer (soft gradient + drifting blurred leaves), mid layer (masked landscape photo), front layer (swaying grass-blade SVG along the bottom). H1 letters stagger in upward with a "mow-wipe" reveal mask sweeping left→right. Tagline (Fraunces) fades up last.
2. **Scroll reveals:** sections fade + translateY(24px → 0) with ease-out-expo; contour-line SVGs draw in via `stroke-dashoffset` over 900ms.
3. **Service cards (hover):** card lifts 6px + shadow deepens; service icon plays its loop (grass grows, pressure-washer sprays a fan, leaf falls, mower rolls); lime accent stroke draws around the border (dash animation).
4. **Before/After slider:** draggable divider with spring physics; label chips cross-fade.
5. **Stat counters:** count up from 0 on scroll-in (e.g., 5.0★, "Est. 2021", 10+ services, 24/7).
6. **Marquee ribbon:** infinite horizontal scroll of service names in Fraunces italic, separated by leaf glyphs, slowing slightly on hover.
7. **Buttons:** liquid lime fill rises from bottom on hover; sticky "Call Now" pulses softly every ~4s.
8. **Page transitions:** organic blob mask wipe in `--forest` between routes (~600ms).
9. **Footer:** slow continuous leaf-fall particles, very subtle.
10. **Cursor (desktop):** optional soft circular follower that grows over interactive elements (skip on touch).

---

## 6. Layout Language & Uniqueness Rules

- **Asymmetric editorial grid:** alternate visual weight left/right section to section; never center everything.
- **Overlap & break-out:** let images, shapes, and stat chips cross section boundaries and the container edge.
- **Diagonal & organic dividers:** use blob/wave/contour dividers between sections instead of flat lines.
- **Rhythm:** vary card sizes (bento-style) so the eye moves; avoid uniform grids.
- **One focal point per section.** Generous whitespace. Consistent 8px spacing.
- **Forbidden clichés:** centered hero + 3 equal cards; bright kelly-green; clipart mowers; full-width stock-photo hero with centered text and one button; identical icon rows.

---

## 7. Site Architecture (pages + global elements)

**Pages:**
1. Home (flagship experience)
2. Services (full catalog + detail accordions)
3. About (Bradley's story, values, service area)
4. Gallery / Our Work (before/after + projects)
5. Reviews (testimonials + trust badges)
6. Contact / Get a Free Quote (form, map, hours)
7. Service-detail template (reusable, for each of the 10 services)
8. Utility: 404 page (on-brand, playful), Thank-You page (post-quote)

**Global elements:**
- Sticky header (transparent → solid forest on scroll).
- Sticky mobile action bar: "Call Now" + "Free Quote".
- Footer (rich, multi-column, animated).
- Skip-to-content link; consistent focus ring (`--lime`, 3px).

---

## 8. Component Library (design every variant + state)

For each component design: default, hover, focus, active, disabled, loading, and mobile.

- **Buttons:** Primary (fairway, liquid-lime fill on hover), Secondary (outline forest), Ghost/link, Icon button, sticky Call pill.
- **Navigation:** desktop nav, mobile slide-in drawer (blob-masked), dropdown for Services.
- **Service card:** 3 size variants (S/M/L bento) with animated icon + accent-stroke hover.
- **Testimonial card:** Fraunces pull-quote, star rating, reviewer meta, expandable "Owner's reply" toggle.
- **Before/After slider:** draggable, with labeled chips.
- **Stat / counter chip:** number + label + icon.
- **Quote form:** name, phone, email, service multi-select dropdown, property address, message, file-upload (optional photo), consent checkbox, submit. Inline validation states.
- **Trust badge cluster:** Google 5.0★, BBB A+, "Open 24/7", "Owner-operated since 2021".
- **Section heading kit:** eyebrow label + H2 + animated accent underline.
- **Accordion:** for service details / FAQ.
- **Marquee ribbon.**
- **Map block:** stylized illustrated Polk County map + animated pin at 132 W Stuart Ave.
- **Toast / success state**, **breadcrumb**, **pagination** (gallery).
- **Footer** (see Section 14).

---

## 9. HOME PAGE — full section-by-section wireframe

> Asymmetric throughout. Specs below note layout, content, motion, and CTA.

### 9.1 Sticky Header
- Left: logo lockup. Center-right: Home · Services · Gallery · Reviews · About · Contact. Far right: phone `(863) 513-4939` (click-to-call) + "Free Quote" lime pill.
- Transparent over hero; on scroll ≥80px becomes solid `--forest` with subtle shadow, logo switches to light variant.

### 9.2 Hero (≈90vh)
- **Left 55%:** eyebrow "LAKE WALES, FL · SINCE 2021"; H1 (Clash Display) "A little bit of everything. Done right." Sub-line in Fraunces italic: "No job is too big or small." Dual CTA: "Get a Free Quote" (primary) + "Call (863) 513-4939" (secondary outline). Trust strip: 5.0★ Google · A+ BBB · Open 24/7.
- **Right 45%:** blob-masked landscape/before-after photo breaking the top edge, layered parallax leaves, swaying grass SVG at base.
- **Motion:** full hero sequence from 5.1 #1.

### 9.3 Social-Proof Bar (sand background)
- Horizontal row of 4 animated counters: ★5.0 Google · A+ BBB · 10+ Services · 24/7 Availability. Google + BBB badge glyphs.

### 9.4 Services Showcase (bento grid)
- Eyebrow "WHAT WE DO" + H2 "One call. Everything handled."
- Asymmetric bento of all 10 services; sizes vary. Feature the **Car Detailing — "Now offering!"** card with a `--clay` ribbon. Each card: animated icon, name, one-line benefit, "Learn more →".
- CTA below: "See all services →" → Services page.

### 9.5 Brand Story Strip
- Split: organic-masked photo of Bradley/team + crew at work | text block. H2 "We're your neighbors, not a franchise." Copy: owner-operated since 2021, Lake Wales born, range of services, fair pricing. Animated contour-line background. CTA: "Meet Bradley →" → About.

### 9.6 Before / After Showcase
- H2 "See the difference." 2–3 interactive draggable sliders, frames overlapping for depth. Caption chips ("Lawn restoration", "Pressure washing", "Sod install").

### 9.7 Why Choose Us (4 pillars)
- Asymmetric 2×2 or staggered layout. Pillars (from real reputation): **On time, every time** (Imelda's "responded on time") · **Fair, honest pricing** (Leyah's "great price") · **Owner-operated since 2021** · **Reachable 24/7**. Icon + headline + 1 line each.

### 9.8 Testimonials
- H2 "Lake Wales loves us." The two real reviews as Fraunces pull-quotes with 5★, reviewer name/meta, and an expandable "Owner's reply" toggle. Google 5.0 badge anchored nearby. Honest framing — no invented reviews.

### 9.9 Service-Area Map
- Stylized illustrated Polk County / Lake Wales map, animated pin drop at 132 W Stuart Ave #4. Copy: "Proudly serving Lake Wales & greater Polk County." Hours "Open 24/7".

### 9.10 Final CTA Band (full-bleed forest)
- Big Clash Display H2 "Got a project? Let's handle it." Sub: "No job too big or small." Buttons: "Get a Free Quote" + "Call (863) 513-4939". Animated grass-blade bottom border; drifting leaves.

### 9.11 Footer
- See Section 14.

---

## 10. SERVICES PAGE

- **Hero (short):** eyebrow "OUR SERVICES" + H2 "A little bit of everything — literally." Sub-line restating breadth.
- **Full catalog:** all 10 services as expandable cards/accordions. Each: animated icon, name, description, typical use-cases, "Request this service" CTA (deep-links to quote form pre-selecting that service). Group loosely: *Outdoor & Lawn* (landscaping, lawn care, sod, grade work, tree removal, whole-yard cleanup) / *Surfaces & Structures* (pressure washing, specialty concrete) / *Hauling & Extras* (junk removal, car detailing).
- **"Not sure what you need?" band:** prompt to call or request a free assessment.
- Reuse trust bar + final CTA + footer.

---

## 11. ABOUT PAGE

- **Hero:** H2 "Meet the people behind the work." Eyebrow "ABOUT US".
- **Owner story:** Bradley V. Church, founded the business June 17, 2021 in Lake Wales; built on showing up, fair prices, and doing a bit of everything. Masked portrait/work photo.
- **Values (3–4):** Reliability · Honesty · Range · Local pride.
- **Timeline:** animated horizontal timeline (Founded 2021 → growing service list → added car detailing → 5.0★ / A+ BBB).
- **Service area + hours** recap. CTA band + footer.

---

## 12. GALLERY / OUR WORK PAGE

- **Masonry/bento grid** of before/after and finished projects, organic-masked thumbnails, hover zoom + project label.
- **Filter chips** by service category (animated active state).
- **Lightbox** with before/after slider inside.
- Pagination or load-more (animated). CTA band + footer.

---

## 13. REVIEWS PAGE

- Big **5.0★** hero stat + Google and BBB **A+** badges (counters animate).
- The two real testimonials in full pull-quote treatment with owner replies expanded.
- "Leave us a review" CTA linking to the Google/Facebook profile; "Get a Free Quote" secondary.
- Honest note that they're a growing local business — no fabricated reviews. CTA band + footer.

---

## 14. CONTACT / GET A FREE QUOTE PAGE

- **Split layout:** Left = quote form (Section 8 spec, with service multi-select + address + optional photo upload + consent). Right = contact card: address `132 W Stuart Ave #4, Lake Wales, FL 33853`, phone `(863) 513-4939` (click-to-call), Hours "Open 24 hours, 7 days", Facebook link, BBB A+ + Google 5.0 badges, and the stylized map with animated pin.
- **Success → Thank-You page** with reassuring copy ("We'll get back to you fast — usually same day") + return-home CTA.
- Footer.

### Footer (global)
- 4 columns: **Brand** (logo + tagline + "Owner: Bradley V. Church") · **Services** (link list) · **Company** (About, Gallery, Reviews, Contact) · **Get in touch** (phone, address, hours 24/7, Facebook). Newsletter/quote mini-CTA optional. Bottom bar: © 2026 A Little Bit Of Everything Lawncare LLC · Lake Wales, FL · BBB A+ badge. Subtle animated leaf-fall.

---

## 15. UX Principles & Hard Rules (enforce all)

- **Mobile-first & responsive:** design at **375 / 768 / 1024 / 1440px**. Sticky Call+Quote bar mandatory on mobile.
- **Conversion clarity:** primary CTA ("Free Quote") + phone visible at all times; one obvious next step per screen.
- **Accessibility (WCAG 2.1 AA):** ≥4.5:1 text contrast; visible focus states (`--lime` ring); semantic heading order; alt text on all imagery; min 44×44px tap targets; labels on all form fields; `prefers-reduced-motion` fallbacks; keyboard-operable sliders/accordions/drawer.
- **Performance:** lazy-load images; optimized SVG; no cumulative layout shift; motion never blocks content; target LCP < 2.5s.
- **Hierarchy & consistency:** single token system (color/type/spacing/radius/shadow/motion); 8px spacing; consistent component states.
- **Trust-first:** surface real proof (5.0★, A+ BBB, est. 2021, owner name, real reviews) prominently and honestly; never fabricate social proof.
- **Local SEO-friendly structure:** semantic H1/H2, descriptive section copy mentioning Lake Wales / Polk County, individual service pages.

---

## 16. Copy Starter Kit (use as real content, not lorem ipsum)

- **Hero H1:** "A little bit of everything. Done right."
- **Hero sub:** "No job is too big or small — landscaping to detailing, we handle it all in Lake Wales."
- **Services H2:** "One call. Everything handled."
- **Story H2:** "We're your neighbors, not a franchise."
- **Why-us pillars:** "On time, every time." · "Fair, honest pricing." · "Owner-operated since 2021." · "Reachable 24/7."
- **Testimonials H2:** "Lake Wales loves us."
- **Final CTA:** "Got a project? Let's handle it." → "Get a Free Quote" / "Call (863) 513-4939".
- **Tone:** warm, confident, neighborly, plain-spoken. Short sentences. Floridian pride.

---

## 17. QA Checklist Before Delivery

- [ ] All 7+ page types designed at all breakpoints.
- [ ] Every component has default/hover/focus/active/disabled/loading + mobile states.
- [ ] Color contrast passes AA; focus states visible everywhere.
- [ ] Motion specs applied with reduced-motion fallbacks.
- [ ] Real business data correct on every page (address, phone, hours, owner, ratings).
- [ ] Only the two real reviews used; nothing fabricated.
- [ ] Layout is asymmetric/editorial — no centered-3-card clichés.
- [ ] Fonts: Clash Display + General Sans + Fraunces loaded and applied per scale.
- [ ] CTAs (Free Quote / Call) reachable from every screen, incl. mobile sticky bar.
- [ ] Forms have labels, validation, success state, and Thank-You page.

---

## 18. Asset Checklist (request from client)

- Logo files (or design a wordmark + leaf monogram).
- Real before/after photos for each service (esp. lawn, pressure washing, sod, concrete, detailing).
- Photo of Bradley / the crew / branded truck for the story + About sections.
- Brand assets if any (existing colors, Facebook cover).
- Confirmed list of services + any pricing/packages to surface.

---

## 19. Final Instruction to Stitch

Deliver a cohesive, animated, conversion-focused design system plus all pages and components above. Prioritize originality, craft, and trust. The finished site should make a Lake Wales homeowner instantly believe this is the most capable, reliable, fairly priced team in the area — and tap "Call Now" — while looking like nothing else in the local landscaping market.
