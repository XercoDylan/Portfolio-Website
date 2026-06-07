# Design Document: Resume and Education

## Overview

This enhancement adds two content areas to the existing personal website: a dedicated Resume section with PDF download functionality, and an Education subsection within the About section. Both integrate seamlessly with the existing dark video game-inspired theme (Game_Theme), maintaining WCAG 2.1 AA accessibility and responsive behavior from 320px to 2560px viewports.

### Technology Stack (unchanged)

- **HTML5** with semantic elements
- **CSS3** with existing CSS Custom Properties
- **Vanilla JavaScript** (ES6+) — no new frameworks or build tools
- Static file hosting for the resume PDF

### Design Decisions

| Decision | Rationale |
|----------|-----------|
| `<a>` with `download` attribute for PDF | Native browser download behavior; no JS required for core functionality |
| Education inside existing `about__grid` | Maintains consistent About section layout and heading hierarchy |
| Resume as standalone `<section>` between Portfolio and Footer | Clear separation of concerns; gets its own nav link and scroll spy target |
| CSS-only responsive layout for education entries | Consistent with existing mobile-first approach; no JS layout logic |
| Hide download button if PDF missing (JS check) | Graceful degradation — section remains useful with intro text even without the PDF |

## Architecture

The feature extends the existing architecture without adding new files or build steps.

```mermaid
graph TD
    A[index.html] --> B[styles/main.css]
    A --> C[scripts/main.js]
    A --> D[assets/resume.pdf]

    subgraph "New Content"
        E[Resume Section]
        F[Education Subsection]
    end

    subgraph "Modified Components"
        G[Navigation - add Resume link]
        H[Scroll Spy - observe #resume]
        I[About Section - add education grid item]
    end

    A --> E
    A --> F
    C --> H
```

### File Changes

| File | Change |
|------|--------|
| `index.html` | Add Resume section, Education subsection, Resume nav link |
| `styles/main.css` | Add `.resume` and `.education` component styles |
| `scripts/main.js` | Update scroll spy; add PDF existence check |
| `assets/resume.pdf` | New static file (placeholder or actual PDF) |

## Components and Interfaces

### 1. Resume Section Component

**Responsibility:** Displays introductory text about the resume and provides a download button for the PDF.

**HTML Structure:**
```html
<section id="resume" class="resume" aria-labelledby="resume-heading">
  <h2 id="resume-heading" class="section-title">Resume</h2>
  <div class="resume__content">
    <p class="resume__intro">Download my resume to learn more about my professional experience, technical skills, and career journey.</p>
    <a href="assets/resume.pdf" download="Xerco-Resume.pdf" class="btn btn--primary resume__download" aria-label="Download resume as PDF">
      Download Resume (PDF)
    </a>
  </div>
</section>
```

**Placement:** Between `</section><!-- Portfolio -->` and `</main>`, before the Footer.

**Behavior:**
- The `download` attribute triggers browser save dialog rather than in-browser PDF viewing
- The `aria-label` provides an accessible name that includes both action ("Download") and file type ("PDF")
- If `assets/resume.pdf` does not exist (404 check), JavaScript hides the download link

### 2. Education Subsection Component

**Responsibility:** Displays academic credentials within the About section, after the skills area.

**HTML Structure:**
```html
<div class="about__education">
  <h3>Education</h3>
  <div class="education__grid">
    <article class="education__entry">
      <h4 class="education__school">University Name</h4>
      <p class="education__degree">Bachelor of Science in Computer Science</p>
      <p class="education__year"><time datetime="2023">2023</time></p>
    </article>
    <!-- Additional entries in reverse chronological order -->
  </div>
</div>
```

**Placement:** Inside `.about__grid`, after `.about__skills`.

**Semantic Structure:**
- `<h3>` maintains heading hierarchy (section `<h2>` → subsection `<h3>` → entry `<h4>`)
- `<article>` groups each entry as a self-contained unit
- `<time>` element provides machine-readable graduation year
- Entries ordered by graduation year descending (most recent first)

### 3. Navigation Update

**Change:** Add a "Resume" link to the nav menu list.

```html
<ul id="nav-menu" class="nav__menu" role="list">
  <li><a href="#home" class="nav__link">Home</a></li>
  <li><a href="#about" class="nav__link">About</a></li>
  <li><a href="#portfolio" class="nav__link">Portfolio</a></li>
  <li><a href="#resume" class="nav__link">Resume</a></li>
</ul>
```

