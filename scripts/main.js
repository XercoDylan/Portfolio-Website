// scripts/main.js

/**
 * Initializes the navigation hamburger menu toggle.
 * Manages aria-expanded state and menu visibility.
 */
function initNavigation() {
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');

  if (!toggle || !menu) return;

  // Toggle menu open/close on button click
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('nav__menu--open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menu.classList.contains('nav__menu--open')) return;
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      menu.classList.remove('nav__menu--open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('nav__menu--open')) {
      menu.classList.remove('nav__menu--open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}

/**
 * Enables smooth scrolling for all anchor links.
 * Closes mobile menu after navigation.
 */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav__link');
  const menu = document.querySelector('.nav__menu');
  const toggle = document.querySelector('.nav__toggle');

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });

      // Close mobile menu if open
      if (menu && menu.classList.contains('nav__menu--open')) {
        menu.classList.remove('nav__menu--open');
        if (toggle) {
          toggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Also handle the hero CTA and any other anchor links
  const ctaLink = document.querySelector('.hero__cta');
  if (ctaLink) {
    ctaLink.addEventListener('click', (e) => {
      const href = ctaLink.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

/**
 * Highlights the active navigation link based on current scroll position.
 * Uses IntersectionObserver for performance.
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = entry.target.getAttribute('id');

          navLinks.forEach((link) => {
            if (link.getAttribute('href') === `#${activeId}`) {
              link.classList.add('nav__link--active');
            } else {
              link.classList.remove('nav__link--active');
            }
          });
        }
      });
    },
    {
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * Sets the current year in the footer copyright notice.
 */
function setCurrentYear() {
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/**
 * Initializes project card expand/collapse interactions.
 * Handles click, Enter key to expand, and Escape key to dismiss.
 * Manages aria-expanded state and focus for accessibility.
 */
function initProjectCards() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach((card) => {
    const details = card.querySelector('.project-card__details');
    if (!details) return;

    function expandCard() {
      // Collapse any other open card first
      cards.forEach((other) => {
        if (other !== card && other.getAttribute('aria-expanded') === 'true') {
          collapseCard(other);
        }
      });

      card.setAttribute('aria-expanded', 'true');
      details.removeAttribute('hidden');

      // Move focus to the details section for accessibility
      details.setAttribute('tabindex', '-1');
      details.focus();
    }

    function collapse() {
      card.setAttribute('aria-expanded', 'false');
      details.setAttribute('hidden', '');
      details.removeAttribute('tabindex');
    }

    // Click handler — toggle expand/collapse
    card.addEventListener('click', (e) => {
      // Don't toggle if the user clicked a link inside details
      if (e.target.closest('.project-card__details a')) return;

      const isExpanded = card.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        collapse();
      } else {
        expandCard();
      }
    });

    // Keyboard handler on the card
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        // Don't trigger if focus is on a link inside details
        if (e.target.closest('.project-card__details a')) return;
        e.preventDefault();
        const isExpanded = card.getAttribute('aria-expanded') === 'true';
        if (isExpanded) {
          collapse();
        } else {
          expandCard();
        }
      }

      if (e.key === 'Escape') {
        const isExpanded = card.getAttribute('aria-expanded') === 'true';
        if (isExpanded) {
          collapse();
          card.focus();
        }
      }
    });
  });

  // Helper to collapse a specific card (used when expanding another)
  function collapseCard(card) {
    const details = card.querySelector('.project-card__details');
    if (details) {
      card.setAttribute('aria-expanded', 'false');
      details.setAttribute('hidden', '');
      details.removeAttribute('tabindex');
    }
  }
}

/**
 * Initializes design card expand/collapse interactions.
 * Handles click, Enter/Space to expand, and Escape to collapse.
 * Only one card expanded at a time within the section.
 * Manages aria-expanded state and hidden attribute for accessibility.
 */
function initDesignCards() {
  const cards = document.querySelectorAll('.design-card');

  cards.forEach((card) => {
    const details = card.querySelector('.design-card__details');
    if (!details) return;

    function expandCard() {
      // Collapse any other open card first
      cards.forEach((other) => {
        if (other !== card && other.getAttribute('aria-expanded') === 'true') {
          collapseCard(other);
        }
      });

      card.setAttribute('aria-expanded', 'true');
      details.removeAttribute('hidden');
    }

    function collapse() {
      card.setAttribute('aria-expanded', 'false');
      details.setAttribute('hidden', '');
    }

    // Click handler — toggle expand/collapse
    card.addEventListener('click', (e) => {
      // Don't toggle if the user clicked a link inside details
      if (e.target.closest('.design-card__details a')) return;

      const isExpanded = card.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        collapse();
      } else {
        expandCard();
      }
    });

    // Keyboard handler on the card
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        // Don't trigger if focus is on a link inside details
        if (e.target.closest('.design-card__details a')) return;
        e.preventDefault();
        const isExpanded = card.getAttribute('aria-expanded') === 'true';
        if (isExpanded) {
          collapse();
        } else {
          expandCard();
        }
      }

      if (e.key === 'Escape') {
        const isExpanded = card.getAttribute('aria-expanded') === 'true';
        if (isExpanded) {
          collapse();
          card.focus();
        }
      }
    });
  });

  // Helper to collapse a specific card (used when expanding another)
  function collapseCard(card) {
    const details = card.querySelector('.design-card__details');
    if (details) {
      card.setAttribute('aria-expanded', 'false');
      details.setAttribute('hidden', '');
    }
  }
}

