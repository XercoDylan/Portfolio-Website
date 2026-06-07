# Implementation Plan: Resume and Education

## Overview

This plan adds a Resume section with PDF download functionality and an Education subsection within the About section to the existing personal website. The implementation modifies `index.html`, `styles/main.css`, and `scripts/main.js`, and adds a placeholder `assets/resume.pdf` file.

## Tasks

- [x] 1. Add Resume navigation link and Resume section HTML
  - [x] 1.1 Add "Resume" link to the navigation menu
    - Add a new `<li>` with `<a href="#resume" class="nav__link">Resume</a>` to the `#nav-menu` list after the Portfolio link
    - The existing `initScrollSpy()` and `initSmoothScroll()` will automatically handle the new link
    - _Requirements: 3.1, 3.2, 3.3_

  - [x] 1.2 Add the Resume section HTML between Portfolio and Footer
    - Create `<section id="resume" class="resume" aria-labelledby="resume-heading">` after the Portfolio section closing tag, before `</main>`
    - Include `<h2 id="resume-heading" class="section-title">Resume</h2>`
    - Include `.resume__content` wrapper with introductory paragraph and download link
    - Download link: `<a href="assets/resume.pdf" download="Xerco-Resume.pdf" class="btn btn--primary resume__download" aria-label="Download resume as PDF">Download Resume (PDF)</a>`
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 2.1, 2.2, 2.3, 7.1, 7.2_

- [x] 2. Add Education subsection HTML
  - [x] 2.1 Add Education subsection inside the About section after skills
    - Create `<div class="about__education">` after `.about__skills` inside `.about__grid`
    - Include `<h3>Education</h3>` heading to maintain heading hierarchy (h2 → h3 → h4)
    - Include `.education__grid` container with at least one `<article class="education__entry">`
    - Each entry contains: `<h4 class="education__school">`, `<p class="education__degree">`, `<p class="education__year"><time datetime="YYYY">YYYY</time></p>`
    - Add placeholder education entry (e.g., "University Name", "Bachelor of Science in Computer Science", "2023")
    - Entries must be in reverse chronological order (most recent first)
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 5.1, 5.2, 5.3, 5.4, 5.5, 7.5_

- [x] 3. Add CSS styles for Resume and Education components
  - [x] 3.1 Add Resume section styles to `styles/main.css`
    - Add `.resume` section padding, max-width, margin, and text-align center
    - Add `.resume__content` max-width and centering
    - Add `.resume__intro` secondary text color, fluid font size, line-height, margin
    - Add `.resume__download` sizing with `min-width: 44px; min-height: 44px` for touch target compliance
    - Add responsive adjustments matching existing section patterns (small mobile, tablet, desktop, ultra-wide breakpoints)
    - _Requirements: 1.4, 6.1, 6.2, 6.4, 6.5, 7.3_

  - [x] 3.2 Add Education subsection styles to `styles/main.css`
    - Add `.about__education` card styles with `border-left: 3px solid var(--color-accent-tertiary)` (orange accent to differentiate from skills purple)
    - Add `.education__grid` with single-column mobile layout
    - Add `.education__entry` with padding, background, border-radius, and subtle border
    - Add `.education__school`, `.education__degree`, `.education__year` text styles
    - Add `@media (min-width: 768px)` rule for multi-column grid and `grid-column: 1 / -1` on `.about__education`
    - _Requirements: 4.4, 6.3, 6.5, 7.6_

- [x] 4. Add JavaScript for resume PDF existence check
  - [x] 4.1 Implement `initResumeDownload()` function in `scripts/main.js`
    - Add function that selects `.resume__download` link
    - Perform a `fetch()` HEAD request to the link's `href`
    - If response is not OK (e.g., 404) or fetch fails, set `downloadLink.hidden = true`
    - Call `initResumeDownload()` from the `DOMContentLoaded` event listener
    - _Requirements: 2.5, 7.4_

- [x] 5. Add placeholder resume PDF asset
  - [x] 5.1 Create a placeholder `assets/resume.pdf` file
    - Create the file so the download button remains visible during development
    - File must be under 5 MB
    - _Requirements: 2.4_

- [x] 6. Final checkpoint
  - Ensure all sections render correctly, navigation links work, scroll spy highlights the Resume link, download button functions, and education entries display in reverse chronological order. Ask the user if questions arise.

## Notes

- No property-based tests are included because the design explicitly states PBT is not applicable to this static HTML/CSS/JS feature
- The existing `initScrollSpy()` already observes all `section[id]` elements, so no scroll spy code changes are needed
- The existing `initSmoothScroll()` already handles all `.nav__link` elements, so no smooth scroll code changes are needed
- Each task references specific requirement acceptance criteria for traceability
- The orange (`--color-accent-tertiary`) border on education cards differentiates them from the purple (`--color-accent-secondary`) border on skills

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "2.1", "5.1"] },
    { "id": 1, "tasks": ["3.1", "3.2", "4.1"] }
  ]
}
```
