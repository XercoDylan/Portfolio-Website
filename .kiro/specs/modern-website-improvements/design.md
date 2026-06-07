# Design Document: Modern Website Improvements

## Overview

This design addresses three improvements to the vanilla HTML/CSS/JS personal portfolio site:

1. **Modern PDF Viewer** — Replace the broken `<iframe>` PDF embed with an inline renderer powered by PDF.js loaded from CDN. The viewer initializes lazily (on viewport intersection), renders all pages vertically, handles errors gracefully, and adapts to mobile/desktop widths.

2. **Bio Layout Fix** — Restructure the About section's bio card so the profile photo and bio text sit side-by-side on desktop (≥768px) using CSS Flexbox, while stacking vertically on mobile.

3. **Data-Driven Content Management** — Introduce a `data/content.json` file containing all dynamic content (projects, designs, skills, education, bio). A Content Renderer module in `scripts/main.js` fetches this file on page load and generates the corresponding DOM sections, preserving existing BEM classes and ARIA attributes.

### Design Decisions

| Decision | Rationale |
|----------|-----------|
| PDF.js from CDN (pinned version) | No build tools in the project; CDN avoids package manager dependency while pinned version ensures reproducibility |
| IntersectionObserver for lazy init | Avoids loading the PDF.js library and rendering pages until the user actually scrolls to the Resume section |
| Single `content.json` file | Keeps content management simple for a single-page site; no database or CMS needed |
| Content Renderer as pure functions | Rendering functions accept data → return HTML strings. Easy to unit test and property test without DOM |
| Flexbox for bio layout | Simple, well-supported, doesn't require grid for a two-column layout |

---

## Architecture

```mermaid
graph TD
    subgraph "Browser"
        HTML[index.html<br/>Skeleton markup + section containers]
        CSS[styles/main.css<br/>Layout, responsive, PDF viewer styles]
        JS[scripts/main.js<br/>Navigation, cards, PDF viewer, Content Renderer]
        JSON[data/content.json<br/>All dynamic site content]
        CDN[PDF.js CDN<br/>pdf.min.js + pdf.worker.min.js]
    end

    HTML -->|loads| CSS
    HTML -->|defers| JS
    JS -->|fetches| JSON
    JS -->|lazy-loads via script tag| CDN
    JS -->|renders into| HTML
```

**Flow:**
1. Browser loads `index.html` with skeleton section containers (empty grids/placeholders).
2. `main.js` runs on DOMContentLoaded → Content Renderer fetches `data/content.json`.
3. On successful fetch, renderer populates projects, designs, skills, education, and bio sections.
4. IntersectionObserver watches the Resume section. When it enters the viewport, it injects the PDF.js `<script>` tag and initializes the viewer.
5. CSS handles responsive layout for bio card and PDF viewer container.

---

## Components and Interfaces

### 1. Content Renderer (`scripts/main.js`)

Responsible for fetching `data/content.json` and rendering all data-driven sections.

```javascript
/**
 * Fetches and parses the content JSON file.
 * @returns {Promise<Object|null>} Parsed content object, or null on failure.
 */
async function fetchContent(url = 'data/content.json', timeoutMs = 5000)

/**
 * Renders a single project entry to HTML string.
 * @param {Object} project - Project data object
 * @param {number} index - 1-based index for IDs
 * @returns {string} HTML string for a project card, or '' if invalid
 */
function renderProjectCard(project, index)

/**
 * Renders a single design entry to HTML string.
 * @param {Object} design - Design data object
 * @param {number} index - 1-based index for IDs
 * @returns {string} HTML string for a design card, or '' if invalid
 */
function renderDesignCard(design, index)

/**
 * Renders skills categories to HTML string.
 * @param {Array} skills - Array of skill category objects
 * @returns {string} HTML string for skills section content
 */
function renderSkills(skills)

/**
 * Renders education entries to HTML string.
 * @param {Array} education - Array of education entry objects
 * @returns {string} HTML string for education section content
 */
function renderEducation(education)

/**
 * Renders bio paragraphs to HTML string.
 * @param {Array} bio - Array of paragraph strings
 * @returns {string} HTML string for bio content
 */
function renderBio(bio)

/**
 * Validates a data entry has all required fields for its type.
 * @param {Object} entry - Data entry to validate
 * @param {string} type - 'project' | 'design' | 'education' | 'skill'
 * @returns {boolean} True if valid
 */
function isValidEntry(entry, type)

/**
 * Main initialization: fetch content and populate all sections.
 */
async function initContentRenderer()
```

