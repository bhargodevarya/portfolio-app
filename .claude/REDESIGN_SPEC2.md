# Portfolio Redesign — Engineering Leader (v2, corrected)

## What changed from v1

The first version of this spec was written from a single hero-only screenshot
— it was all I had visibility into at the time. You've since exported the
actual Adobe design as HTML, which reveals **6 more sections** that were
completely missing from the first implementation, plus exact colors, type
scale, and CSS structure instead of guesses. This version supersedes v1
entirely. Discard the old one.

## Constraints (unchanged)

- **Zero financial cost.** No paid fonts, no paid stock/services.
- **Same stack.** Next.js (Pages Router), react-bootstrap, existing
  `component/`/`data/`/`styles/` conventions.
- **Replace, not parallel.** Replaces `/`, `/about`, `/portfolio`, `/contact`.
  Remove `/login`, `/this`.
- **Pixel-faithful** to the real design below.
- **Node version already upgraded** — don't touch `engines`/Vercel settings.
- **Content:** use the user's real identity (name, real work history, real
  contact links) everywhere. Where the design shows metrics/case-study
  numbers (revenue figures, uptime %, team sizes, etc.) that have no real
  equivalent in the user's actual history, keep them as clearly-scoped
  **placeholder content** to be edited later — do not invent new fake
  numbers, and do not silently drop those design elements. Flag every
  placeholder with an HTML comment `<!-- PLACEHOLDER: replace with real figure -->`.
- **Fonts:** free Google Fonts substitutes only (see Typography below). Do
  not use `use.typekit.net` or any Adobe Fonts CDN — that requires a paid
  entitlement.

## Branch

```bash
git checkout master && git pull origin master
git checkout -b redesign/engineering-leader
```

---

## Design System

### Color Tokens (exact values from the export)

```css
:root {
  --bg:                    #0b0e14;
  --surface:               #131720;
  --surface-strong:        #080b10;
  --text:                  #e8eaf0;
  --fg:                    #8b90a0;      /* muted body text */
  --muted:                 #3a3f52;      /* faint metadata */
  --accent:                #4f8ef7;      /* primary blue */
  --link:                  #7ab0fb;
  --link-hover:            #a8cbff;
  --border:                #1f2535;
  --text-on-accent:        #ffffff;
}
```

### Typography — free substitutes for the paid Typekit fonts

| Role | Original (paid) | Free substitute | Google Fonts import |
|------|------------------|------------------|---------------------|
| Display (h1-h4, stat numbers, blockquote) | `adobe-caslon-pro` | **Cormorant Garamond** (italic for accent text) | `Cormorant+Garamond:ital,wght@0,600;0,700;1,600` |
| Body | `proxima-nova` | **Figtree** | `Figtree:wght@400;500;600;700` |
| Mono (principle numbers 01-04) | `source-code-pro` | **JetBrains Mono** | `JetBrains+Mono:wght@600` |