/**
 * Loads the PDF.js library from CDN by injecting a script element into the document head.
 * Since PDF.js 4.x uses ES modules (.mjs), this injects a <script type="module"> tag
 * and uses dynamic import() to load and expose the library.
 * Sets pdfjsLib.GlobalWorkerOptions.workerSrc to the matching worker CDN URL after load.
 * @param {string} cdnUrl - Pinned CDN URL for pdf.min.mjs
 * @returns {Promise<void>} Resolves when the library loads and workerSrc is configured; rejects on error.
 */
async function loadPDFJSFromCDN(cdnUrl = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs') {
  const workerUrl = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs';

  // Dynamic import() works from regular scripts in all modern browsers
  const pdfjs = await import(cdnUrl);
  window.pdfjsLib = pdfjs;
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
}

/**
 * Renders all pages of the PDF into the viewer container.
 * Loads the PDF using pdfjsLib.getDocument(), iterates through pages sequentially,
 * and renders each onto a <canvas> element appended to the container.
 * Scale is viewport-responsive: fits container width on mobile (<768px),
 * uses scale 1.0 on desktop (≥768px).
 * @param {string} pdfUrl - Path to the PDF file
 * @param {HTMLElement} container - DOM element to render canvases into
 */
async function renderPDF(pdfUrl, container) {
  const loadingTask = pdfjsLib.getDocument(pdfUrl);
  const pdf = await loadingTask.promise;

  const totalPages = pdf.numPages;

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    const page = await pdf.getPage(pageNum);

    // Determine scale based on viewport width
    const defaultViewport = page.getViewport({ scale: 1 });
    const containerWidth = container.clientWidth;
    let scale;

    if (window.innerWidth < 768) {
      scale = containerWidth / defaultViewport.width;
    } else {
      scale = 1.0;
    }

    const viewport = page.getViewport({ scale });

    // Create canvas element for this page
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    container.appendChild(canvas);

    // Render the page onto the canvas
    await page.render({
      canvasContext: context,
      viewport: viewport,
    }).promise;
  }
}

/**
 * Initializes the PDF viewer using IntersectionObserver for lazy loading.
 * When the Resume section enters the viewport, loads PDF.js from CDN and
 * renders the resume PDF inline. Implements a 15-second timeout for the
 * entire load+render operation. Falls back to immediate initialization
 * if IntersectionObserver is not supported.
 */
function initPDFViewer() {
  const section = document.getElementById('resume');
  const loading = document.querySelector('.resume__loading');
  const container = document.querySelector('.resume__pdf-container');
  const fallback = document.querySelector('.resume__fallback');

  if (!section || !container) return;

  /**
   * Loads PDF.js and renders the PDF with a 15-second timeout.
   * On success: hides loading, displays rendered pages.
   * On failure or timeout: hides loading, shows fallback message.
   */
  function loadAndRender() {
    // Show loading indicator
    if (loading) loading.hidden = false;

    let timedOut = false;

    // 15-second timeout for the entire load+render operation
    const timeoutId = setTimeout(() => {
      timedOut = true;
      if (loading) loading.hidden = true;
      if (fallback) fallback.hidden = false;
    }, 15000);

    loadPDFJSFromCDN()
      .then(() => renderPDF('assets/resume.pdf', container))
      .then(() => {
        if (timedOut) return;
        clearTimeout(timeoutId);
        if (loading) loading.hidden = true;
      })
      .catch((err) => {
        console.error('PDF viewer error:', err);
        if (timedOut) return;
        clearTimeout(timeoutId);
        if (loading) loading.hidden = true;
        if (fallback) fallback.hidden = false;
      });
  }

  // Feature detection: use IntersectionObserver if available, otherwise load immediately
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          loadAndRender();
        }
      });
    });

    observer.observe(section);
  } else {
    // Fallback for browsers without IntersectionObserver support
    loadAndRender();
  }
}

