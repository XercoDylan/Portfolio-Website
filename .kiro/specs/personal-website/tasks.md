# Implementation Plan: Personal Website

## Overview

Build a single-page personal website with a dark video game-inspired theme using vanilla HTML, CSS, and JavaScript. Implementation follows a mobile-first approach, starting with project structure and theming, then building each section incrementally, and finishing with interactivity and performance optimization.

## Tasks

- [x] 1. Set up project structure and theme foundation
  - [x] 1.1 Create project file structure and base HTML document
    - Create `index.html` with HTML5 boilerplate, semantic structure, and linked stylesheet/script
    - Create `styles/main.css` with CSS reset and custom property definitions for the Game_Theme (colors, fonts, spacing, breakpoints)
    - Create `scripts/main.js` with DOMContentLoaded listener and empty initialization functions
    - Create `assets/images/` and `assets/images/projects/` directories with placeholder files
    - _Requirements: 1.1, 1.2, 1.3, 1.4_

  - [x] 1.2 Implement base typography and dark theme styles
    - Define global styles: dark background (`--color-bg-primary`), text colors, font stacks (monospace/pixel for headings, sans-serif for body)
    - Set base font size to 16px minimum, apply responsive typography scaling
    - Ensure all text/background color combinations meet WCAG 2.1 AA contrast ratios (4.5:1 normal text, 3:1 large text)
    - Add CSS for vibrant accent colors on interactive elements (links, buttons, focus states)
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 6.3, 7.1_

- [x] 2. Implement Navigation component
  - [x] 2.1 Build navigation HTML structure and desktop styles
    - Add `<header>` with `role="banner"`, `<nav>` with `aria-label="Main navigation"`
    - Add logo/name link, navigation links (Home, About, Portfolio), and hamburger toggle button with `aria-expanded`, `aria-controls`, and `aria-label`
    - Style navigation with sticky positioning (`position: sticky; top: 0`), dark theme background, and accent-colored links
    - Style visible focus indicators on all navigation interactive elements
    - _Requirements: 3.1, 3.3, 7.1, 7.3_

  - [x] 2.2 Implement responsive hamburger menu for mobile
    - Add CSS to collapse navigation into hamburger icon at viewport widths < 768px
    - Style the hamburger icon with three-line animated toggle
    - Style the expanded mobile menu as a full-width dropdown or overlay
    - Ensure menu is accessible: proper aria attributes toggle, focus trapping within open menu
    - _Requirements: 3.4, 6.2, 7.3_

  - [x] 2.3 Implement navigation JavaScript functionality
    - Write `initNavigation()` to toggle hamburger menu open/close and update `aria-expanded`
    - Write `initSmoothScroll()` to enable smooth scrolling on anchor link clicks and close mobile menu after navigation
    - Write `initScrollSpy()` using IntersectionObserver to highlight active navigation link based on scroll position
    - _Requirements: 3.2, 3.3, 3.4_

- [x] 3. Checkpoint - Verify navigation works
  - Ensure all tests pass, ask the user if questions arise.

- [x] 4. Implement Hero Section
  - [x] 4.1 Build Hero Section HTML and styles
    - Add `<section id="home">` with `aria-labelledby="hero-heading"`
    - Include owner name `<h1>`, tagline `<p>`, brief intro `<p>`, and CTA button linking to `#portfolio`
    - Style with Game_Theme: large heading with pixel/monospace font, accent-colored CTA button, dark background
    - Ensure CTA button has visible focus indicator and meets contrast requirements
    - Make Hero responsive: full viewport height on desktop, scaled appropriately on mobile
    - _Requirements: 2.1, 2.2, 1.1, 1.2, 1.3, 7.3_

- [x] 5. Implement About Section
  - [x] 5.1 Build About Section HTML and styles
    - Add `<section id="about">` with `aria-labelledby="about-heading"`
    - Include section heading, profile photo with descriptive `alt` text and `loading="lazy"`, biography text, and skills list with categories
    - Style with CSS Grid/Flexbox layout: photo, bio, and skills arranged in responsive grid
    - Apply Game_Theme styling: dark card backgrounds, accent borders, skill badges
    - Ensure layout stacks vertically in single column below 768px
    - _Requirements: 4.1, 4.2, 4.3, 6.2, 7.2, 8.2_

