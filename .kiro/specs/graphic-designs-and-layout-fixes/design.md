# Design Document

## Overview

This design covers six coordinated changes to the personal website: renaming the Portfolio section to "Projects", adding a Graphic Designs section with an expand/collapse card grid, centering the About section photo, integrating the Education subsection into the About layout more naturally, embedding the resume PDF inline with a fallback/loading UX, and ensuring responsive + accessible behavior throughout.

All changes are implemented in vanilla HTML, CSS, and JavaScript — no frameworks or build tools. The existing dark game-inspired theme, BEM-style class naming, mobile-first responsive approach, and accessibility patterns are preserved.

## Architecture

The site remains a single-page static site with three source files:

```
index.html        — Structure and content
styles/main.css   — All styling (mobile-first, custom properties)
scripts/main.js   — Interactivity (nav, scroll, cards, resume)
```

Changes are additive and localized:

```mermaid
flowchart TD
    subgraph HTML Changes
        A[Rename Portfolio → Projects]
        B[Add Graphic Designs section]
        C[Restructure About grid]
        D[Add PDF viewer to Resume]
    end

    subgraph CSS Changes
        E[New .designs classes]
        F[About grid alignment fixes]
        G[Education card style update]
        H[Resume PDF viewer styles]
    end

    subgraph JS Changes
        I[initDesignCards - expand/collapse]
        J[initResumePDF - load/fallback]
        K[Update smooth scroll targets]
    end

    A --> K
    B --> E
    B --> I
    C --> F
    C --> G
    D --> H
    D --> J
```

### Page Section Order (after changes)

1. Home (hero) — CTA links to `#projects`
2. About — photo centered, education integrated
3. Projects (renamed from Portfolio)
4. Graphic Designs (new)
5. Resume — inline PDF viewer + download button below
6. Footer

## Components and Interfaces

### 1. Projects Section (Rename)

**HTML changes:**
- Section: `id="portfolio"` → `id="projects"`, `aria-labelledby="projects-heading"`
- Heading: `id="portfolio-heading"` → `id="projects-heading"`, text "Projects"
- Nav link: `href="#portfolio"` → `href="#projects"`, text "Projects"
- Hero CTA: `href="#portfolio"` → `href="#projects"`
- Document title: `"Xerco | Portfolio"` → `"Xerco | Projects"`

**CSS changes:**
- Rename `.portfolio` → `.projects` and `.portfolio__grid` → `.projects__grid`
- All responsive rules for `.portfolio` updated to `.projects`

### 2. Graphic Designs Section

**HTML structure:**
```html
<section id="designs" class="designs" aria-labelledby="designs-heading">
  <h2 id="designs-heading" class="section-title">Graphic Designs</h2>
  <div class="designs__grid">
    <article class="design-card" tabindex="0" aria-labelledby="design-N-title" aria-expanded="false">
      <img src="assets/images/designs/design-N-thumb.webp"
           alt="[Descriptive alt text for the design piece]"
           class="design-card__thumb"
           loading="lazy" width="400" height="225">
      <div class="design-card__content">
        <h3 id="design-N-title" class="design-card__title">Design Title</h3>
        <p class="design-card__desc">Brief description</p>
      </div>
      <div class="design-card__details" hidden>
        <img src="assets/images/designs/design-N-full.webp"
             alt="Full view of [design piece name]"
             class="design-card__full-image" loading="lazy">
        <p class="design-card__details-desc">Extended description</p>
      </div>
    </article>
    <!-- Additional cards -->
  </div>
</section>
```

**CSS classes** (mirror project card patterns):
- `.designs` — section container, same padding/max-width as `.projects`
- `.designs__grid` — grid layout: 1 col mobile, 2 col at 768px, 3 col at 1024px
- `.design-card` — same styling as `.project-card` (bg, border, radius, hover, focus)
- `.design-card__thumb` — 16:9 aspect ratio thumbnail
- `.design-card__content` — card text area
- `.design-card__details` — expandable panel, same animation as project cards
- `.design-card[aria-expanded="true"]` — expanded highlight styling