**Behavior:**
- Smooth scroll to `#resume` on click (handled by existing `initSmoothScroll()`)
- Scroll spy highlights "Resume" link when section is in viewport (handled by existing `initScrollSpy()` since it observes all `section[id]`)

### 4. JavaScript Updates

**PDF Existence Check:**
```javascript
/**
 * Checks if the resume PDF exists and hides the download button if not.
 * Uses a HEAD request to avoid downloading the full file.
 */
function initResumeDownload() {
  const downloadLink = document.querySelector('.resume__download');
  if (!downloadLink) return;

  fetch(downloadLink.href, { method: 'HEAD' })
    .then((response) => {
      if (!response.ok) {
        downloadLink.hidden = true;
      }
    })
    .catch(() => {
      downloadLink.hidden = true;
    });
}
```

**Scroll Spy:** No code changes needed. The existing `initScrollSpy()` uses `document.querySelectorAll('section[id]')` which will automatically pick up the new `<section id="resume">`.

### CSS Component Styles

**Resume Section:**
```css
/* Resume Section */
.resume {
  padding: var(--spacing-section) 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.resume__content {
  max-width: 600px;
  margin: 0 auto;
}

.resume__intro {
  color: var(--color-text-secondary);
  font-size: clamp(1rem, 1.5vw + 0.5rem, 1.125rem);
  line-height: 1.7;
  margin-bottom: 2rem;
}

.resume__download {
  font-size: 1rem;
  padding: 1rem 2rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  min-width: 44px;
  min-height: 44px;
}
```

**Education Subsection:**
```css
/* Education Subsection */
.about__education {
  background-color: var(--color-bg-card);
  padding: 1.5rem;
  border-radius: var(--radius-md);
  border-left: 3px solid var(--color-accent-tertiary);
}

.about__education h3 {
  margin-bottom: 1.25rem;
  color: var(--color-text-heading);
}

.education__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.education__entry {
  padding: 1rem;
  background-color: var(--color-bg-secondary);
  border-radius: var(--radius-sm);
  border: 1px solid rgba(0, 212, 255, 0.1);
}

.education__school {
  color: var(--color-accent-primary);
  margin-bottom: 0.5rem;
}

.education__degree {
  color: var(--color-text-primary);
  margin-bottom: 0.25rem;
}

.education__year {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  margin-bottom: 0;
}

/* Desktop: multi-column education grid */
@media (min-width: 768px) {
  .education__grid {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  }

  .about__education {
    grid-column: 1 / -1;
  }
}
```

## Data Models

This feature uses static content embedded in HTML. No backend or database is involved.

### Resume PDF Asset

| Attribute | Constraint |
|-----------|------------|
| File path | `assets/resume.pdf` |
| File size | ≤ 5 MB |
| Download filename | `Xerco-Resume.pdf` (descriptive, contains owner name) |
| Format | PDF |

### Education Entry (conceptual)

```typescript
interface EducationEntry {
  school: string;         // Institution name
  degree: string;         // e.g., "Bachelor of Science"
  major: string;          // Field of study
  graduationYear: number; // 4-digit year (YYYY)
}
```

**Ordering constraint:** Entries are rendered in descending order by `graduationYear` (most recent first).

**Cardinality:** Minimum 1 entry, maximum 5 entries.

## Error Handling

