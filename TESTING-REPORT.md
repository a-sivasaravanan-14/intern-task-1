# Testing and Audit Report

This report documents the actual, observed test results executed after the final code edits to `semantic-portfolio/`. No scores or behaviors have been estimated or fabricated.

## 1. W3C Nu HTML Validator

Executed against the official W3C Nu HTML Checker (`https://validator.w3.org/nu/?out=json`) via HTTPS POST (`text/html; charset=utf-8`):

| Page | Valid Response | Errors | Warnings | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `index.html` | Yes | 0 | 0 | Passed cleanly |
| `about.html` | Yes | 0 | 0 | Passed cleanly |
| `projects.html` | Yes | 0 | 0 | Passed cleanly |
| `contact.html` | Yes | 0 | 0 | Initial run flagged 4 warnings for redundant `aria-required="true"` alongside native `required`; fixed and re-verified at 0 errors, 0 warnings |

## 2. Google Chrome Lighthouse Audits

Executed with Chrome Lighthouse `13.7.0` against the local static HTTP server (`http://127.0.0.1:4173`) using headless Google Chrome (`--headless=new`):

| Page | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | TBT |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `index.html` | **100** | **100** | **100** | **100** | 1.1 s | 1.2 s | 0 | 0 ms |
| `about.html` | **100** | **100** | **100** | **100** | 0.9 s | 1.0 s | 0 | 0 ms |
| `projects.html` | **100** | **100** | **100** | **100** | 0.9 s | 0.9 s | 0 | 0 ms |
| `contact.html` | **100** | **100** | **100** | **100** | 0.9 s | 0.9 s | 0 | 0 ms |

## 3. Automated Static HTML & Landmark Audit

Executed via Python `html.parser` across all 4 HTML documents:

- `lang="en"` present on `<html>` on all 4 pages.
- Exactly 1 `<h1>` per page; zero skipped heading levels on any page (`index.html`, `about.html`, `projects.html`, `contact.html`).
- Zero duplicate `id` attributes across all 4 pages.
- Zero `<img>` elements missing `alt` attributes.
- Zero broken local asset or page links.
- Zero unlabelled `<input>` or `<textarea>` controls on `contact.html`.

## 4. Headless Chrome CDP Interactive & Responsive E2E Tests

Executed against `http://127.0.0.1:4173` using Google Chrome via Chrome DevTools Protocol (CDP):

- **Console & Runtime Cleanliness:** `0` console errors and `0` runtime exceptions across all tested pages and interactions.
- **Image Rendering:** All images on `index.html` (3), `about.html` (1), and `projects.html` (3) loaded with `complete === true` and `naturalWidth > 0`.
- **Navigation & `aria-current="page"`:** Each page marked only its own navigation link with `aria-current="page"`.
- **Responsive Overflow Check (`document.documentElement.scrollWidth <= window.innerWidth`):**
  - Desktop (`1280 x 800`): Passed (no horizontal overflow) on all 4 pages.
  - Tablet (`768 x 1024`): Passed (no horizontal overflow) on all 4 pages.
  - Mobile (`375 x 812`): Passed (no horizontal overflow) on all 4 pages.
- **Mobile Navigation Toggle (`375 x 812`):**
  - Initial `aria-expanded` = `"false"`.
  - After click: `aria-expanded` = `"true"` and `#primary-navigation` became visible (`.is-open`).
  - Pressing `Escape`: `aria-expanded` returned to `"false"` and keyboard focus returned to `.nav-toggle`.
- **Keyboard Skip Link (`1280 x 800`):**
  - Pressing `Tab` on `index.html` focused `a.skip-link` ("Skip to main content") and brought it visibly into the viewport (`top >= 0`).
- **Projects Filtering, Disclosures & Prefill (`projects.html`):**
  - Clicking `Accessibility` filter displayed 2 matching `<article>` entries and updated `#filter-status` to `"Showing 2 projects for Accessibility."`.
  - Clicking `All (3)` restored all 3 entries.
  - Clicking `<summary>` opened `<details>`.
  - Navigating via `contact.html?subject=Walkthrough%3A%20Semantic%20Documentation%20Layout` pre-populated `#contact-subject` with `"Walkthrough: Semantic Documentation Layout"`.
- **Contact Form Validation (`contact.html`):**
  - Empty submit displayed `#form-error-summary` with 4 jump links, set `aria-invalid="true"` on all 4 required inputs, and moved focus to `#form-error-summary`.
  - Valid submit hid `#form-error-summary`, reset inputs, displayed `#form-status` with `"Validation passed, Test User. Your message (\"Internship Inquiry\") passed all accessibility and input checks. Because this is a static frontend portfolio with no backend email server, no email was transmitted."`, and moved focus to `#form-status`.

## 5. Testing Limitations & Scope Notes

- **Interactive Browser Tooling Note:** The IDE `browser` subagent could not connect to an already-open Chrome profile (`DevToolsActivePort` missing because Chrome remote debugging was not active in the user session); therefore all browser DOM, keyboard, responsive, and Lighthouse checks were run directly against installed Google Chrome in headless mode via CDP and Lighthouse CLI.
- **WAVE & Screen Reader Manual Testing:** The WAVE browser extension and live manual screen-reader listening (NVDA / JAWS / VoiceOver) were not executed in this automated CLI environment. Accessibility conformance was verified programmatically via Lighthouse (axe-core checks), W3C Nu HTML Validator, and CDP focus/ARIA state assertions.
