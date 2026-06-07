# Implementation Plan: Modern Website Improvements

## Overview

This plan implements three improvements to the vanilla HTML/CSS/JS portfolio site: a PDF.js-powered resume viewer (lazy-loaded via IntersectionObserver), a Flexbox-based side-by-side bio layout, and a data-driven Content Renderer that populates page sections from `data/content.json`. Tasks are ordered so foundational work (data file, CSS layout) comes first, followed by rendering logic, PDF viewer, and finally integration wiring.

## Tasks

- [x] 1. Create data file and update HTML skeleton
  - [x] 1.1 Create `data/content.json` with all current site content
    - Create the `data/` directory and `content.json` file
    - Populate with existing projects, designs, skills, education, and bio data extracted from `index.html`
    - Include a `$schema` comment or top-level `_schema` field referencing the JSON schema from the design document
    - Ensure all required fields per entry type are present (title, description, thumbnail, thumbnailAlt, technologies, links for projects; title, description, thumbnail, thumbnailAlt, fullImage, fullImageAlt, detailedDescription for designs; category and items for skills; school, degree, year for education; array of strings for bio)
    - _Requirements: 3.1, 3.12_

  - [x] 1.2 Update `index.html` to use skeleton containers for data-driven sections
    - Replace hardcoded project cards in `.projects__grid` with an empty container
    - Replace hardcoded design cards in `.designs__grid` with an empty container
    - Replace hardcoded skills content in `.about__skills` with a heading and empty container
    - Replace hardcoded education entries in `.about__education` with a heading and empty container
    - Replace hardcoded bio paragraphs in `.about__bio` with an empty container (keep the `<img>` tag)
    - Replace the `<iframe>` PDF embed with a `<div>` container for PDF.js canvas rendering
    - Add the PDF.js CDN `<script>` tag (pinned version) with `defer` or load it dynamically later
    - _Requirements: 1.8, 3.2, 3.3, 3.4, 3.5, 3.6_

- [x] 2. Implement bio layout fix (CSS)
  - [x] 2.1 Add Flexbox layout styles for the bio card
    - Add a flex container rule for `.about__bio` at `min-width: 768px` — photo on the left, text on the right
    - Set `gap: 1.5rem` between photo and text
    - Set photo width to a fixed value between 150px–200px with `flex-shrink: 0`
    - Let the text container fill remaining space with `flex: 1`
    - Vertically center items with `align-items: center` and switch to `align-items: flex-start` when text overflows (use `align-items: flex-start` as the safer default)
    - Maintain the dark card background and left accent border unchanged
    - _Requirements: 2.1, 2.3, 2.4, 2.5_

  - [x] 2.2 Add mobile stacking styles for the bio card
    - Ensure `.about__bio` stacks vertically below 768px (default flex-direction: column)
    - Center the photo horizontally within the card on mobile
    - _Requirements: 2.2_

- [x] 3. Checkpoint — Verify layout
  - Ensure the bio layout renders correctly at desktop and mobile widths. Ask the user if questions arise.

- [x] 4. Implement Content Renderer module
  - [x] 4.1 Implement `isValidEntry()` validation function
    - Create the function in `scripts/main.js` that accepts an entry object and a type string ('project', 'design', 'education', 'skill')
    - Return `true` only if all required fields for the type are present and non-empty
    - _Requirements: 3.14_

  - [x] 4.2 Implement `renderProjectCard()` function
    - Accept a project data object and 1-based index
    - Return an HTML string matching the existing BEM structure: `.project-card`, `.project-card__thumb`, `.project-card__content`, `.project-card__title`, `.project-card__desc`, `.project-card__tech`, `.project-card__details`
    - Include `tabindex="0"`, `aria-labelledby`, `aria-expanded="false"`, `role="list"` on tech list, proper `alt` text on thumbnail
    - Return empty string if `isValidEntry()` fails
    - _Requirements: 3.2, 3.8, 3.9, 3.10, 3.14_

  - [x] 4.3 Implement `renderDesignCard()` function
    - Accept a design data object and 1-based index
    - Return an HTML string matching BEM structure: `.design-card`, `.design-card__thumb`, `.design-card__content`, `.design-card__title`, `.design-card__desc`, `.design-card__details`, `.design-card__full-image`
    - Include `tabindex="0"`, `aria-labelledby`, `aria-expanded="false"`, proper `alt` text
    - Return empty string if `isValidEntry()` fails
    - _Requirements: 3.3, 3.8, 3.9, 3.11, 3.14_

  - [x] 4.4 Implement `renderSkills()`, `renderEducation()`, and `renderBio()` functions
    - `renderSkills(skills)`: Return HTML for all skill categories with `.skills__category`, `.skills__list`, `.skills__item` classes and `role="list"`
    - `renderEducation(education)`: Return HTML for education entries with `.education__grid`, `.education__entry`, `.education__school`, `.education__degree`, `.education__year` classes
    - `renderBio(bio)`: Return HTML string of `<p>` tags for each paragraph
    - Skip invalid entries in skills and education arrays
    - _Requirements: 3.4, 3.5, 3.6, 3.8, 3.9, 3.14_

  - [x] 4.5 Implement `fetchContent()` function with timeout and error handling
    - Use `fetch()` with an `AbortController` set to a 5-second timeout
    - Parse JSON response; return parsed object on success
    - Return `null` on network error, timeout, or JSON parse failure
    - _Requirements: 3.7, 3.13_

  - [x] 4.6 Implement `initContentRenderer()` orchestration function
    - Call `fetchContent()`
    - On success: populate projects grid, designs grid, skills container, education container, and bio container using the render functions
    - On failure (null return): insert a "Content could not be loaded" message into each affected section container
    - Re-initialize `initProjectCards()` and `initDesignCards()` after DOM injection so expand/collapse works on dynamic cards
    - _Requirements: 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.13_

  - [ ]* 4.7 Write property test: Ordered content rendering preserves count and sequence
    - **Property 1: Ordered content rendering preserves count and sequence**
    - Generate random arrays of valid project objects; assert `renderProjectCard` produces exactly that many non-empty HTML strings and titles appear in input order
    - Repeat for design entries with `renderDesignCard`
    - **Validates: Requirements 3.2, 3.3**

  - [ ]* 4.8 Write property test: Section data completeness
    - **Property 2: Section data completeness**
    - Generate random skills, education, and bio arrays; assert all provided values appear in the rendered HTML output
    - **Validates: Requirements 3.4, 3.5, 3.6**

  - [ ]* 4.9 Write property test: Accessibility and BEM class preservation
    - **Property 3: Accessibility and BEM class preservation**
    - Generate random valid project and design entries; assert rendered HTML contains required ARIA attributes (`aria-labelledby`, `aria-expanded`, `role="list"`, `alt`) and correct BEM class names
    - **Validates: Requirements 3.8, 3.9**

  - [ ]* 4.10 Write property test: Invalid entries are skipped without affecting valid entries
    - **Property 4: Invalid entries are skipped without affecting valid entries**
    - Generate mixed arrays (some valid, some missing required fields); assert only valid entries produce non-empty card HTML and invalid ones are skipped
    - **Validates: Requirements 3.14**