Combined import for `pages/_document.js`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@600&display=swap" rel="stylesheet">
```

```css
--font-display: 'Cormorant Garamond', georgia, serif;
--font-body:    'Figtree', helvetica-neue, arial, sans-serif;
--font-mono:    'JetBrains Mono', 'Courier New', monospace;
```

Type scale (unchanged from export -- these are just rem values, no cost):
```css
--text-xs: 0.75rem;  --text-sm: 0.8125rem; --text-base: 1rem;
--text-lg: 1.125rem; --text-xl: 1.25rem;   --text-2xl: 1.5rem;
--text-3xl: 1.875rem; --text-4xl: 2.25rem; --text-display: 3.5rem;
h1 { font-size: clamp(2.4rem, 6vw, var(--text-display)); font-weight: 700; }
h2 { font-size: clamp(1.75rem, 3.5vw, var(--text-4xl)); }
h3 { font-size: clamp(1.2rem, 2.5vw, var(--text-2xl)); }
```

### Global layout primitives

- `.container` -- `max-width: 1280px`, centered, `padding-inline: clamp(1.25rem, 5vw, 4rem)`
- `.eyebrow` -- small blue uppercase label with `0.18em` letter-spacing, used above every section heading
- `.btn-primary` -- filled accent-blue, `4px` radius, white text
- `.btn-ghost` -- transparent, `1px` border, fills on hover
- Nav is `fixed`, translucent (`color-mix(in srgb, var(--bg) 88%, transparent)`) with `backdrop-filter: blur(12px)`

---

## Section-by-Section Specification

### 1. Nav

Fixed top bar, 64px height, blurred glass background. Logo "Bhargodev" (or
initials treatment matching the export's `Alex.Mercer` pattern -- accent-colored
separator). Links: About, Expertise, Impact, Work, Philosophy -> anchor scroll
to each section's id. Mobile: collapses to a `<details>`-based drawer (no JS
framework needed -- native disclosure element, matches the export's approach
and needs zero extra dependencies).

### 2. Hero (id="about")

Two-column grid (1fr 1fr), min-height 100vh. Left: eyebrow "ENGINEERING
LEADER", h1 "Building systems that *outlast the moment*" (the accent phrase
in Cormorant Garamond italic, accent blue), a subhead paragraph (44ch max
width), two CTAs (`See the impact` -> `#impact`, `Explore the work` -> `#work`),
and a stats row (3 stats, border-top divider). Right: portrait photo in a
framed panel with a subtle accent-colored offset border behind it, plus a
soft radial glow (8% opacity accent color) bleeding from the top-right of
the whole hero section.

Content -- **already correct on your live site, reuse as-is:**
- Eyebrow: `Engineering Leader`
- Headline: `Building systems that` / accent: `outlast the moment`
- Subhead: `Platforms, agentic AI systems, and distributed infrastructure that scales from concept to production. I build by doing -- and grow by leading.`
- Stats: `20+ Years shipping` / `8 Orgs built` / `200+ Engineers led`
- Photo: keep using the user's real photo already in `/public`

### 3. Expertise (id="expertise") -- **new, currently missing**

Eyebrow "Deep Stack", h2 "Where breadth meets battle-tested depth", intro
paragraph. Below: a **4-column grid of cards with 1px hairline dividers**
(grid gap filled with `--border` color, so it reads as a hairline table, not
gapped cards). Each card: icon placeholder (40x40, accent color -- a simple
SVG icon per category is fine), title, description, and a row of skill tags
(pill-shaped, accent-tinted background, accent border).

Collapses to 2 columns at <=1024px, 1 column at <=767px.

Content:

| Card | Description | Tags |
|---|---|---|
| Cloud Architecture | Designed multi-region, fault-tolerant platforms on AWS, GCP, and Azure -- from greenfield migrations to zero-downtime re-architectures under live traffic. | Kubernetes, Terraform, Service Mesh, FinOps |
| Agentic AI Systems | Shipped production agentic pipelines -- multi-step reasoning loops, tool-use orchestration, and guardrail frameworks -- before "AI engineering" was a job title. | LLM Orchestration, RAG, Tool Use, Evals |
| Distributed Systems | From consensus protocols to event-sourced architectures processing millions of events per second -- debugged the failure modes most teams only read about. | Kafka, CRDT, Event Sourcing, CQRS |
| UI/UX Engineering | Bridged the gap between design intent and engineering reality -- leading teams that built design systems used by millions and performance-optimized frontends that actually feel fast. | Design Systems, Web Perf, A11y, React |

(This content is generic/skills-based, not persona-specific -- usable as-is
since it plausibly describes real engineering breadth. Adjust wording if it
overstates actual experience.)

### 4. Impact (id="impact") -- **new, currently missing**

Two-column sticky layout: **left column** (`position: sticky`) has the
section heading + intro + a vertical **proficiency bar strip** (label, thin
progress bar, percentage -- 4 bars). **Right column** is a stack of 3
case-study cards, each with: company + year metadata, headline (h3),
description, and a highlighted stat callout box (large number + description).

```
<!-- PLACEHOLDER: replace with real figure -->
```
applies to all four proficiency percentages and all three case-study
metrics/company names below -- these are from the fictional persona and need
real engagement details, or should be renamed to skill categories that can
be honestly quantified (e.g. years of experience, not fabricated %).