/**
 * Renders a single design entry to HTML string.
 * @param {Object} design - Design data object
 * @param {number} index - 1-based index for IDs
 * @returns {string} HTML string for a design card, or '' if invalid
 */
function renderDesignCard(design, index) {
  if (!isValidEntry(design, 'design')) return '';

  return `<article class="design-card">
  <img class="design-card__thumb" src="${design.thumbnail}" alt="${design.thumbnailAlt}" loading="lazy">
</article>`;
}

/**
 * Renders a single project entry to an HTML string.
 * @param {Object} project - Project data object
 * @param {number} index - 1-based index for unique IDs
 * @returns {string} HTML string for a project card, or '' if invalid
 */
function renderProjectCard(project, index) {
  if (!isValidEntry(project, 'project')) return '';

  const titleId = `project-title-${index}`;

  const techItems = project.technologies
    .map((tech) => `<li>${tech}</li>`)
    .join('');

  let linksHtml = '';
  if (Array.isArray(project.links) && project.links.length > 0) {
    const linkItems = project.links
      .map((link) => {
        const btnClass = link.primary ? 'btn btn--primary' : 'btn btn--secondary';
        return `<a href="${link.url}" class="project-card__link ${btnClass}" target="_blank" rel="noopener noreferrer">${link.label}</a>`;
      })
      .join('');
    linksHtml = `<div class="project-card__details-links">${linkItems}</div>`;
  }

  return `<article class="project-card" tabindex="0" aria-labelledby="${titleId}" aria-expanded="false">
  <img class="project-card__thumb" src="${project.thumbnail}" alt="${project.thumbnailAlt}" loading="lazy" width="400" height="225">
  <div class="project-card__content">
    <h3 class="project-card__title" id="${titleId}">${project.title}</h3>
    <p class="project-card__desc">${project.description}</p>
    <ul class="project-card__tech" role="list">${techItems}</ul>
  </div>
  <div class="project-card__details" hidden>
    <p class="project-card__details-desc">${project.detailedDescription}</p>
    ${linksHtml}
  </div>
</article>`;
}

/**
 * Validates a data entry has all required fields for its type.
 * String fields must be non-empty strings, array fields must be non-empty arrays.
 * @param {Object} entry - Data entry to validate
 * @param {string} type - 'project' | 'design' | 'education' | 'skill'
 * @returns {boolean} True if valid
 */
function isValidEntry(entry, type) {
  if (!entry || typeof entry !== 'object') return false;

  const requiredFields = {
    project: {
      strings: ['title', 'description', 'detailedDescription', 'thumbnail', 'thumbnailAlt'],
      arrays: ['technologies']
    },
    design: {
      strings: ['title', 'description', 'thumbnail', 'thumbnailAlt', 'fullImage', 'fullImageAlt', 'detailedDescription'],
      arrays: []
    },
    education: {
      strings: ['school', 'degree', 'year'],
      arrays: []
    },
    skill: {
      strings: ['category'],
      arrays: ['items']
    }
  };

  const fields = requiredFields[type];
  if (!fields) return false;

  for (const field of fields.strings) {
    if (typeof entry[field] !== 'string' || entry[field].trim() === '') {
      return false;
    }
  }

  for (const field of fields.arrays) {
    if (!Array.isArray(entry[field]) || entry[field].length === 0) {
      return false;
    }
  }

  return true;
}

/**
 * Fetches and parses the content JSON file.
 * Uses an AbortController to enforce a timeout.
 * @param {string} url - Path to the JSON content file
 * @param {number} timeoutMs - Timeout in milliseconds before aborting the fetch
 * @returns {Promise<Object|null>} Parsed content object, or null on failure.
 */
