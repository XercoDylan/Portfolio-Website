# Requirements Document

## Introduction

This feature set introduces three improvements to the personal portfolio website: a reliable modern PDF viewer for the Resume section (replacing the broken iframe approach), a side-by-side layout for the bio photo and text in the About section, and a data-driven content management system using a JSON data file to dynamically populate page sections via JavaScript.

## Glossary

- **PDF_Viewer**: The JavaScript-based component (using PDF.js) that renders the resume PDF inline within the Resume section of the page.
- **Content_Renderer**: The JavaScript module responsible for reading the JSON data file and dynamically generating HTML content for page sections.
- **Data_File**: A JSON file (`data/content.json`) containing all dynamic site content including projects, designs, education, skills, and bio information.
- **About_Section**: The page section displaying the profile photo, bio text, skills, and education information.
- **Resume_Section**: The page section displaying the inline PDF resume and download button.
- **Site**: The static personal portfolio website built with vanilla HTML, CSS, and JavaScript.

## Requirements

### Requirement 1: Modern PDF Viewer

**User Story:** As a site visitor, I want to view the resume PDF rendered inline on the page, so that I can read it without relying on the browser's native PDF iframe support.

#### Acceptance Criteria

1. WHEN the Resume section scrolls into the browser viewport, THE PDF_Viewer SHALL initialize PDF.js and begin rendering the resume PDF document inline within the Resume section container.
2. WHILE the PDF document is loading, THE PDF_Viewer SHALL display a visible loading indicator (text or spinner) within the viewer area that remains shown until rendering completes or an error occurs.
3. WHEN the PDF document has loaded successfully, THE PDF_Viewer SHALL hide the loading indicator and display the rendered pages.
4. IF the PDF document fails to load or PDF.js fails to initialize within 15 seconds, THEN THE PDF_Viewer SHALL hide the loading indicator, display a fallback message informing the visitor the PDF could not be rendered, and keep the download button visible and functional.
5. THE PDF_Viewer SHALL render all pages of the PDF document sequentially in a single vertically-scrollable container, maintaining page order from first to last.
6. WHEN the viewport width is less than 768px, THE PDF_Viewer SHALL scale the rendered PDF to fit 100% of the available container width.
7. WHEN the viewport width is 768px or greater, THE PDF_Viewer SHALL render the PDF at a scale of 1.0 (100% of the PDF's native page size) within a container with a maximum width of 800px, centered horizontally.
8. THE Site SHALL load the PDF.js library from a CDN using a pinned version number in the script URL without requiring a build step or package manager.

### Requirement 2: Bio Layout — Photo and Text Side-by-Side

**User Story:** As a site visitor on a desktop device, I want the bio text displayed to the right of the profile photo, so that the About section uses horizontal space effectively.

#### Acceptance Criteria

1. WHEN the viewport width is 768px or greater, THE About_Section SHALL position the bio text to the right of the profile photo in a horizontal layout within the bio card, with a minimum gap of 1.5rem between the photo and the text.
2. WHEN the viewport width is less than 768px, THE About_Section SHALL stack the profile photo above the bio text vertically, with the photo centered horizontally within the bio card.
3. WHILE the bio card is displayed at viewport widths of 768px or greater, THE About_Section SHALL vertically center the photo and text relative to each other when the text height is less than or equal to the photo height, and top-align them when the text height exceeds the photo height.
4. THE About_Section SHALL maintain the dark card background color and left accent border on the bio card across all viewport widths.
5. WHEN the viewport width is 768px or greater, THE About_Section SHALL render the profile photo at a fixed width between 150px and 200px within the bio card, while the bio text fills the remaining horizontal space.

### Requirement 3: Data-Driven Content Management

**User Story:** As the site owner, I want page content populated from a JSON data file, so that I can update projects, designs, skills, education, and bio information by editing a data file rather than HTML markup.

#### Acceptance Criteria

1. THE Data_File SHALL contain structured entries for projects, designs, skills, education, and bio text, where each entry includes all fields necessary to reproduce the corresponding HTML section (e.g., title, description, image path, technologies list, and links for projects; title, description, thumbnail path, full image path for designs; category name and items list for skills; school name, degree, and year for education; paragraph text for bio).
2. WHEN the page loads, THE Content_Renderer SHALL fetch the Data_File and dynamically generate HTML for the projects section, rendering entries in the order they appear in the Data_File array.
3. WHEN the page loads, THE Content_Renderer SHALL fetch the Data_File and dynamically generate HTML for the designs section, rendering entries in the order they appear in the Data_File array.
4. WHEN the page loads, THE Content_Renderer SHALL fetch the Data_File and dynamically generate HTML for the skills section.
5. WHEN the page loads, THE Content_Renderer SHALL fetch the Data_File and dynamically generate HTML for the education section.
6. WHEN the page loads, THE Content_Renderer SHALL fetch the Data_File and dynamically populate the bio text in the About section.
7. IF the Data_File fails to load or does not return a response within 5 seconds, THEN THE Content_Renderer SHALL display a non-technical text message (e.g., "Content could not be loaded") in place of the affected section's dynamic content.
8. THE Content_Renderer SHALL preserve all existing accessibility attributes (aria-labels, aria-expanded, roles, alt text patterns, tabindex) when generating HTML from data, matching the attributes present in the equivalent static HTML markup.
9. THE Content_Renderer SHALL maintain the existing BEM class naming conventions when generating HTML elements.
10. WHEN a new project entry is added to the Data_File, THE Content_Renderer SHALL render it without requiring changes to HTML or JavaScript files.
11. WHEN a new design entry is added to the Data_File, THE Content_Renderer SHALL render it without requiring changes to HTML or JavaScript files.
12. THE Data_File SHALL use a documented JSON schema, provided as a schema file or comments within the Data_File, so the site owner understands the expected structure and required fields for each content type.
13. IF the Data_File contains malformed JSON that cannot be parsed, THEN THE Content_Renderer SHALL display a non-technical text message in place of all data-driven sections indicating content is unavailable.
14. IF a Data_File entry is missing a required field, THEN THE Content_Renderer SHALL skip that entry and render the remaining valid entries in the section.