### 2. PDF Viewer (`scripts/main.js`)

Responsible for lazy-loading PDF.js and rendering the resume inline.

```javascript
/**
 * Sets up IntersectionObserver on the Resume section.
 * When section enters viewport, loads PDF.js and renders.
 */
function initPDFViewer()

/**
 * Loads PDF.js library from CDN by injecting a script element.
 * @param {string} cdnUrl - Pinned CDN URL for pdf.min.js
 * @returns {Promise<void>} Resolves when script loads
 */
function loadPDFJSFromCDN(cdnUrl)

/**
 * Renders all pages of the PDF into the viewer container.
 * @param {string} pdfUrl - Path to the PDF file
 * @param {HTMLElement} container - DOM element to render into
 */
async function renderPDF(pdfUrl, container)
```

### 3. Bio Layout (CSS)

No JavaScript component — purely CSS changes to `.about__bio` using Flexbox.

---

## Data Models

### `data/content.json` Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["projects", "designs", "skills", "education", "bio"],
  "properties": {
    "projects": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["title", "description", "detailedDescription", "thumbnail", "thumbnailAlt", "technologies"],
        "properties": {
          "title": { "type": "string" },
          "description": { "type": "string" },
          "detailedDescription": { "type": "string" },
          "thumbnail": { "type": "string" },
          "thumbnailAlt": { "type": "string" },
          "technologies": { "type": "array", "items": { "type": "string" } },
          "links": {
            "type": "array",
            "items": {
              "type": "object",
              "required": ["label", "url"],
              "properties": {
                "label": { "type": "string" },
                "url": { "type": "string" },
                "primary": { "type": "boolean" }
              }
            }
          },
          "date": { "type": "string", "pattern": "^\\d{4}-\\d{2}$" }
        }
      }
    },
    "designs": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["title", "description", "thumbnail", "thumbnailAlt", "fullImage", "fullImageAlt", "detailedDescription"],
        "properties": {
          "title": { "type": "string" },
          "description": { "type": "string" },
          "thumbnail": { "type": "string" },
          "thumbnailAlt": { "type": "string" },
          "fullImage": { "type": "string" },
          "fullImageAlt": { "type": "string" },
          "detailedDescription": { "type": "string" }
        }
      }
    },
    "skills": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["category", "items"],
        "properties": {
          "category": { "type": "string" },
          "items": { "type": "array", "items": { "type": "string" } }
        }
      }
    },
    "education": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["school", "degree", "year"],
        "properties": {
          "school": { "type": "string" },
          "degree": { "type": "string" },
          "year": { "type": "string" }
        }
      }
    },
    "bio": {
      "type": "array",
      "items": { "type": "string" },
      "description": "Array of paragraph strings for the bio section"
    }
  }
}
```

### Example `data/content.json` (partial)

```json
{
  "bio": [
    "A passionate developer who loves building things for the web.",
    "When I'm not coding, you can find me exploring new technologies."
  ],
  "skills": [
    { "category": "Languages", "items": ["JavaScript", "TypeScript", "Python", "HTML", "CSS"] },
    { "category": "Frameworks", "items": ["React", "Node.js", "Express", "Next.js"] },
    { "category": "Tools", "items": ["Git", "VS Code", "Docker", "Figma"] }
  ],
  "education": [
    { "school": "University Name", "degree": "Bachelor of Science in Computer Science", "year": "2023" }
  ],
  "projects": [
    {
      "title": "AI Chat Dashboard",
      "description": "A real-time dashboard for monitoring AI chatbot conversations.",
      "detailedDescription": "A comprehensive real-time dashboard...",
      "thumbnail": "assets/images/projects/project-1-thumb.webp",
      "thumbnailAlt": "Screenshot of AI Chat Dashboard",
      "technologies": ["React", "TypeScript", "WebSockets", "D3.js"],
      "links": [
        { "label": "Live Demo", "url": "https://example.com/ai-chat-demo", "primary": true },
        { "label": "Source Code", "url": "https://github.com/xerco/ai-chat-dashboard", "primary": false }
      ],
      "date": "2024-03"
    }
  ],
  "designs": [
    {
      "title": "Neon Cityscape",
      "description": "A vibrant digital illustration of a futuristic city skyline.",
      "thumbnail": "assets/images/designs/design-1-thumb.webp",
      "thumbnailAlt": "Neon cityscape digital illustration",
      "fullImage": "assets/images/designs/design-1-full.webp",
      "fullImageAlt": "Full view of Neon Cityscape digital illustration",
      "detailedDescription": "This piece explores cyberpunk aesthetics..."
    }
  ]
}
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Ordered content rendering preserves count and sequence

