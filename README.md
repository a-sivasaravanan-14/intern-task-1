# Semantic Personal Portfolio Website

A multi-page personal portfolio template built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, designed to demonstrate semantic HTML5 architecture, WCAG 2.2 AA accessibility practices, targeted ARIA implementation, responsive design, and technical SEO optimization.

> **Placeholder Content Policy:** All personal details (name `Jordan Taylor`, `hello@example.com`, `+1 (555) 010-0199`, educational placeholders, and sample project entries) are editable placeholders. No personal achievements, degrees, or external repository URLs have been fabricated.

## Reference Material

- Reference tutorial: [Semantic HTML Tags | HTML5 Semantic Elements Tutorial (`kX3TfdUqpuU`)](https://www.youtube.com/watch?v=kX3TfdUqpuU) (Dave Gray).
- Note: The video stream itself could not be watched directly in this environment; standard semantic HTML5 concepts covered by the tutorial (single `<h1>` per page, sequential headings, `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`/`<figcaption>`, `<details>`/`<summary>`, `<time>`, minimizing generic `<div>` tags, and W3C validation) were verified and applied alongside all assignment requirements.

## Project Structure

```text
semantic-portfolio/
├── index.html                   # Home page (hero, profile figure, skills, featured projects)
├── about.html                   # About page (intro, education, skills, interests, achievements)
├── projects.html                # Projects page (independent <article> entries, filter bar, disclosures)
├── contact.html                 # Contact page (accessible validated form, <address>, demo notice)
├── css/
│   └── style.css                # Design tokens (CSS variables), responsive layouts, WCAG focus styles
├── js/
│   └── script.js                # Mobile nav toggle, project filters, subject prefill, form validation
├── assets/
│   └── images/
│       ├── favicon.svg
│       ├── profile-placeholder.svg
│       ├── project-semantic-docs.svg
│       ├── project-a11y-form.svg
│       └── project-task-board.svg
├── README.md                    # Project setup and overview
├── REQUIREMENTS-CHECKLIST.md    # Requirement-by-requirement verification table
└── TESTING-REPORT.md            # Observed W3C, headless Chrome E2E, and Lighthouse audit results
```

## Setup & Local Preview

No build tools, package managers, or frameworks are required.

1. Open a terminal inside the `semantic-portfolio/` directory.
2. Start any static HTTP server (recommended so query-string prefill and relative paths behave identically to production hosting):

   ```powershell
   python -m http.server 4173 --bind 127.0.0.1
   ```

   Or with Node.js:

   ```powershell
   npx serve .
   ```

3. Open `http://127.0.0.1:4173/index.html` in your browser.

## Customizing Placeholder Content

1. **Identity & Contact Info:** Replace `Jordan Taylor`, `hello@example.com`, `+1 (555) 010-0199`, and `City, Country` across `index.html`, `about.html`, `projects.html`, and `contact.html`.
2. **Profile & Project Visuals:** Replace the SVGs in `assets/images/` with optimized images and update their `alt`, `width`, `height`, and `<figcaption>` descriptions.
3. **Education, Achievements & Project Links:** Update the placeholder timeline items in `about.html` and add your verified GitHub/live demo links in `projects.html`.
4. **Contact Form Backend:** `contact.html` runs purely in the browser and explicitly informs visitors that no email is transmitted. To accept real submissions, connect `#contact-form` in `js/script.js` to an API endpoint or form backend before deploying.

## Quality & Audit Summary

- **W3C Nu HTML Validator:** `0` errors and `0` warnings across all 4 HTML pages.
- **Google Chrome Lighthouse (13.7.0):** `100` Performance, `100` Accessibility, `100` Best Practices, and `100` SEO on all 4 pages.
- **Interactive Browser Checks (Headless Chrome CDP):** `0` console errors, `0` broken images, `0` horizontal overflow at `1280px`, `768px`, and `375px`, verified skip link, Escape-dismissible mobile menu, project filters, and accessible contact form validation.

See [REQUIREMENTS-CHECKLIST.md](REQUIREMENTS-CHECKLIST.md) and [TESTING-REPORT.md](TESTING-REPORT.md) for full details.
