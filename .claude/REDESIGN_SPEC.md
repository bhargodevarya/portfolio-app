# Portfolio Redesign — Engineering Leader

## Goal

Replace the existing portfolio website pages with a new design that faithfully
recreates the Adobe Express design "Portfolio — Engineering Leader" (currently in
Adobe Creative Cloud under the "Professional portfolio website" project). The
implementation uses the same tech stack already in the repo. All work happens on
a new branch; `master` stays untouched.

## Constraints

- **Zero financial cost.** No paid fonts, no paid stock images, no paid services.
  Use Google Fonts (or other free/open-source fonts) for any typeface the design
  calls for.
- **Same stack.** Next.js (Pages Router), react-bootstrap, existing component/
  data/styles conventions. No new frameworks, no App Router migration.
- **Replace, not parallel.** The new design replaces `/`, `/about`, `/portfolio`,
  `/contact` on the branch. Remove `/login` and `/this` pages (unused/placeholder).
- **Pixel-faithful.** Match the Adobe design as closely as possible within
  react-bootstrap and CSS. Structural changes to the component tree are fine.
- **Node version is already upgraded.** Don't change `engines` or Vercel settings.

---

## Branch

```bash
git checkout master
git pull origin master
git checkout -b redesign/engineering-leader
```

All work on this branch. Push and let Vercel create a Preview deployment.
Optionally `gh pr create` for a review trail.

---

## Design Specification (from Adobe asset inspection)

### Overall Layout

Single-page-style dark portfolio. The visible design shows a hero section with
a stats bar. If the design scrolls further (likely: Impact, Work/Portfolio,
Contact sections implied by the CTAs), build those sections using the same
visual language described below, populated with content from the existing
`portfolioData.js` and contact form.

### Color Palette

| Role           | Value       | Notes                                     |
|----------------|-------------|-------------------------------------------|
| Background     | `#0f1419`   | Very dark navy/charcoal (darker than current `#1a222c`) |
| Surface        | `#1a1f2e`   | Slightly lighter panel/card backgrounds   |
| Primary text   | `#ffffff`   | Headlines, body                           |
| Muted text     | `#8899aa`   | Labels, secondary info, stat labels       |
| Accent         | `#2b6cb0`   | Blue — CTA buttons, decorative type       |
| Accent bright  | `#3b82f6`   | Lighter blue for hover states             |
| Decorative     | `#1e4a7a`   | Deep blue used in the script/display font |

### Typography

The design uses two type roles:

1. **Display / Headlines:** A clean geometric sans-serif. Use **Inter** (Google
   Fonts, free) — closest free match to the design's sans-serif. Weights:
   700 for main headline, 600 for section heads.

2. **Decorative accent:** The phrase "outlast the moment" in the hero uses a
   stylized serif/script face in blue. Use **Playfair Display** italic (Google
   Fonts, free) — a high-contrast serif with italic that reads as elegant and
   distinctive against the geometric sans.

3. **Body:** Inter 400. Captions/labels: Inter 500 uppercase with wide
   letter-spacing.

Import via `<link>` in `_document.js` (or `<Head>` in `_app.js`):
```
https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital@1&display=swap
```

### Hero Section

```
┌──────────────────────────────────────────────────────────────┐
│  [ENGINEERING LEADER]  (small blue uppercase label)          │
│                                                              │
│  Building systems that          ┌──────────────────────┐     │
│  *outlast the*                  │                      │     │
│  *moment*                       │   [Professional      │     │
│                                 │    portrait photo]    │     │
│  Body text about platforms,     │                      │     │
│  agentic AI, distributed        │                      │     │
│  infrastructure...              └──────────────────────┘     │
│                                                              │
│  [See the impact]  Explore the work                          │
│                                                              │
│ ──────────────────────────────────────────────────────────── │
│  20+          8           200+                               │
│  YEARS        ORGS        ENGINEERS                          │
│  SHIPPING     BUILT       LED                                │
└──────────────────────────────────────────────────────────────┘
```