| Scenario | Handling Strategy |
|----------|-------------------|
| Resume PDF missing (404) | JavaScript HEAD request detects missing file; hides download button; section intro text remains visible |
| Resume PDF exceeds 5 MB | Build/deploy-time validation (manual); no runtime check needed |
| JavaScript disabled | Download link remains visible and functional (it's a standard `<a>` tag); PDF availability check is skipped — link may point to a 404 but navigation still works |
| Slow network / large PDF | Browser handles download progress natively; no custom progress UI needed |
| Font fails to load | System font fallback stack ensures headings remain readable |
| Education data empty | Not possible in static HTML — content is always present as authored |

### Graceful Degradation

- **No-JS fallback:** The download link works as a standard anchor with `download` attribute. The PDF availability check is progressive enhancement only.
- **Missing PDF:** The section remains valid and visually complete without the download button. The introductory text provides context even when the button is hidden.

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Why Property-Based Testing Does Not Apply

This feature consists of static HTML content, CSS layout, and a single progressive-enhancement JavaScript check. There are no pure functions with variable input spaces, no data transformations, parsers, serializers, or algorithmic business logic that would benefit from property-based testing.

The acceptance criteria describe:
- Visual placement and styling of sections (UI rendering)
- Responsive layout at specific breakpoints (CSS)
- File download behavior (browser-native)
- Heading hierarchy and semantic structure (static HTML)
- Color contrast and keyboard accessibility (design constraints)

These are best validated through accessibility audits, responsive layout verification, and example-based functional tests rather than property-based testing.

### Descriptive Correctness Invariants

While formal property-based testing is not applicable to this UI/static-file feature, the following invariants must hold and are verified through example-based and manual testing:

### Property 1: Heading hierarchy preservation

*For any* page render, the Resume section heading level (`<h2>`) is followed by Education at `<h3>` and individual entries at `<h4>` — no heading levels are skipped.

**Validates: Requirements 2.4, 3.3**

### Property 2: Education entry ordering

*For any* set of education entries displayed on the page, they appear in strictly descending order by graduation year (most recent first).

**Validates: Requirements 3.2**

### Property 3: Download link graceful degradation

*For any* HTTP response status from the resume PDF URL that is not OK (e.g., 404), the download button is hidden while all other section content remains visible and functional.

**Validates: Requirements 1.3, 4.1**

### Property 4: Touch target minimum size

*For any* viewport width between 320px and 2560px, the download button meets the 44×44px minimum interactive target size.

**Validates: Requirements 1.4, 4.3**

### Property 5: Navigation integration

*For any* page state where the Resume section is in the viewport, the "Resume" nav link is highlighted by the scroll spy, and clicking it smooth-scrolls to the section.

**Validates: Requirements 1.1, 4.2**

## Testing Strategy

As noted in the Correctness Properties section, property-based testing does not apply to this feature. The testing strategy relies on accessibility audits, responsive layout verification, and example-based functional tests.

### Testing Approach

#### 1. Accessibility Testing
- **Tool:** axe-core or Lighthouse accessibility audit
- **Tests:**
  - Resume section has appropriate heading hierarchy (`<h2>`)
  - Download link has accessible name including action and file type
  - Download button receives visible focus indicator with ≥3:1 contrast
  - Keyboard Enter/Space activates download (native `<a>` behavior)
  - Education subsection uses semantic HTML (`<article>`, `<h3>`, `<h4>`, `<time>`)
  - All text meets 4.5:1 contrast ratio against backgrounds
  - Large text and UI components meet 3:1 contrast ratio

#### 2. Responsive Design Testing
- **Tool:** Browser DevTools responsive mode
- **Breakpoints to test:** 320px, 375px, 768px, 1024px, 1440px, 2560px
- **Tests:**
  - Resume section stacks vertically below 768px
  - Education entries stack to single column below 768px, grid above
  - Download button has minimum 44×44px touch target on mobile
  - No horizontal scrollbars at any width 320–2560px
  - No content overflow or overlapping elements

#### 3. Functional Testing (Example-Based)
- **Tests:**
  - Clicking "Resume" nav link smooth-scrolls to resume section
  - Scroll spy highlights "Resume" link when section is in viewport
  - Clicking download button triggers file save dialog
  - Download delivers file named "Xerco-Resume.pdf"
  - If PDF is missing (404), download button is hidden
  - If PDF is missing, remaining section content renders without errors
  - Education entries display in reverse chronological order
  - Each education entry shows school, degree, major, and 4-digit year

#### 4. Navigation Integration Testing
- **Tests:**
  - "Resume" link appears in navigation
  - All existing nav links (Home, About, Portfolio) still work correctly
  - Mobile hamburger menu includes "Resume" link
  - Scroll spy correctly activates/deactivates Resume link

### Test Execution

```bash
# Serve locally for testing
npx serve .

# Accessibility audit
npx lighthouse http://localhost:3000 --only-categories=accessibility --output=json

# Performance audit (ensure PDF size doesn't impact load)
npx lighthouse http://localhost:3000 --only-categories=performance --output=json
```