Placeholder content (mark every number per the constraint above):
- Proficiency bars: Cloud Native 94%, AI Systems 88%, Distributed Infra 91%, UI/UX Eng 80%
- Case study 1: `[Company] / [Year]` -- "Zero-downtime cloud migration at $4B transaction volume" -- stat: `40% infrastructure cost reduction`
- Case study 2: `[Company] / [Year]` -- "Agentic AI platform from prototype to 2M daily active users" -- stat: `9x agent task success rate`
- Case study 3: `[Company] / [Year]` -- "Event streaming backbone for 50M shipment events/day" -- stat: `99.97% uptime`

Collapses to single column at <=900px (sticky left column becomes static).

### 5. Work (id="work") -- **replaces existing /portfolio timeline**

Eyebrow "Career Arc", h2 "Roles that shaped the thinking". A **vertical
timeline**: thin line down the left edge, each entry has a dot marker, a
meta row (period in muted mono-style + role title in accent color), h3 role
name, description paragraph, and a row of chip tags (outlined, not filled --
distinct from Expertise's filled tags).

**Content: use the real `portfolioData.js` entries here** -- this is the one
section where real data already exists and maps directly:

| Real entry (from portfolioData.js) | Timeline treatment |
|---|---|
| Wipro, Feb/2011-Sep/2012, Software Associate | period + role + org + shortDesc as body |
| Wipro, Oct/2012-Apr/2014, Software Associate | same |
| CTS, May/2014-Sep/2016, Senior Software Associate | same |
| PS, Sep/2016-Sep/2018, SAP L1 | same |
| PS, Sep/2018-Jul/2020, SAP L2 | same |

Add a plausible set of 3-4 tags per role (technologies/skills relevant to
each, inferred from the existing longDesc -- e.g. the Wipro/Cisco UCCX roles
-> Java, Telephony, QA; the CTS lead role -> Team Lead, Payments, Design
Reviews). Use judgment here rather than inventing unrelated tags.

### 6. Philosophy (id="philosophy") -- **new, currently missing**

Two-column layout. **Left:** eyebrow "How I Lead", h2 "Engineering leadership
isn't a promotion -- it's a different job", two body paragraphs, then a
**blockquote** (left border accent, italic serif, larger text) with an
attribution footer. **Right:** a stacked list of **4 numbered principles**
(01-04 in mono font + accent color, grid layout with number in left column,
title+description in right column, hairline dividers between each).

Content (this is voice/philosophy, not persona-specific facts -- usable
as-is, or lightly edited to match the user's own leadership style):

- Body: "The best technical leaders I've known held a rare duality: they could read a memory profile at 2am and chair a board-level architecture review at 10am. I try to live in both registers simultaneously."
- Body: "I build teams that don't need me to be the hero. The goal is always durable capability -- systems that survive the leader who built them, and engineers who grow past the manager who hired them."
- Quote: "The measure of an architecture isn't its elegance on the whiteboard -- it's how gracefully it fails at 3am." -- attribution: "A principle I've held since my first production incident"
- Principle 01: Clarity before velocity -- "A team moving fast in the wrong direction is the most expensive waste in software. I invest heavily in shared context before anyone writes a line of code."
- Principle 02: Own the incident, not just the postmortem -- "I'm on the call when production breaks. Not to micromanage -- to model what calm, methodical response looks like under pressure and to remove blockers in real time."
- Principle 03: Grow the engineers, not just the product -- "Engineer growth is a compounding investment. I track career progression as closely as sprint velocity. The two are not in tension -- they are the same bet."
- Principle 04: Make the invisible legible -- "Distributed systems fail silently; so do organizations. I build observability into both -- meaningful metrics, documented decisions, and candid retrospectives at every layer."

### 7. CTA band -- **new, currently missing, replaces /contact page content wrapper**

Full-width band, darkest surface tone (--surface-strong), radial glow decoration
behind centered content. Large h2 "Let's Build Something", subhead, then the
**contact form** (existing Contact.js fields -- name, subject, message --
restyled to match this dark band), plus direct contact links below/beside it
(email mailto:, LinkedIn, GitHub -- **use the real links, already correct on
the live site**).

### 8. Footer

Simple bottom bar: name, nav links repeated, copyright line
`(c) 2026 [Real Name]. All rights reserved.`

---

## File Plan

### Rewrite

| File | Purpose |
|------|---------|
| `pages/_document.js` | Google Fonts link tags (create if it doesn't already exist from v1 work) |
| `styles/styles.css` | Full design-system rewrite: tokens, type scale, all section styles above |
| `pages/index.js` | Single-page composition: Hero -> Expertise -> Impact -> Work -> Philosophy -> CTA band -> Footer, each as its own component, anchor-linked from nav |
| `component/RBNavBar.js` | Fixed glass nav with anchor links matching section ids |

### Create

| File | Purpose |
|------|---------|
| `component/sections/Hero.js` | Section 2 (already exists from v1 -- verify against corrected spec above) |
| `component/sections/Expertise.js` | Section 3 |
| `component/sections/Impact.js` | Section 4 |
| `component/sections/Work.js` | Section 5 (timeline) |
| `component/sections/Philosophy.js` | Section 6 |
| `component/sections/CtaBand.js` | Section 7 (includes restyled contact form) |
| `component/Footer.js` | Section 8 |
| `data/expertiseData.js` | Section 3 card content |
| `data/impactData.js` | Section 4 content, placeholders flagged |
| `data/philosophyData.js` | Section 6 content |

### Modify

| File | Change |
|------|--------|
| `data/portfolioData.js` | Add a `tags` array to each entry for the Work timeline (see Section 5); keep existing fields intact |
| `pages/about.js`, `pages/portfolio.js`, `pages/contact.js` | These routes' content now lives in `pages/index.js` sections. Either redirect these routes to `/#expertise`, `/#work`, `/#impact` respectively, or remove them -- **ask before deleting routes that might be bookmarked/linked externally, this wasn't specified** |

### Delete (unchanged from v1)

`pages/login.js`, `pages/this.js`, `component/NavBar.js`,
`component/TypedComponent.js`, `component/ParticlesBackground.js`,
`data/particleData.js`, and the four now-unused npm packages
(`tsparticles`, `@tsparticles/react`, `@tsparticles/slim`, `typed.js`).

---

## Implementation Order

1. Branch `redesign/engineering-leader`
2. `_document.js` with the three-font Google Fonts import
3. `styles/styles.css` -- full token system + all 8 sections' CSS (translate
   the CSS shown throughout this doc into your styling approach -- either
   keep as global CSS classes matching the export's naming, which is
   simplest and lowest-risk, or convert to CSS Modules; either satisfies
   "same stack")
4. `data/expertiseData.js`, `data/impactData.js`, `data/philosophyData.js`
5. Add `tags` to `data/portfolioData.js` entries
6. Build section components in order: Hero (verify/fix) -> Expertise ->
   Work -> Impact -> Philosophy -> CtaBand -> Footer
7. Rewrite `RBNavBar.js` with anchor links + mobile drawer
8. Compose `pages/index.js`
9. Decide + implement fate of `/about`, `/portfolio`, `/contact` routes
   (ask user first -- see File Plan note above)
10. Remove deleted files/dependencies
11. `npm run build` -- verify clean
12. Commit, push, verify Vercel preview deployment

---

## Verification Checklist

- [ ] All 7 content sections present (Hero, Expertise, Impact, Work, Philosophy, CTA band) + Footer
- [ ] Colors match the token table exactly
- [ ] Cormorant Garamond / Figtree / JetBrains Mono loading correctly, no Typekit references anywhere
- [ ] Every placeholder metric/company name is marked with an HTML comment and uses bracketed placeholder text, not fabricated specifics
- [ ] Work timeline uses real portfolioData.js content, not persona data
- [ ] Contact links (email/LinkedIn/GitHub) are the user's real ones
- [ ] `npm run build` succeeds
- [ ] `master` untouched; changes only on `redesign/engineering-leader`
- [ ] No use.typekit.net or any paid font/service reference anywhere in the codebase