- "outlast the moment" rendered in Playfair Display italic, blue (#2b6cb0),
  larger than surrounding text, overlapping/flowing into the headline line.
- "See the impact" is a filled blue button (accent color, white text,
  slight border-radius ~6px).
- "Explore the work" is plain white text, no background, acting as a
  secondary CTA link.
- Photo: right-aligned, roughly 35-40% of viewport width. Use a placeholder
  image (a professional-looking stock-free photo, or the user's own photo
  if one exists in `/public`). For now, use `/public/github_profile.png`
  if it's a real photo, otherwise create a styled placeholder div.
- Stats bar: horizontally laid out, separated by subtle vertical dividers
  or spacing. Large bold number + small uppercase label beneath each.

### Navigation

- Minimal top navbar: logo/name on left, links on right.
- Dark/transparent background (same as current approach).
- Links: Home, Portfolio, About, Contact (matching the routes that remain).
- Use react-bootstrap `Navbar` component, styled to match dark theme.

### Sections Below the Fold (reconstruct from existing content)

Since the Adobe design is a webpage that likely continues, build these
sections using the same visual language:

**Impact / Portfolio Section** (maps to current `/portfolio`)
- Use data from `portfolioData.js` — the work history entries.
- Display as a clean timeline or card grid (dark cards on dark background,
  subtle border or surface color differentiation).
- Each entry: designation, organization, location, date range, description.
- Modal for details can be kept (PortFolioModal pattern).

**About / Skills Section** (maps to current `/about`)
- The four capability cards (Backend, Cloud, Frontend, Devops).
- Restyle from default Bootstrap cards to dark-themed cards matching the
  new palette. Keep the unDraw illustrations.

**Contact Section** (maps to current `/contact`)
- The existing contact form (name, subject, message → AWS Lambda endpoint).
- Restyle to match dark theme. Keep the functional axios POST.

### Particles Background

The current site uses tsparticles as a fixed full-screen background. The new
design has a clean dark background without visible particles. **Remove the
particle background** from `_app.js` — this also eliminates the tsparticles
dependency (3 packages), simplifying the build.

If you want to keep a subtle ambient effect, make it very faint and only on
the hero section, not full-screen. But the design as rendered has none.

### Typed.js Animation

The current hero uses Typed.js for a typing animation. The new design has a
static headline. **Remove Typed.js** from the hero. If the user wants to keep
a subtle animation, a CSS fade-in on the headline is more aligned with the
design's aesthetic than a typewriter effect.

---

## File Plan

### Create / Rewrite

| File | Action | Purpose |
|------|--------|---------|
| `pages/_document.js` | Create | Add Google Fonts `<link>` to `<Head>` |
| `pages/_app.js` | Rewrite | Remove ParticlesBackground, keep Navbar + global styles |
| `pages/index.js` | Rewrite | Full new landing page: Hero + Stats + Portfolio + About + Contact (single-page scroll) OR keep as multi-page with redesigned hero |
| `pages/portfolio.js` | Rewrite | Redesigned portfolio cards/timeline |
| `pages/about.js` | Rewrite | Redesigned skills section |
| `pages/contact.js` | Rewrite | Redesigned contact form |
| `component/RBNavBar.js` | Rewrite | Dark-themed minimal navbar |
| `component/Hero.js` | Create | New hero section component |
| `component/StatsBar.js` | Create | Stats strip component |
| `component/cards/Techcard.js` | Rewrite | Dark-themed capability card |
| `styles/styles.css` | Rewrite | Complete restyle to new palette/typography |
| `data/portfolioData.js` | Keep | Content source, no changes |

### Delete

| File | Reason |
|------|--------|
| `pages/login.js` | Unused placeholder |
| `pages/this.js` | Replaced by About section |
| `component/NavBar.js` | Superseded by RBNavBar.js |
| `component/TypedComponent.js` | Design uses static headline |
| `component/ParticlesBackground.js` | Design has no particle effect |
| `data/particleData.js` | No longer needed |

### Dependencies to remove from `package.json`

```
tsparticles
@tsparticles/react
@tsparticles/slim
typed.js
```

These are no longer used by any component after the redesign.

### Dependencies — no new packages required

The design is achievable with react-bootstrap + custom CSS + Google Fonts.
No new npm packages needed.

---

## Content Mapping

### Hero

| Element | Content |
|---------|---------|
| Eyebrow label | ENGINEERING LEADER |
| Headline | Building systems that |
| Decorative line | *outlast the moment* |
| Body | Platforms, agentic AI systems, and distributed infrastructure that scales from concept to production. I build by doing — and co by leading. |
| CTA primary | See the impact → scrolls to portfolio section |
| CTA secondary | Explore the work → scrolls to about/skills section |

### Stats

| Number | Label |
|--------|-------|
| 20+ | Years Shipping |
| 8 | Orgs Built |
| 200+ | Engineers Led |

### Portfolio entries

Use existing `portfolioData.js` content as-is.

### Skills cards

Keep existing four cards (Backend, Cloud, Frontend, Devops) with their
descriptions and unDraw images, restyled.

### Contact

Keep existing form fields and AWS Lambda endpoint.

---

## Implementation Order

1. Create branch `redesign/engineering-leader`
2. Add `_document.js` with Google Fonts
3. Rewrite `styles/styles.css` with new design system (palette, typography,
   layout utilities)
4. Build `Hero.js` and `StatsBar.js` components
5. Rewrite `RBNavBar.js`
6. Rewrite `pages/index.js` (hero + stats as landing)
7. Rewrite `pages/portfolio.js`, `pages/about.js`, `pages/contact.js`
8. Rewrite `component/cards/Techcard.js`
9. Remove unused files and dependencies
10. `npm run build` — verify clean build
11. `git add . && git commit && git push origin redesign/engineering-leader`
12. Verify Vercel preview deployment

---

## Verification Checklist

- [ ] `npm run build` succeeds with zero errors
- [ ] All four routes (`/`, `/portfolio`, `/about`, `/contact`) render
- [ ] Hero matches Adobe design: layout, colors, typography, photo placement
- [ ] Stats bar displays correctly
- [ ] Portfolio cards use data from `portfolioData.js`
- [ ] Contact form submits to the existing Lambda endpoint
- [ ] Navbar links work across all pages
- [ ] No paid fonts or services used
- [ ] `master` branch is completely untouched
- [ ] Vercel preview deployment is live and functional