async function fetchContent(url = 'data/content.json', timeoutMs = 5000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    const data = await response.json();
    clearTimeout(timeoutId);
    return data;
  } catch (e) {
    clearTimeout(timeoutId);
    return null;
  }
}

/**
 * Renders skills categories to HTML string.
 * Each category gets a heading and a list of skill items.
 * Invalid entries (missing category or items) are skipped.
 * @param {Array} skills - Array of skill category objects { category, items }
 * @returns {string} HTML string for skills section content
 */
function renderSkills(skills) {
  if (!Array.isArray(skills)) return '';

  return skills
    .filter(entry => isValidEntry(entry, 'skill'))
    .map(skill => {
      const items = skill.items
        .map(item => `<span class="skills__item">${item}</span>`)
        .join('');

      return `<div class="skills__category">
      <h4>${skill.category}</h4>
      <div class="skills__list" role="list">${items}</div>
    </div>`;
    })
    .join('');
}

/**
 * Renders education entries to HTML string.
 * Invalid entries (missing school, degree, or year) are skipped.
 * @param {Array} education - Array of education entry objects { school, degree, year }
 * @returns {string} HTML string for education section content
 */
function renderEducation(education) {
  if (!Array.isArray(education)) return '';

  const entries = education
    .filter(entry => isValidEntry(entry, 'education'))
    .map(entry => {
      return `<div class="education__entry">
      <h4 class="education__school">${entry.school}</h4>
      <p class="education__degree">${entry.degree}</p>
      <p class="education__year">${entry.year}</p>
    </div>`;
    })
    .join('');

  return `<div class="education__grid">${entries}</div>`;
}

/**
 * Renders bio paragraphs to HTML string.
 * Each string in the array becomes a <p> tag.
 * @param {Array} bio - Array of paragraph strings
 * @returns {string} HTML string for bio content
 */
function renderBio(bio) {
  if (!Array.isArray(bio)) return '';

  return bio
    .filter(paragraph => typeof paragraph === 'string' && paragraph.trim() !== '')
    .map(paragraph => `<p>${paragraph}</p>`)
    .join('');
}

/**
 * Main content renderer orchestration.
 * Fetches data/content.json and populates all data-driven sections.
 * On failure, displays a fallback message in each affected container.
 * Re-initializes card interactions after DOM injection.
 */
async function initContentRenderer() {
  const projectsGrid = document.querySelector('.projects__grid');
  const designsGrid = document.querySelector('.designs__grid');
  const skillsContainer = document.querySelector('.skills__container');
  const educationContainer = document.querySelector('.education__container');
  const bioContainer = document.querySelector('.about__bio_sub');

  const data = await fetchContent();

  if (!data) {
    const fallbackMessage = '<p class="content-error">Content could not be loaded</p>';
    if (projectsGrid) projectsGrid.innerHTML = fallbackMessage;
    if (designsGrid) designsGrid.innerHTML = fallbackMessage;
    if (skillsContainer) skillsContainer.innerHTML = fallbackMessage;
    if (educationContainer) educationContainer.innerHTML = fallbackMessage;
    if (bioContainer) bioContainer.innerHTML = fallbackMessage;
    return;
  }

  // Populate projects grid
  if (projectsGrid && Array.isArray(data.projects)) {
    projectsGrid.innerHTML = data.projects
      .map((project, i) => renderProjectCard(project, i + 1))
      .join('');
  }

  // Populate designs grid
  if (designsGrid && Array.isArray(data.designs)) {
    designsGrid.innerHTML = data.designs
      .map((design, i) => renderDesignCard(design, i + 1))
      .join('');
  }

  // Populate skills container
  if (skillsContainer && Array.isArray(data.skills)) {
    skillsContainer.innerHTML = renderSkills(data.skills);
  }

  // Populate education container
  if (educationContainer && Array.isArray(data.education)) {
    educationContainer.innerHTML = renderEducation(data.education);
  }

  // Populate bio container
  if (bioContainer && Array.isArray(data.bio)) {
    bioContainer.innerHTML = renderBio(data.bio);
  }

  // Re-initialize card interactions after dynamic DOM injection
  initProjectCards();
  initDesignCards();
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSmoothScroll();
  initScrollSpy();
  setCurrentYear();
  initContentRenderer();
  initPDFViewer();
});
