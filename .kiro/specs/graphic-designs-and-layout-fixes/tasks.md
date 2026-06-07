# Implementation Plan: Graphic Designs and Layout Fixes

## Overview

This plan implements six coordinated changes to the personal website: renaming Portfolio → Projects, adding a Graphic Designs section with expand/collapse cards, centering the About photo, integrating Education into the About grid, embedding the resume PDF inline, and adding reduced-motion / accessibility improvements. All changes are in vanilla HTML, CSS, and JS with no build tools.

## Tasks

- [x] 1. Rename Portfolio to Projects
  - [x] 1.1 Update HTML identifiers and text for Portfolio → Projects rename
    - Change `<title>` from "Xerco | Portfolio" to "Xerco | Projects"
    - Change nav link text from "Portfolio" to "Projects" and href from `#portfolio` to `#projects`
    - Change hero CTA href from `#portfolio` to `#projects`
    - Change section `id="portfolio"` to `id="projects"` and `aria-labelledby="projects-heading"`
    - Change heading `id="portfolio-heading"` to `id="projects-heading"` with text "Projects"
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

  - [x] 1.2 Rename CSS classes from .portfolio to .projects
    - Rename `.portfolio` → `.projects` and `.portfolio__grid` → `.projects__grid` in styles/main.css
    - Update all responsive media query selectors that reference `.portfolio`
    - Update class names in index.html to match
    - _Requirements: 1.4_

- [x] 2. Add Graphic Designs section
  - [x] 2.1 Create HTML structure for Graphic Designs section
    - Add `<section id="designs">` between the Projects section and Resume section in index.html
    - Include `h2` heading with `section-title` class, `id="designs-heading"`, text "Graphic Designs"
    - Add `designs__grid` container with at least 3 placeholder `design-card` articles
    - Each card: `tabindex="0"`, `aria-expanded="false"`, `aria-labelledby="design-N-title"`, thumbnail with 16:9 aspect ratio, `loading="lazy"`, descriptive `alt` text, hidden details panel
    - _Requirements: 2.1, 2.3, 2.6, 2.9_

  - [x] 2.2 Add Designs navigation link
    - Add `<li><a href="#designs" class="nav__link">Designs</a></li>` after the Projects link in the nav menu
    - _Requirements: 2.5_

  - [x] 2.3 Add CSS styles for Graphic Designs section
    - Create `.designs` section container with same padding/max-width as `.projects`
    - Create `.designs__grid` with 1-column mobile, 2 columns at 768px, 3 columns at 1024px
    - Create `.design-card` with same styling as `.project-card` (bg, border, radius, hover, focus)
    - Style `.design-card__thumb` with 16:9 aspect ratio
    - Style `.design-card__content`, `.design-card__details`, `.design-card__full-image`
    - Add expanded state styles for `.design-card[aria-expanded="true"]`
    - _Requirements: 2.2, 2.7, 2.8_

  - [x] 2.4 Implement expand/collapse JavaScript for design cards
    - Create `initDesignCards()` function in scripts/main.js
    - Implement click, Enter/Space to toggle expand/collapse
    - Implement Escape key to collapse and return focus to card
    - Ensure only one card expanded at a time within the section
    - Call `initDesignCards()` from DOMContentLoaded handler
    - _Requirements: 2.3, 2.4, 2.10, 6.5_

- [x] 3. Fix About section layout
  - [x] 3.1 Center About photo vertically at desktop breakpoint
    - Add `align-self: center` to `.about__photo` in the `@media (min-width: 768px)` rule
    - Preserve existing border, border-radius, and box-shadow styles
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

  - [x] 3.2 Integrate Education into About grid column 2
    - Remove `grid-column: 1 / -1` from `.about__education` in the desktop media query
    - Set `.about__education` to `grid-column: 2` and place below skills card
    - Update `grid-template-rows` to `auto auto auto` in the `.about__grid` desktop rule
    - Update `.about__photo` to span rows 1–3 (`grid-row: 1 / 4`)
    - Change Education border-left color from `var(--color-accent-tertiary)` to `var(--color-accent-secondary)` to match bio/skills accent pattern
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [x] 4. Checkpoint - Verify layout changes
  - Ensure all tests pass, ask the user if questions arise.

- [x] 5. Implement inline PDF viewer in Resume section
  - [x] 5.1 Update Resume section HTML with PDF viewer
    - Replace the intro paragraph with a `.resume__viewer-wrapper` containing a loading indicator and iframe
    - Add `<iframe src="assets/resume.pdf" class="resume__viewer" title="Resume PDF document">` 
    - Add `.resume__fallback` paragraph (hidden by default)
    - Move download button below the viewer wrapper
    - _Requirements: 5.1, 5.2, 5.4, 5.6, 5.8_

  - [x] 5.2 Add CSS styles for PDF viewer
    - Style `.resume__viewer-wrapper` with `max-width: 800px`, centered, relative positioning
    - Style `.resume__viewer` with `width: 100%`, `min-height: 600px`, border, border-radius
    - Add responsive rule for `min-height: 400px` below 768px
    - Style `.resume__loading` as absolute overlay with loading text
    - Style `.resume__fallback` for visibility when shown
    - _Requirements: 5.2, 5.3, 5.6, 5.7_

  - [x] 5.3 Implement PDF load/fallback JavaScript
    - Rewrite `initResumePDF()` in scripts/main.js
    - Listen for iframe `load` event to hide loading indicator on success
    - Set 10-second timeout: if no load event, hide viewer, show fallback message, keep download button
    - Remove old HEAD-based download check logic
    - _Requirements: 5.5, 5.9_

- [x] 6. Add reduced-motion and accessibility refinements
  - [x] 6.1 Add prefers-reduced-motion media query
    - Add `@media (prefers-reduced-motion: reduce)` block in styles/main.css
    - Disable `detailsSlideIn` animation (`animation: none`)
    - Disable card hover transform transitions
    - Set `transition-duration: 0ms` for design cards and resume loader
    - _Requirements: 6.7_

  - [x] 6.2 Verify focus indicators and touch targets on new elements
    - Ensure `.design-card:focus-visible` has 3px solid outline with 3px offset
    - Ensure all new interactive elements have minimum 44×44px touch target
    - Verify heading hierarchy is preserved (h2 → h3 → h4, no skips)
    - Confirm no horizontal scrollbar from 320px to 2560px
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.6_

- [x] 7. Final checkpoint - Ensure all changes work together
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- No property-based tests are included because the design explicitly states PBT does not apply (UI rendering, CSS layout, DOM interaction — no pure-function logic)
- The site uses vanilla HTML/CSS/JS with no build tools or test framework
- All CSS class naming follows the existing BEM convention
- Placeholder design cards should use descriptive alt text even with placeholder images
- The PDF viewer relies on browser-native PDF rendering; fallback handles unsupported cases
- Checkpoints ensure incremental validation of visual changes

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "3.1", "3.2"] },
    { "id": 1, "tasks": ["1.2", "2.1", "2.2", "5.1"] },
    { "id": 2, "tasks": ["2.3", "2.4", "5.2"] },
    { "id": 3, "tasks": ["5.3", "6.1"] },
    { "id": 4, "tasks": ["6.2"] }
  ]
}
```
