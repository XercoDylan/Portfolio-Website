# Design Document: Personal Website

## Overview

A single-page personal website built with modern web technologies, featuring a dark video game-inspired aesthetic. The site serves as a professional portfolio and online presence, organized into distinct sections (Hero, About, Portfolio, Footer) connected by sticky navigation. The architecture prioritizes performance, accessibility, and responsive design across all device sizes.

### Technology Stack

- **HTML5** with semantic elements for structure and accessibility
- **CSS3** with CSS Custom Properties (variables) for theming
- **Vanilla JavaScript** (ES6+) for interactivity (hamburger menu, smooth scrolling, lazy loading)
- **No framework dependency** — keeps the site lightweight, fast-loading, and easy to maintain

### Design Decisions

| Decision | Rationale |
|----------|-----------|
| Single HTML page with sections | Simpler architecture for a personal site, fast navigation via anchor links, no routing needed |
| CSS Custom Properties for theming | Centralizes the Game_Theme colors, easy to maintain contrast ratios |
| Vanilla JS over frameworks | Minimal interactivity needs don't justify framework overhead; improves Lighthouse score |
| Mobile-first CSS approach | Ensures small screens are the baseline; desktop styles layer on top via media queries |
| Native lazy loading | `loading="lazy"` attribute is well-supported and requires no JS library |

## Architecture

The website follows a simple static architecture with no server-side rendering or build step required for the initial version.

```mermaid
graph TD
    A[index.html] --> B[styles/main.css]
    A --> C[scripts/main.js]
    A --> D[assets/images/]
    
    B --> E[CSS Custom Properties - Theme]
    B --> F[Component Styles]
    B --> G[Responsive Breakpoints]
    
    C --> H[Navigation Controller]
    C --> I[Smooth Scroll Handler]
    C --> J[Hamburger Menu Toggle]
    
    subgraph Sections
        K[Hero Section]
        L[About Section]
        M[Portfolio Section]
        N[Footer Section]
    end
    
    A --> K
    A --> L
    A --> M
    A --> N
```

### File Structure

```
/
├── index.html
├── styles/
│   └── main.css
├── scripts/
│   └── main.js
├── assets/
│   ├── images/
│   │   ├── profile.webp
│   │   └── projects/
│   │       ├── project-1-thumb.webp
│   │       └── ...
│   └── fonts/ (if custom fonts are self-hosted)
└── .kiro/
    └── specs/
        └── personal-website/
```

## Components and Interfaces

### 1. Navigation Component

**Responsibility:** Provides persistent access to all site sections; collapses to hamburger on mobile.

**HTML Structure:**
```html
<header class="nav" role="banner">
  <nav aria-label="Main navigation">
    <a href="#home" class="nav__logo">Owner Name</a>
    <button class="nav__toggle" aria-expanded="false" aria-controls="nav-menu" aria-label="Toggle navigation menu">
      <span class="nav__hamburger"></span>
    </button>
    <ul id="nav-menu" class="nav__menu" role="list">
      <li><a href="#home" class="nav__link">Home</a></li>
      <li><a href="#about" class="nav__link">About</a></li>
      <li><a href="#portfolio" class="nav__link">Portfolio</a></li>
    </ul>
  </nav>
</header>
```

**Behavior:**
- Sticky positioning via `position: sticky; top: 0`
- Hamburger toggle at viewport widths < 768px
- Smooth scroll to target section on link click
- Active link highlight based on scroll position

### 2. Hero Section Component

**Responsibility:** Introduces the owner with name, tagline, and call-to-action.

**HTML Structure:**
```html
<section id="home" class="hero" aria-labelledby="hero-heading">
  <div class="hero__content">
    <h1 id="hero-heading" class="hero__name">Owner Name</h1>
    <p class="hero__tagline">Professional Title / Tagline</p>
    <p class="hero__intro">Brief introduction text...</p>
    <a href="#portfolio" class="hero__cta btn btn--primary">View My Work</a>
  </div>
</section>
```

### 3. About Section Component

**Responsibility:** Displays biography, profile photo, and categorized skills.

**HTML Structure:**
```html
<section id="about" class="about" aria-labelledby="about-heading">
  <h2 id="about-heading" class="section-title">About Me</h2>
  <div class="about__grid">
    <img src="assets/images/profile.webp" alt="Photo of [Owner Name]" class="about__photo" loading="lazy">
    <div class="about__bio">
      <p>Biography text...</p>
    </div>
    <div class="about__skills">
      <h3>Skills</h3>
      <div class="skills__category">
        <h4>Category Name</h4>
        <ul class="skills__list" role="list">
          <li class="skills__item">Skill 1</li>
          <li class="skills__item">Skill 2</li>
        </ul>
      </div>
    </div>
  </div>
</section>
```

### 4. Portfolio Section Component

**Responsibility:** Displays project cards in reverse chronological order with expand/detail capability.