- [x] 6. Implement Portfolio Section
  - [x] 6.1 Build Portfolio Section with project cards
    - Add `<section id="portfolio">` with `aria-labelledby="portfolio-heading"`
    - Create project card `<article>` elements with: thumbnail image (`loading="lazy"`), title, short description, and technology list
    - Order project cards in reverse chronological order
    - Style cards with Game_Theme: dark card background, accent borders/glows, hover effects
    - Make cards keyboard-focusable with `tabindex="0"` and visible focus indicators
    - _Requirements: 5.1, 5.3, 7.2, 7.3, 8.2_

  - [x] 6.2 Implement project card detail/expand interaction
    - Add full project details (longer description, live demo link, source code link) as expandable content or modal
    - Write JavaScript to handle card click/Enter key to reveal project details
    - Ensure detail view is keyboard accessible and can be dismissed
    - Style detail view consistent with Game_Theme
    - _Requirements: 5.2, 7.3_

- [x] 7. Checkpoint - Verify all sections render correctly
  - Ensure all tests pass, ask the user if questions arise.

- [x] 8. Implement Footer and Social Links
  - [x] 8.1 Build Footer HTML and styles
    - Add `<footer>` with `role="contentinfo"`, `<nav>` with `aria-label="Social media links"`
    - Add social media links with `target="_blank"`, `rel="noopener noreferrer"`, and descriptive `aria-label` attributes
    - Add copyright notice with `<span id="current-year">` placeholder
    - Write `setCurrentYear()` function to dynamically insert current year
    - Style with Game_Theme: subtle background, accent-colored social link icons/text
    - _Requirements: 9.1, 9.2, 9.3, 7.2_

- [x] 9. Implement responsive design and accessibility polish
  - [x] 9.1 Add responsive breakpoint styles
    - Add media queries for tablet (768px–1024px) and desktop (>1024px) using mobile-first approach
    - Ensure all content adapts from 320px to 2560px without horizontal overflow
    - Verify font sizes remain ≥ 16px across all breakpoints
    - Test grid/flexbox layouts at each breakpoint for proper stacking and spacing
    - _Requirements: 6.1, 6.2, 6.3_

  - [x] 9.2 Add accessibility enhancements and no-JS fallbacks
    - Verify all images have appropriate `alt` attributes (descriptive for informative, empty for decorative)
    - Add `<noscript>` styles to ensure hamburger menu is visible/expanded when JS is disabled
    - Verify semantic HTML structure: proper heading hierarchy, landmark regions, list roles
    - Ensure all interactive elements are reachable via keyboard in logical tab order
    - Add skip-to-content link for keyboard users
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

- [x] 10. Performance optimization
  - [x] 10.1 Optimize images and loading performance
    - Ensure all images use WebP format and are under 500KB each
    - Verify all below-the-fold images have `loading="lazy"` attribute
    - Add `width` and `height` attributes to images to prevent layout shift
    - Inline critical CSS or ensure above-the-fold styles load first
    - Minimize render-blocking resources (defer JS, optimize CSS delivery)
    - _Requirements: 8.1, 8.2, 8.3, 2.3_

- [x] 11. Final checkpoint - Ensure everything works end-to-end
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- No property-based tests are included because this is a static website with no pure functions or data transformations that would benefit from PBT
- Testing should focus on accessibility audits (axe-core/Lighthouse), responsive layout checks, and performance scoring
- All content is hardcoded in HTML; no build step or framework is required
- Images should be optimized to WebP format before adding to the project
- The site should be testable by serving locally with `npx serve .`

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2"] },
    { "id": 2, "tasks": ["2.1", "4.1", "5.1"] },
    { "id": 3, "tasks": ["2.2", "6.1", "8.1"] },
    { "id": 4, "tasks": ["2.3", "6.2"] },
    { "id": 5, "tasks": ["9.1", "9.2"] },
    { "id": 6, "tasks": ["10.1"] }
  ]
}
```