**JS:** `initDesignCards()` function — identical expand/collapse logic as `initProjectCards()`, scoped to `.design-card` elements. Only one card expanded at a time within the section. Escape collapses and returns focus.

**Navigation:** Add `<li><a href="#designs" class="nav__link">Designs</a></li>` after the Projects link.

### 3. About Section Photo Centering

**Mobile (< 768px):**
- Photo is already in single-column flow with `margin: 0 auto` — confirmed centered horizontally. No change needed for horizontal centering at mobile.

**Desktop (≥ 768px):**
- Current grid: `grid-template-columns: auto 1fr`, photo spans rows 1–2 with `align-items: start`.
- Fix: Change photo alignment to `align-self: center` so it vertically centers relative to the bio + skills combined row height.
- Photo remains in column 1, spanning both rows, with no overlap.

**Preserved styles:** `border: 3px solid var(--color-accent-primary)`, `border-radius: 12px`, `box-shadow: 0 0 20px rgba(0, 212, 255, 0.2)`.

### 4. Education Subsection Integration

**Current state:** Education uses `grid-column: 1 / -1` at desktop, spanning full width below the 2-column area — visually disconnected.

**New layout:**
- Remove `grid-column: 1 / -1` from `.about__education`
- Place at `grid-column: 2` (content column), in a new row below skills
- Update grid to 3 explicit rows: `grid-template-rows: auto auto auto`
- Photo spans rows 1–3 to remain vertically centered against all content

**Styling updates:**
- Background: `var(--color-bg-card)` (already correct)
- Border-radius: `var(--radius-md)` (already correct)
- Border-left: change from `3px solid var(--color-accent-tertiary)` to `3px solid var(--color-accent-primary)` or `var(--color-accent-secondary)` to match bio/skills accent colors
- Responsive padding: 1.25rem (≤480px), 1.5rem (base), 1.75rem (768px–1024px), 2rem (>1024px) — already handled by existing responsive rules

**Mobile (< 768px):** Education stacks naturally in single-column flow below skills.

### 5. Inline PDF Display

**HTML structure:**
```html
<section id="resume" class="resume" aria-labelledby="resume-heading">
  <h2 id="resume-heading" class="section-title">Resume</h2>
  <div class="resume__content">
    <div class="resume__viewer-wrapper">
      <div class="resume__loading" aria-live="polite">Loading resume…</div>
      <iframe
        src="assets/resume.pdf"
        class="resume__viewer"
        title="Resume PDF document"
        loading="lazy">
      </iframe>
    </div>
    <p class="resume__fallback" hidden>
      The PDF could not be displayed.
    </p>
    <a href="assets/resume.pdf" download="Xerco-Resume.pdf"
       class="btn btn--primary resume__download"
       aria-label="Download resume as PDF">
      Download Resume (PDF)
    </a>
  </div>
</section>
```

**CSS:**
- `.resume__viewer-wrapper` — relative container for loading overlay, `max-width: 800px`, `margin: 0 auto 2rem`, centered
- `.resume__viewer` — `width: 100%`, `min-height: 600px` (400px below 768px), `border: 1px solid rgba(0, 212, 255, 0.15)`, `border-radius: var(--radius-md)`, `display: block`
- `.resume__loading` — absolute overlay with spinner/text, hidden once PDF loads
- `.resume__fallback` — fallback message, hidden by default, shown on error

**JS:** `initResumePDF()` updated:
1. Listen for iframe `load` event → hide loading indicator
2. Set a 10-second timeout → if no load event fires, hide viewer, show fallback message, keep download button visible
3. On successful load, hide loading indicator
4. Remove the old HEAD-based check (download button is always visible below the viewer now)

### 6. Responsive and Accessible Behavior

**Focus indicators:** All new interactive elements (design cards, iframe) inherit the existing `:focus-visible` rule: `outline: 3px solid var(--color-accent-primary); outline-offset: 3px`.

**Touch targets:** All interactive elements maintain minimum 44×44px (buttons already sized, cards have `tabindex="0"` with adequate padding).

**Reduced motion:** Add a `prefers-reduced-motion: reduce` media query that:
- Disables `detailsSlideIn` animation (set to `animation: none`)
- Disables card hover `transform` transitions
- Sets `transition-duration: 0ms` for new components

