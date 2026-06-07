# Requirements Document

## Introduction

This feature encompasses three visual and structural improvements to the existing personal website: renaming the Portfolio section to "Projects" and adding a new Graphic Designs showcase section with a similar structure, fixing layout issues in the About section (photo centering and education integration), and embedding the resume PDF inline with a download button repositioned below.

## Glossary

- **Website**: The static HTML/CSS/JS personal portfolio site at the project root
- **Projects_Section**: The existing section currently labeled "Portfolio" that displays project cards, to be renamed "Projects"
- **Graphic_Designs_Section**: A new section for showcasing graphic design work with a gallery/card layout
- **About_Section**: The existing section containing bio, photo, skills, and education subsections
- **Education_Subsection**: The education area within the About_Section that displays academic credentials
- **Resume_Section**: The existing section that provides access to the resume PDF
- **PDF_Viewer**: An embedded inline display of the resume PDF using an `<iframe>` or `<object>` element
- **Navigation**: The site header containing links to each section
- **Game_Theme**: The dark video game-inspired visual theme using CSS custom properties

## Requirements

### Requirement 1: Rename Portfolio to Projects

**User Story:** As a site visitor, I want the portfolio section to be labeled "Projects", so that the terminology clearly reflects the content being showcased.

#### Acceptance Criteria

1. THE Website SHALL display "Projects" as the section heading text in the section previously headed "Portfolio"
2. THE Navigation SHALL display "Projects" as the link text for the projects section with an href value of "#projects"
3. WHEN the "Projects" nav link is clicked, THE Website SHALL smooth-scroll to the Projects section
4. THE Website SHALL use "projects" as the HTML id attribute for the Projects section and "projects-heading" as the id for its heading element, with the section's aria-labelledby attribute referencing "projects-heading"
5. THE Website SHALL set the hero call-to-action link href attribute to "#projects"
6. THE Website SHALL display "Xerco | Projects" as the document title

### Requirement 2: Add Graphic Designs Section

**User Story:** As a site visitor, I want to browse a dedicated Graphic Designs section, so that I can view visual design work separately from software projects.

#### Acceptance Criteria

1. THE Website SHALL display a "Graphic Designs" section with an `h2` heading using the shared `section-title` class and underline styling
2. THE Graphic_Designs_Section SHALL use a card-based grid layout with the same column structure, gap spacing, and card styling as the Projects_Section
3. WHEN a graphic design card is clicked or activated via Enter or Space key, THE Graphic_Designs_Section SHALL toggle the card between collapsed and expanded states using the same expand/collapse pattern as project cards, including `aria-expanded` state management and a hidden details panel that reveals a larger image or description
4. WHEN a graphic design card is expanded, THE Graphic_Designs_Section SHALL collapse any other previously expanded card in the section so that only one card is expanded at a time
5. THE Navigation SHALL include a "Designs" link that navigates to the Graphic_Designs_Section anchor, positioned after the "Projects" link in the navigation menu
6. THE Graphic_Designs_Section SHALL appear between the Projects_Section and the Resume_Section in page order
7. WHEN the viewport width is below 768px, THE Graphic_Designs_Section SHALL display cards in a single-column layout
8. WHEN the viewport width is 768px or above, THE Graphic_Designs_Section SHALL display cards in a multi-column grid layout matching the Projects_Section responsive breakpoints (2 columns at 768px, 3 columns at 1024px)
9. THE Graphic_Designs_Section SHALL display each card with a thumbnail image that has a 16:9 aspect ratio, `loading="lazy"` attribute, and a descriptive `alt` attribute that identifies the design piece depicted
10. IF a graphic design card has keyboard focus and the Escape key is pressed while the card is expanded, THEN THE Graphic_Designs_Section SHALL collapse the card and return focus to the card element

### Requirement 3: Center About Section Photo

**User Story:** As a site visitor, I want the profile photo in the About section to appear visually centered, so that the layout looks balanced and intentional.

#### Acceptance Criteria

1. WHILE the viewport width is below 768px, THE About_Section SHALL horizontally center the profile photo within its grid container such that the left and right margins between the photo and the container edges are equal
2. WHILE the viewport width is 768px or above, THE About_Section SHALL vertically center the profile photo relative to the combined height of the adjacent bio and skills grid cells, such that the top and bottom offsets between the photo and the spanned row area are equal
3. THE About_Section SHALL preserve the profile photo border of 3px solid accent color, border-radius of 12px, and box-shadow glow effect after centering adjustments are applied
4. WHILE the viewport width is 768px or above, THE About_Section SHALL keep the profile photo in the first grid column spanning both the bio and skills rows without overlapping adjacent content