*For any* array of valid project entries (or design entries), when the Content Renderer generates HTML, the number of rendered cards SHALL equal the number of input entries, and the titles SHALL appear in the same order as the input array.

**Validates: Requirements 3.2, 3.3**

### Property 2: Section data completeness

*For any* valid skills data (array of categories with items), education data (array of entries), or bio data (array of paragraphs), the rendered HTML SHALL contain every provided data value (category names, skill items, school names, degrees, years, and paragraph text respectively).

**Validates: Requirements 3.4, 3.5, 3.6**

### Property 3: Accessibility and BEM class preservation

*For any* valid content entry rendered by the Content Renderer, the generated HTML SHALL include the required ARIA attributes (aria-labelledby, aria-expanded, role="list" on tech lists, alt text on images) and SHALL use correct BEM class names (project-card, project-card__title, project-card__desc, project-card__tech, design-card, design-card__title, etc.).

**Validates: Requirements 3.8, 3.9**

### Property 4: Invalid entries are skipped without affecting valid entries

*For any* array of content entries where some entries are missing required fields, the Content Renderer SHALL skip invalid entries and render all valid entries. The count of rendered cards SHALL equal the count of valid entries in the input.

**Validates: Requirements 3.14**

---

## Error Handling

| Scenario | Behavior |
|----------|----------|
| `data/content.json` fetch fails (network error) | Content Renderer displays "Content could not be loaded" in each affected section container. Download button for resume remains functional. |
| `data/content.json` fetch exceeds 5s timeout | AbortController aborts the fetch. Same fallback message displayed. |
| `data/content.json` contains malformed JSON | `JSON.parse` throws. Catch block displays fallback message in all data-driven sections. |
| Individual entry missing required field | `isValidEntry()` returns false. Entry is skipped; remaining valid entries render normally. No console error shown to user. |
| PDF.js CDN fails to load | `loadPDFJSFromCDN` rejects after script `onerror`. Fallback message shown in Resume section. Download button remains visible. |
| PDF.js loads but PDF file fails to render | `pdfjsLib.getDocument()` rejects. Fallback message shown. Download button remains. |
| PDF.js + PDF load exceeds 15s | Timeout fires. Loading indicator hidden, fallback shown, download button preserved. |
| IntersectionObserver not supported | Feature detection falls back to immediate PDF load attempt on DOMContentLoaded. |

---

## Testing Strategy

### Unit Tests (Example-Based)

Unit tests cover specific scenarios, UI states, and edge cases:

- **PDF Viewer**: Loading indicator visibility during load; fallback display on timeout/error; correct scale at different viewport widths
- **Bio Layout**: Computed styles verify side-by-side at ≥768px, stacked below 768px
- **Content Renderer**: Fetch error displays fallback message; malformed JSON displays fallback; empty arrays render empty sections gracefully
- **Extensibility**: Adding a new entry to test data renders without code changes

### Property-Based Tests

Property-based testing is appropriate for the Content Renderer because it has pure rendering functions with clear input/output behavior, a wide input space (arbitrary strings, arrays of varying length), and universal properties that should hold across all valid inputs.

**Library**: [fast-check](https://github.com/dubzzz/fast-check) (JavaScript PBT library, loaded via CDN or as a dev dependency)

**Configuration**:
- Minimum 100 iterations per property test
- Each test tagged with: `Feature: modern-website-improvements, Property {N}: {property text}`

**Property tests to implement**:

1. **Property 1** — Generate random arrays of valid project/design objects. Assert rendered HTML contains exactly that many cards in correct title order.
2. **Property 2** — Generate random skills/education/bio data. Assert all values appear in rendered output.
3. **Property 3** — Generate random valid entries. Assert generated HTML contains required ARIA attributes and BEM classes.
4. **Property 4** — Generate mixed arrays (some valid, some missing fields). Assert only valid entries produce cards.

### Integration Tests

- Full page load with real `content.json` verifies end-to-end rendering
- PDF viewer initialization via IntersectionObserver with a real PDF file
- Responsive layout verification at multiple viewport widths

### Test File Location

Tests should live in a `tests/` directory at project root:
- `tests/content-renderer.test.js` — Unit + property tests for rendering functions
- `tests/pdf-viewer.test.js` — Unit tests for PDF viewer logic
- `tests/setup.js` — Test environment setup (jsdom or similar)