- [x] 5. Checkpoint — Verify Content Renderer
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. Implement PDF Viewer with PDF.js
  - [x] 6.1 Implement `loadPDFJSFromCDN()` function
    - Inject a `<script>` element with pinned PDF.js CDN URL into the document head
    - Set `pdfjsLib.GlobalWorkerOptions.workerSrc` to the matching worker CDN URL after load
    - Return a Promise that resolves on script `load` event and rejects on `error` event
    - _Requirements: 1.8_

  - [x] 6.2 Implement `renderPDF()` function
    - Use `pdfjsLib.getDocument(pdfUrl)` to load the PDF
    - Iterate through all pages sequentially, rendering each onto a `<canvas>` element appended to the container
    - Set scale based on viewport: if width < 768px, scale to fit container width; otherwise use scale 1.0
    - Wrap the container in a vertically-scrollable div with `max-width: 800px` centered on desktop
    - _Requirements: 1.5, 1.6, 1.7_

  - [x] 6.3 Implement `initPDFViewer()` with IntersectionObserver and timeout
    - Create an IntersectionObserver on the Resume section
    - When the section enters the viewport: show loading indicator, call `loadPDFJSFromCDN()` then `renderPDF()`
    - On success: hide loading indicator, display rendered pages
    - On failure or 15-second timeout: hide loading indicator, show fallback message, keep download button visible
    - Add feature detection fallback: if IntersectionObserver is unsupported, initialize immediately on DOMContentLoaded
    - _Requirements: 1.1, 1.2, 1.3, 1.4_

  - [x] 6.4 Add CSS styles for the PDF viewer container
    - Style the PDF canvas container (`.resume__pdf-container`) with vertical scroll, max-width 800px, centered
    - Style individual canvas elements for page separation
    - Ensure responsive scaling at < 768px (100% width)
    - Maintain loading indicator and fallback message styles from existing CSS
    - _Requirements: 1.5, 1.6, 1.7_

- [x] 7. Checkpoint — Verify PDF Viewer
  - Ensure all tests pass, ask the user if questions arise.

- [x] 8. Integration and final wiring
  - [x] 8.1 Wire `initContentRenderer()` and updated `initPDFViewer()` into DOMContentLoaded
    - Add `initContentRenderer()` call in the DOMContentLoaded handler (replace or augment `initResumePDF()`)
    - Replace the old `initResumePDF()` with the new `initPDFViewer()`
    - Ensure Content Renderer runs before PDF viewer so the Resume section container exists for the observer
    - _Requirements: 3.2, 3.3, 3.4, 3.5, 3.6, 1.1_

  - [ ]* 8.2 Write unit tests for error scenarios
    - Test: `fetchContent()` returns null on network failure → fallback message displayed
    - Test: Malformed JSON → fallback message in all data-driven sections
    - Test: PDF.js load failure → fallback message in Resume section with download button visible
    - Test: 15-second timeout on PDF load → same fallback behavior
    - _Requirements: 1.4, 3.7, 3.13_

- [x] 9. Final checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- The site uses no build tools — all JavaScript is vanilla ES modules loaded via `<script defer>`
- PDF.js is loaded from CDN with a pinned version (no npm install needed)
- The `data/content.json` file should be committed to the repo alongside HTML/CSS/JS

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "2.1", "2.2"] },
    { "id": 1, "tasks": ["1.2", "4.1"] },
    { "id": 2, "tasks": ["4.2", "4.3", "4.4", "4.5"] },
    { "id": 3, "tasks": ["4.6", "4.7", "4.8", "4.9", "4.10"] },
    { "id": 4, "tasks": ["6.1", "6.4"] },
    { "id": 5, "tasks": ["6.2"] },
    { "id": 6, "tasks": ["6.3"] },
    { "id": 7, "tasks": ["8.1", "8.2"] }
  ]
}
```