### Requirement 4: Integrate Education into About Section

**User Story:** As a site visitor, I want the Education subsection to feel like a natural part of the About section, so that the page reads as a cohesive personal overview rather than disconnected blocks.

#### Acceptance Criteria

1. THE Education_Subsection SHALL use background-color var(--color-bg-card), border-radius var(--radius-md), and the same responsive padding values as the bio and skills cards (1.25rem at viewports up to 480px, 1.5rem at base, 1.75rem between 768px–1024px, and 2rem above 1024px)
2. THE Education_Subsection SHALL NOT use grid-column spanning (grid-column: 1 / -1) and SHALL instead be placed within the content column of the About_Section grid as a sibling of the bio and skills cards
3. THE Education_Subsection SHALL use a 3px solid border-left with either var(--color-accent-primary) or var(--color-accent-secondary) to remain consistent with the accent colors used by the bio and skills cards within the About_Section
4. WHEN the viewport width is 768px or above, THE Education_Subsection SHALL be placed in grid-column 2 at a grid-row below the skills card, matching the column assignment used by the bio and skills cards
5. WHEN the viewport width is below 768px, THE Education_Subsection SHALL stack vertically in single-column layout in the same flow order as the bio and skills cards

### Requirement 5: Inline PDF Display in Resume Section

**User Story:** As a site visitor, I want to view the resume PDF directly on the page, so that I can read it without downloading or navigating away.

#### Acceptance Criteria

1. THE Resume_Section SHALL embed the resume PDF inline using a PDF_Viewer element that displays the document content on-page
2. THE PDF_Viewer SHALL occupy the full available width of the Resume_Section content area, up to a maximum width of 800px, and SHALL be horizontally centered within the section
3. THE PDF_Viewer SHALL have a minimum height of 600px to provide readable content without excessive scrolling
4. THE Resume_Section SHALL display the download button below the PDF_Viewer rather than as the primary content
5. IF the PDF fails to load in the PDF_Viewer, THEN THE Resume_Section SHALL hide the PDF_Viewer element, display a fallback message indicating that the PDF could not be displayed, and keep the download button visible and functional below the fallback message
6. THE PDF_Viewer SHALL include a visible border of 1px solid with the Game_Theme card border color and a border-radius matching the Game_Theme card radius
7. WHEN the viewport width is below 768px, THE PDF_Viewer SHALL maintain a minimum height of 400px to remain usable on smaller screens
8. THE PDF_Viewer SHALL include an accessible title attribute describing the embedded content for screen reader users
9. WHILE the PDF is loading in the PDF_Viewer, THE Resume_Section SHALL display a loading indicator within the PDF_Viewer area until the document content is rendered or a load failure is detected within 10 seconds

### Requirement 6: Responsive and Accessible Behavior

**User Story:** As a site visitor using any device or assistive technology, I want all new and modified sections to be fully responsive and accessible, so that the experience is consistent and inclusive.

#### Acceptance Criteria

1. THE Website SHALL maintain WCAG 2.1 AA compliance across all new and modified sections, verified by producing zero violations in automated accessibility scanning of color contrast (minimum 4.5:1 for normal text, 3:1 for large text and UI components), ARIA attribute usage, and semantic structure
2. THE Website SHALL produce no horizontal scrollbar at any viewport width from 320px to 2560px after all changes
3. WHEN keyboard navigation is used, THE Website SHALL provide focus indicators on all interactive elements in new and modified sections with a minimum 3px solid outline at 3:1 contrast ratio against adjacent colors, with at least 3px offset from the element edge
4. THE Website SHALL preserve the existing heading hierarchy (h2 for sections, h3 for subsections, h4 for entries) across all changes with no skipped levels
5. THE Graphic_Designs_Section SHALL support keyboard expand/collapse interaction such that Enter or Space toggles the expanded state, Escape collapses an expanded item and returns focus to the triggering element, aria-expanded reflects the current state, and only one item is expanded at a time
6. THE Website SHALL render all interactive elements in new and modified sections with a minimum touch-target size of 44×44 CSS pixels
7. WHEN the user has enabled a reduced-motion preference, THE Website SHALL disable or replace animations and transitions in new and modified sections with immediate state changes