**HTML Structure:**
```html
<section id="portfolio" class="portfolio" aria-labelledby="portfolio-heading">
  <h2 id="portfolio-heading" class="section-title">Portfolio</h2>
  <div class="portfolio__grid">
    <article class="project-card" tabindex="0" aria-labelledby="project-1-title">
      <img src="assets/images/projects/project-1-thumb.webp" alt="Screenshot of Project 1" class="project-card__thumb" loading="lazy">
      <div class="project-card__content">
        <h3 id="project-1-title" class="project-card__title">Project Title</h3>
        <p class="project-card__desc">Short description...</p>
        <ul class="project-card__tech" aria-label="Technologies used">
          <li>Tech 1</li>
          <li>Tech 2</li>
        </ul>
      </div>
    </article>
  </div>
</section>
```

**Interaction:** Clicking a project card reveals a detail panel (or modal) with full description and links to live demo/source code.

### 5. Footer Component

**Responsibility:** Social links and copyright notice.

**HTML Structure:**
```html
<footer class="footer" role="contentinfo">
  <nav aria-label="Social media links">
    <ul class="footer__socials" role="list">
      <li><a href="https://github.com/owner" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">GitHub</a></li>
      <li><a href="https://linkedin.com/in/owner" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">LinkedIn</a></li>
    </ul>
  </nav>
  <p class="footer__copyright">&copy; <span id="current-year"></span> Owner Name. All rights reserved.</p>
</footer>
```

### JavaScript Module Interface

```javascript
// scripts/main.js

/**
 * Initializes the navigation hamburger menu toggle.
 * Manages aria-expanded state and menu visibility.
 */
function initNavigation() { /* ... */ }

/**
 * Enables smooth scrolling for all anchor links.
 * Closes mobile menu after navigation.
 */
function initSmoothScroll() { /* ... */ }

/**
 * Highlights the active navigation link based on current scroll position.
 * Uses IntersectionObserver for performance.
 */
function initScrollSpy() { /* ... */ }

/**
 * Sets the current year in the footer copyright notice.
 */
function setCurrentYear() { /* ... */ }

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSmoothScroll();
  initScrollSpy();
  setCurrentYear();
});
```

## Data Models

This is a static website with no backend or database. Content is embedded directly in HTML. However, the portfolio data can be conceptualized as follows for maintainability:

### Project Data Structure (conceptual)

```typescript
interface Project {
  id: string;
  title: string;
  shortDescription: string;   // Displayed on the card
  fullDescription: string;    // Displayed in detail view
  thumbnailUrl: string;       // Path to thumbnail image (WebP, ≤500KB)
  technologies: string[];     // Array of technology names
  liveUrl?: string;           // Optional link to live demo
  sourceUrl?: string;         // Optional link to source code
  dateCompleted: string;      // ISO date string for ordering
}
```

### Theme Configuration (CSS Custom Properties)

```css
:root {
  /* Primary dark backgrounds */
  --color-bg-primary: #0a0a0f;
  --color-bg-secondary: #1a1a2e;
  --color-bg-card: #16213e;
  
  /* Accent colors (video game inspired) */
  --color-accent-primary: #00d4ff;    /* Cyan glow */
  --color-accent-secondary: #7b2ff7;  /* Purple */
  --color-accent-tertiary: #ff6b35;   /* Orange highlight */
  
  /* Text colors */
  --color-text-primary: #e0e0e0;
  --color-text-secondary: #a0a0b0;
  --color-text-heading: #ffffff;
  
  /* Typography */
  --font-heading: 'Press Start 2P', 'Courier New', monospace;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-size-base: 16px;
  
  /* Spacing */
  --spacing-section: 6rem;
  --spacing-component: 2rem;
  
  /* Breakpoints (used in media queries) */
  /* Mobile: < 768px */
  /* Tablet: 768px - 1024px */
  /* Desktop: > 1024px */
}
```

## Error Handling

Since this is a static website with no backend, error handling is minimal but covers these scenarios:

| Scenario | Handling Strategy |
|----------|-------------------|
| Image fails to load | CSS fallback background color on image containers; `alt` text provides context |
| JavaScript disabled | Site remains fully navigable via standard anchor links; hamburger menu defaults to expanded on mobile via `<noscript>` styles |
| Font fails to load | System font fallback stack ensures readable text |
| External social link unavailable | `target="_blank"` with `rel="noopener noreferrer"` — visitor sees target site's error page; no site-side handling needed |
| Viewport too narrow (< 320px) | CSS `min-width` ensures content doesn't collapse below usable size |

### Graceful Degradation

- **No-JS fallback:** Navigation links work as standard anchor jumps. The hamburger menu is styled visible by default at mobile widths; JavaScript adds the toggle behavior.
- **Slow connection:** Critical CSS for above-the-fold content is inlined or loaded first. Images use `loading="lazy"` to defer off-screen assets.
- **Unsupported browser:** CSS features use progressive enhancement. Flexbox/Grid with fallbacks where needed.

## Correctness Properties

### Property 1: Theme Contrast Compliance