**Heading hierarchy:** h2 for sections (Projects, Graphic Designs, Resume), h3 for card titles and About subsections (Skills, Education), h4 for entries — no skipped levels.

**Horizontal overflow:** All new content uses `max-width: 100%` and percentage-based widths to prevent horizontal scroll from 320px–2560px.

**ARIA:** Design cards use the same `aria-expanded` pattern as project cards. PDF iframe has `title` attribute for screen readers.

## Data Models

No persistent data models. All content is static HTML. The only runtime state is:

| State | Type | Location | Purpose |
|-------|------|----------|---------|
| Card expanded | `aria-expanded` attribute | Design card DOM elements | Track which card is open |
| PDF load status | Boolean variable | `initResumePDF()` closure | Track load vs timeout |
| Loading visible | DOM visibility | `.resume__loading` element | Show/hide loading indicator |

## Error Handling

| Scenario | Handling |
|----------|----------|
| PDF fails to load (network error, 404) | Hide iframe, show fallback message, keep download button visible |
| PDF load times out (>10s) | Same as load failure — hide iframe, show fallback |
| Image in design card fails to load | Browser shows alt text; no JS intervention needed |
| JavaScript disabled | Cards remain collapsed (details hidden by default); PDF iframe still renders natively; nav falls back via existing `<noscript>` styles |

## Correctness Properties

This feature involves UI rendering, CSS layout, and DOM interaction — not pure-function logic or data transformations. Property-based testing does not apply. The following descriptive invariants capture the key correctness guarantees:

### Property 1: Single card expansion

Within the Graphic Designs section, only one design card may be expanded at any time. Expanding a card collapses any previously expanded card.

**Validates: Requirements 2.1**

### Property 2: Education column constraint

At desktop viewports (≥ 768px), the Education subsection never spans full width — it remains in the content column (column 2) only.

**Validates: Requirements 4.1**

### Property 3: Photo vertical centering

At desktop viewports (≥ 768px), the About section photo is vertically centered relative to the combined height of the bio, skills, and education content.

**Validates: Requirements 3.1**

### Property 4: PDF fallback on load failure

If the resume PDF iframe does not fire a load event within 10 seconds, the viewer is hidden and the fallback message is displayed while the download button remains visible.

**Validates: Requirements 5.1**

### Property 5: Heading hierarchy integrity

The heading structure has no skipped levels — h2 for sections, h3 for subsections and card titles, h4 for entries within subsections.

**Validates: Requirements 6.3**

## Testing Strategy

### Why Property-Based Testing Does Not Apply

This feature consists entirely of:
- HTML structural changes (renaming IDs, adding sections)
- CSS layout and styling changes (centering, grid placement, responsive rules)
- UI interaction patterns (expand/collapse, load/fallback)
- Accessibility attribute management

These are UI rendering and DOM manipulation concerns with no pure-function logic, no data transformations, and no meaningful input variation that would benefit from randomized testing. Property-based testing is not appropriate.

### Recommended Testing Approach

**Manual visual testing:**
- Verify layout at all breakpoints (320px, 480px, 768px, 1024px, 1440px, 2560px)
- Check photo centering on mobile (horizontal) and desktop (vertical)
- Confirm education card matches bio/skills styling
- Test PDF viewer loads, displays, and falls back correctly

**Automated accessibility audits:**
- Run axe-core or Lighthouse accessibility scan on the page
- Verify zero violations for contrast, ARIA attributes, heading hierarchy
- Check focus order through all new interactive elements

**Keyboard interaction testing:**
- Tab through all design cards, verify focus indicators
- Enter/Space to expand, Escape to collapse
- Verify focus returns to card after Escape
- Verify only one card expanded at a time

**Browser testing:**
- Test PDF iframe rendering in Chrome, Firefox, Safari, Edge
- Verify fallback activates when PDF is unavailable
- Test reduced-motion preference (via DevTools emulation)

**Example-based checks:**
- Nav link "Projects" scrolls to `#projects`
- Nav link "Designs" scrolls to `#designs`
- Hero CTA links to `#projects`
- Document title reads "Xerco | Projects"
- Download button works below PDF viewer