All text and interactive elements rendered on the Website maintain a minimum color contrast ratio of 4.5:1 for normal text and 3:1 for large text and UI components against their backgrounds, ensuring WCAG 2.1 AA conformance regardless of which section the content appears in.

**Validates: Requirements 1.5, 7.1**

### Property 2: Responsive Layout Integrity

For any viewport width W where 320px ≤ W ≤ 2560px, the Website renders without horizontal scrollbars, without content overflow beyond the viewport edges, and without overlapping elements. When W < 768px, all content sections stack vertically in a single column.

**Validates: Requirements 6.1, 6.2**

### Property 3: Navigation Consistency

For any scroll position on the page, the Navigation component remains visible at the top of the viewport. For any Navigation link clicked, the corresponding section's heading scrolls into the visible viewport area. The set of Navigation links always contains exactly: Home, About, and Portfolio.

**Validates: Requirements 3.1, 3.2, 3.3**

### Property 4: Portfolio Ordering Invariant

The Portfolio_Section always displays project cards in reverse chronological order by their completion date. For any two adjacent project cards A and B where A appears before B visually, A.dateCompleted ≥ B.dateCompleted.

**Validates: Requirements 5.3**

### Property 5: Image Performance Budget

For any image file served by the Website, its file size does not exceed 500 kilobytes. All images below the initial viewport use lazy loading such that they are not requested until the user scrolls near them.

**Validates: Requirements 8.2, 8.3**

### Property 6: Accessibility Completeness

Every informative image has a non-empty alt attribute of no more than 150 characters. Every decorative image has an empty alt attribute. Every interactive element has an accessible name exposed to assistive technologies and is reachable via keyboard navigation in logical reading order.

**Validates: Requirements 7.2, 7.3, 7.5**

## Testing Strategy

### Why Property-Based Testing Does Not Apply

This feature is a static personal website focused on UI rendering, layout, visual theming, and accessibility compliance. The acceptance criteria describe:
- Visual appearance (colors, fonts, theme)
- Layout behavior at specific breakpoints
- Content rendering (displaying sections and cards)
- Standards compliance (WCAG, Lighthouse scores)
- Performance metrics

There are no pure functions with variable input spaces, no data transformations, no parsers/serializers, and no business logic that would benefit from property-based testing. The appropriate testing strategies are visual/snapshot tests, accessibility audits, and example-based tests at known breakpoints.

### Testing Approach

#### 1. Accessibility Testing
- **Tool:** axe-core or Lighthouse accessibility audit
- **Coverage:** WCAG 2.1 AA conformance for all content (Requirement 7.1)
- **Tests:**
  - All images have descriptive `alt` text (Requirement 7.2)
  - All interactive elements have visible focus indicators (Requirement 7.3)
  - Semantic HTML structure is valid (Requirement 7.4)
  - Color contrast ratios meet AA standards (Requirement 1.4)

#### 2. Responsive Design Testing
- **Tool:** Browser DevTools responsive mode or Playwright viewport tests
- **Breakpoints to test:** 320px, 375px, 768px, 1024px, 1440px, 2560px
- **Tests:**
  - Content stacks vertically below 768px (Requirement 6.2)
  - Navigation collapses to hamburger below 768px (Requirement 3.4)
  - Font sizes remain ≥ 16px on all viewports (Requirement 6.3)
  - Layout renders correctly across full range (Requirement 6.1)

#### 3. Performance Testing
- **Tool:** Lighthouse CI
- **Tests:**
  - Desktop performance score ≥ 90 (Requirement 8.1)
  - Images below viewport use `loading="lazy"` (Requirement 8.2)
  - No image exceeds 500KB (Requirement 8.3)
  - Landing page renders within 3 seconds (Requirement 2.3)

#### 4. Functional Testing (Example-Based)
- **Tool:** Manual testing or Playwright/Cypress for automation
- **Tests:**
  - Navigation links scroll to correct sections (Requirement 3.2)
  - Navigation remains sticky on scroll (Requirement 3.3)
  - Hamburger menu toggles correctly and updates `aria-expanded` (Requirement 3.4)
  - Call-to-action button navigates to portfolio (Requirement 2.2)
  - Project cards display title, description, thumbnail, and technologies (Requirement 5.1)
  - Clicking a project card shows full details with links (Requirement 5.2)
  - Projects display in reverse chronological order (Requirement 5.3)
  - Social links open in new tab (Requirement 9.2)
  - Copyright notice shows current year (Requirement 9.3)

#### 5. Visual Regression Testing
- **Tool:** Percy or Playwright screenshot comparison
- **Coverage:** Each section at desktop and mobile breakpoints
- **Purpose:** Catch unintended visual changes to the Game_Theme styling

### Test Execution

Tests should be runnable via:
```bash
# Accessibility audit
npx lighthouse http://localhost:8080 --only-categories=accessibility --output=json

# Performance audit
npx lighthouse http://localhost:8080 --only-categories=performance --output=json

# Serve locally for testing
npx serve .
```
