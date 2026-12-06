# GLASSORA — Architectural Glass Solutions Website

A static architectural portfolio and brand website for **GLASSORA**, built with **HTML5**, **CSS3**, and **Vanilla JavaScript** without external frameworks or build tools. The site pairs a **Midnight Blue** (`#182635` / `#101d2b`) and **Porcelain White** (`#f3f4f5`) editorial design system with interactive service filtering, a horizontal project showcase, and an accessible multi-image preview modal.

---

## 1. Project Overview

GLASSORA presents architectural glass installations across four core disciplines—glass railings, shower enclosures, glass partitions, and specialised glass works. The codebase is organized cleanly into three core source files (`index.html`, `style.css`, and `script.js`) so that every layout, style token, and interactive behaviour remains lightweight, fast, and easy to maintain.

---

## 2. Problem Statement

Architectural and interior design brands often face a trade-off on the web: either relying on heavy template frameworks and decorative visual effects (such as full-screen blur, particle backgrounds, or bloated JavaScript bundles) that degrade performance and readability, or building plain static pages that lack editorial polish and interactive project exploration.

This project addresses that gap by delivering a responsive, accessible, framework-free portfolio website that feels like an art-directed architectural brand while remaining cleanly structured and easy to explain or extend.

---

## 3. Project Objectives

- Build a complete multi-section brand and portfolio website using **HTML5**, **CSS3**, and **Vanilla JavaScript** only.
- Establish a consistent **Midnight Blue & Porcelain White** visual system with strong contrast between light and dark sections.
- Maintain clear typographic hierarchy using **Manrope** (headings) and **DM Sans** (body text).
- Connect service categories directly to a filterable **20-project** architectural reference gallery.
- Provide an accessible multi-image project preview modal with keyboard, thumbnail, and arrow controls.
- Ensure smooth responsiveness across desktop, tablet, and mobile viewports with zero horizontal overflow.
- Keep all DOM manipulation safe, readable, and free of third-party JavaScript dependencies.

---

## 4. Technologies Used & Their Purpose

| Technology | File / Source | Purpose in This Project |
| :--- | :--- | :--- |
| **HTML5** | `index.html` | Defines semantic document structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), accessibility attributes (`role`, `aria-*`, `inert`), and content hooks (`id`, `data-*`). |
| **CSS3** | `style.css` | Implements the design system via CSS custom properties (`:root`), Flexbox and CSS Grid layouts, fluid sizing (`clamp()`), `aspect-ratio` image framing, `@media` responsive breakpoints, touch-device rules, and `prefers-reduced-motion` support. |
| **Vanilla JavaScript (ES6+)** | `script.js` | Powers all client-side interactivity inside a strict-mode IIFE (`"use strict"`): loading screen dismissal, scroll progress, active navigation tracking, dual custom cursor, full-screen menu previews, dynamic gallery rendering and filtering, modal image navigation, focus trapping, scroll reveals, and contact configuration. |
| **Google Fonts** | `fonts.googleapis.com` | Loads **DM Sans** (`400`–`700`) and **Manrope** (`400`–`800`) via `<link>` with `preconnect` and `display=swap`. |
| **Unsplash Images** | `images.unsplash.com` | Supplies representative architectural glass reference photography for Studio, Services, Menu Previews, Gallery cards, and Project Modal views. |

> **Note:** This is a purely client-side static website. It does **not** use React, Vue, Bootstrap, Tailwind, a backend server, a database, user authentication, or a CMS.

### External Font & Image References

- **Google Fonts (`index.html`):**
  - Preconnect origins: `https://fonts.googleapis.com` and `https://fonts.gstatic.com`
  - Font stylesheet (`DM Sans` & `Manrope`): `https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap`
- **Unsplash Architectural Photography (`images.unsplash.com`):**
  - `photo-1600607687939-ce8a6c25118c` — Studio feature image (`index.html`), menu preview default (`style.css`), and gallery/menu references (`script.js`)
  - `photo-1600566753086-00f18fb6b3ea` — Railings service image (`index.html`), menu services preview, and railings projects (`script.js`)
  - `photo-1620626011761-996317b8d101` — Shower enclosures service image (`index.html`) and shower projects (`script.js`)
  - `photo-1497366754035-f200968a6e72` — Glass partitions service image (`index.html`) and partition projects (`script.js`)
  - `photo-1600210492486-724fe5c67fb0` — Specialised glass works service image (`index.html`), menu previews, and special works projects (`script.js`)
  - `photo-1600607687920-4e2a09cf159d` — Menu projects preview and gallery/modal references (`script.js`)
  - `photo-1600566753190-17f0baa2a6c3`, `photo-1600607687644-c7171b42498f`, `photo-1600210491369-e753d80a41f3`, `photo-1600566752355-35792bedcfea`, `photo-1629079447777-1e605162dc8d`, `photo-1497366811353-6870744d04b2`, `photo-1497366216548-37526070297c` — Additional multi-angle gallery and modal references (`script.js`)

> **Visual Reference Disclaimer:** All architectural photographs used in this project are **representative visual references** sourced from Unsplash for design demonstration purposes. They do **not** represent verified GLASSORA client installations, completed commercial builds, or real customer projects.

---

## 5. Website Features

- **Loading Screen (`#siteLoader`):** Branded intro overlay with a `2000ms` safety fallback timeout so users never get stuck.
- **Scroll Progress Indicator (`#scrollProgress`):** Top `2px` progress bar synced to document scroll depth via `requestAnimationFrame`.
- **Sticky Compact Header (`#siteHeader`):** Transitions to a compact `#101d2b` header after scrolling past `40px` and highlights the currently viewed section link.
- **Full-Screen Navigation Overlay (`#menuOverlay`):** Responsive dialog menu with live hover/focus image previews (`menuPreviews`) and focus trapping.
- **Dual Custom Cursor (`.cursor-dot`, `.cursor-ring`):** Smooth `requestAnimationFrame`-interpolated ring on fine-pointer mouse devices, adapting color (`cursor-on-light`) between dark and light sections and automatically disabled on touch devices.
- **Scroll Reveal Animations (`.reveal`):** Uses `IntersectionObserver` to reveal elements once as they enter the viewport (skipped cleanly when `prefers-reduced-motion: reduce` is active).
- **Service-to-Gallery Filtering:** Clicking any of the four service rows or its `EXPLORE PROJECTS` button filters the Work gallery to that category and scrolls smoothly to `#projects`.
- **Interactive Project Gallery (`#galleryTrack`):** Displays 20 architectural reference projects (`5` per category, `3` images each) in a horizontal snap-scrolling track with category filters, dynamic counts, live status text (`#galleryStatus`), and `←` / `→` scroll controls with boundary `disabled` states.
- **Project Preview Modal (`#projectOverlay`):** Opens any project by its unique ID (`r1`–`x5`), displaying its category, title, description, image counter (`01 / 03`), previous/next buttons, and 3 clickable thumbnails, with `Escape`, `ArrowLeft`, `ArrowRight`, and `Tab` focus-trap support.
- **Safe Contact Placeholders (`#contact`):** Supports Instagram, WhatsApp, and Phone links via `contactDetails` in `script.js`; unconfigured links are marked `aria-disabled="true"` and display a polite inline status notice instead of opening broken tabs.
- **Automatic Copyright Year (`#currentYear`):** Populates the current year dynamically via `new Date().getFullYear()`.

---

## 6. Explanation of the Website Sections

1. **Header (`#siteHeader`) & Full-Screen Menu (`#menuOverlay`):**
   Contains the `GLASSORA.` brand mark, 6 desktop navigation links (`Home`, `Studio`, `Services`, `Work`, `About`, `Contact`), and a mobile/tablet toggle button (`#menuToggle`) visible at `<= 820px`. Opening the overlay reveals numbered links (`01`–`06`) paired with a live image preview panel (`.menu-preview`) on tablets/desktops.
2. **Hero Section (`#home`):**
   Dark (`#182635`) full-viewport opening section (`100svh`, `min-height: 640px`, `max-height: 940px`) featuring the `ARCHITECTURAL GLASS SOLUTIONS` eyebrow, main heading (`"The art of seeing through."`), concise introduction, circular `"EXPLORE OUR WORK"` CTA linking to `#projects`, side note (`01 / 06`), and bottom value bar (`PRECISION · SIMPLICITY · TIMELESS DESIGN`).
3. **Studio Section (`#studio`):**
   Porcelain white (`#f3f4f5`) two-column introduction (`"Space deserves to breathe."`) explaining GLASSORA's balance of function and design, linking to `#about`, and showcasing a `16 / 9` architectural interior photograph with a solid `#101d2b` caption bar.
4. **Services Section (`#services`):**
   Deep midnight (`#101d2b`) section listing four numbered services:
   - `01` **Railings & Handrails** (`railings`)
   - `02` **Shower Enclosures** (`showers`)
   - `03` **Glass Doors & Partitions** (`partitions`)
   - `04` **Specialised Glass Works** (`special`)
   Each row includes a description, `16 / 10` image, and interactive `EXPLORE PROJECTS` trigger.
5. **Work / Project Gallery (`#projects`):**
   Porcelain white portfolio showcase featuring filter buttons (`All works 20`, `Railings 05`, `Showers 05`, `Partitions 05`, `Special works 05`), previous/next track buttons (`#galleryPrev`, `#galleryNext`), horizontally scrollable project cards rendered by JavaScript into `#galleryTrack`, a live `#galleryStatus` counter, and a visual-reference disclaimer (`VISUAL REFERENCES · REPRESENTATIVE ARCHITECTURAL IMAGERY`).
6. **About Section (`#about`):**
   Midnight blue (`#182635`) editorial section (`"Less barrier. More possibility."`) presenting GLASSORA's design philosophy and three core pillars: `01 Clarity`, `02 Precision`, and `03 Purpose`.
7. **Contact Section (`#contact`):**
   Deep midnight (`#101d2b`) section (`"Let's make room for ideas."`) with three contact cards (`Instagram`, `WhatsApp`, `Phone`), an inline `#contactStatus` live region for user feedback, and a `"BACK TO TOP ↑"` link.
8. **Footer (`footer.site-footer`):**
   Dark footer (`#0b1621`) with the `GLASSORA.` brand mark, tagline, `"BACK TO THE TOP ↑"` anchor, and dynamic copyright notice (`© <year> GLASSORA`).
9. **Project Preview Modal (`#projectOverlay`):**
   Overlay dialog (`role="dialog"`, `aria-modal="true"`) containing the project category, title (`#projectTitle`), description (`#projectDescription`), main image stage (`#projectMainImage`) with `←`/`→` buttons (`#modalPrevImage`, `#modalNextImage`) and counter (`#projectImageCounter`), and 3 image thumbnail buttons (`#projectThumbs`).

---

## 7. Explanation of the Interactive Features

- **Loading Screen (`hideLoader`):** Checks `document.readyState === "complete"`; otherwise listens once for `window.load` and sets a `2000ms` timeout fallback. Adds `.is-hidden` and removes `#siteLoader` after `650ms`.
- **Scroll State & Active Section (`updateScrollState`, `resolveActiveSection`):** Throttled with `window.requestAnimationFrame`. Calculates scroll percentage for `#scrollProgress span`, toggles `.scrolled` on `#siteHeader` when `scrollY > 40`, and updates `.active` on both `.desktop-nav .nav-link` and `.menu-link` based on section `offsetTop` and bottom-of-page detection.
- **Dual Custom Cursor:** Enabled only when `(hover: hover) and (pointer: fine)` matches. Moves `.cursor-dot` directly using GPU-composited `translate3d`, smoothly eases `.cursor-ring` inside `animateRing()` (canceling `requestAnimationFrame` once settled within `0.15px`), and refreshes `.cursor-on-light` and `.cursor-hover` on pointer movement, scrolling, and overlay transitions via `document.elementFromPoint(targetX, targetY)`.
- **Menu & Modal Focus Management (`openMenu`, `closeMenu`, `openProject`, `closeProject`, `trapFocus`):** Saves `document.activeElement` before opening, toggles `aria-hidden` and `inert`, locks body scroll (`.menu-open` / `.modal-open`), traps `Tab`/`Shift+Tab` inside the active dialog, and restores focus with `{ preventScroll: true }` when closed via close button, backdrop click, or `Escape` (menu anchor navigation skips focus restoration so scrolling isn't pulled back to `#menuToggle`).
- **Gallery Rendering & Controls (`renderGallery`, `scrollGallery`, `updateGalleryControlStates`):** Builds project cards safely using `document.createElement`, `textContent`, and `DocumentFragment` (zero `innerHTML`), attaches delegated `click` and `Enter`/`Space` keyboard handlers on `#galleryTrack`, calculates horizontal step distance dynamically using card width + computed CSS `gap`, and updates `#galleryPrev`/`#galleryNext` `disabled` states on render, scroll, and `requestAnimationFrame`-throttled window resize.
- **Modal Image Navigation (`displayProjectImage`):** Wraps image indices modulo `project.images.length`, updates `#projectMainImage` (`src` and `alt`), updates `#projectImageCounter` (`01 / 03`), syncs `.active` and `aria-pressed` on `.modal-thumb` buttons, and listens for `#modalPrevImage`, `#modalNextImage`, delegated thumbnail clicks, and global `ArrowLeft`/`ArrowRight` keys while open.
- **Contact Link Configuration (`configureContactLink`):** Reads `contactDetails` (`instagram`, `whatsapp`, `phone`) at the bottom of `script.js`. When populated, activates links (stripping non-digits for `https://wa.me/...` and adding `target="_blank" rel="noopener noreferrer"` on external URLs). When empty, marks cards `.contact-unavailable` + `aria-disabled="true"` and updates `#contactStatus` on click.

---

## 8. How HTML, CSS, and JavaScript Work Together (Beginner-Friendly Guide)

Think of the three files as **Structure**, **Appearance**, and **Behaviour**:

1. **HTML (`index.html`) is the blueprint and content.**
   It defines every section, heading, button, and placeholder container on the page—such as `<div id="galleryTrack"></div>` for the portfolio cards and `<div id="projectOverlay">` for the preview modal. HTML also provides `data-*` attributes (like `data-filter="railings"` and `data-preview="studio"`) so JavaScript knows what each button or link represents.
2. **CSS (`style.css`) controls layout, colours, typography, and visual states.**
   It reads the HTML structure and styles it using variables like `--midnight` and `--porcelain`. It also defines **state classes**—such as `.open` (making `#menuOverlay` or `#projectOverlay` visible), `.active` (highlighting the selected filter button or nav link), and `.is-visible` (fading `.reveal` elements in). By themselves, those classes sit unused until JavaScript toggles them.
3. **JavaScript (`script.js`) connects user actions to those HTML elements and CSS classes.**
   - *Example 1 — Filtering the Gallery:* When you click a service row or filter button (`Railings`), JavaScript reads its `data-filter` value, filters the `projects` array in `script.js`, builds new `.project-card` elements in memory, inserts them into `#galleryTrack`, and toggles `.active` on the clicked button so CSS styles it in Midnight Blue.
   - *Example 2 — Opening a Project Modal:* When you click a card, JavaScript reads `card.dataset.projectId`, looks up that exact project in `projects`, updates `#projectTitle`, `#projectDescription`, and `#projectMainImage`, and adds the `.open` class to `#projectOverlay` so CSS transitions the modal onto the screen.

---

## 9. Project Folder Structure

```text
mywebsite/
├── index.html                # Semantic HTML5 markup, sections, navigation, contact placeholders, and modal structure
├── style.css                 # Complete CSS3 design system, palette variables, layout rules, and responsive media queries
├── script.js                 # Vanilla JS interactions, project data (20 items), gallery/modal logic, and accessibility helpers
├── README.md                 # Technical project documentation and local setup guide
└── PROJECT_PRESENTATION.md   # Beginner-friendly project explanation and viva preparation guide
```

---

## 10. How to Run the Website Locally Using VS Code & Live Server

1. **Open the project folder in VS Code:**
   - Launch Visual Studio Code.
   - Click **File → Open Folder...** and select the `mywebsite` folder.
2. **Install the Live Server extension (if not already installed):**
   - Open the Extensions panel (`Ctrl + Shift + X` on Windows/Linux, `Cmd + Shift + X` on macOS).
   - Search for **Live Server** (by **Ritwick Dey**) and click **Install**.
3. **Launch the local development server:**
   - Open `index.html` in VS Code.
   - Click **Go Live** in the bottom-right status bar (or right-click `index.html` in the Explorer and choose **Open with Live Server**).
   - Your default browser will open the site at a local address such as `http://127.0.0.1:5500/index.html`.
4. **Optional — Configure Real Contact Links:**
   - Open `script.js` and locate the `contactDetails` object near the bottom:
     ```js
     const contactDetails = {
       instagram: "https://www.instagram.com/yourhandle",
       whatsapp: "919876543210",
       phone: "+919876543210"
     };
     ```
   - Save the file; Live Server will automatically reload the page with active Instagram, WhatsApp, and `tel:` phone links.
5. **Demonstrating the Project During Evaluation:**
   - **Desktop walkthrough (`1440px` / `1280px`):** Observe the loading screen, top scroll progress bar, sticky compact header, and dual custom cursor adapting between dark and light sections.
   - **Service-to-Gallery flow:** Scroll to `02 / WHAT WE DO`, click any service row (for example, *Shower Enclosures*), and verify the page scrolls to `03 / SELECTED WORK` with the gallery filtered to that category.
   - **Gallery & Modal controls:** Test all five filter buttons, use the `←` / `→` gallery buttons, click any project card to open the modal, cycle through all 3 images using thumbnails, modal arrows, or keyboard `ArrowLeft` / `ArrowRight`, and press `Escape` to close and return focus.
   - **Contact & Responsive views:** Click an unconfigured contact card to show the polite inline status notice, then resize DevTools to Tablet (`768px`) and Mobile (`390px` / `360px`) to demonstrate the full-screen menu overlay with image previews and responsive layouts.

---

## 11. Responsive Design Details

The stylesheet uses fluid CSS values (`clamp()`, percentage widths, `aspect-ratio`, and CSS Grid) combined with three targeted breakpoints and two capability queries:

- **Desktop (`> 1050px`):** Full horizontal `.desktop-nav`, centered `1080px` hero layout with `.hero-side-note`, 2-column Studio/About/Contact grids, 4-column `.service-row`, 3-card `.gallery-track` view (`calc((100% - 48px) / 3)`), and 2-column `.project-modal`.
- **Laptop / Tablet (`<= 1050px`):** Tightens `--side-space` to `5vw`, hides `.hero-side-note` to prevent overlap with `.circle-link`, narrows service thumbnails (`240px`), and switches `.gallery-track` to 2 cards per view (`calc((100% - 20px) / 2)`).
- **Small Tablet (`<= 820px`):** Hides `.desktop-nav` and displays `#menuToggle`, stacks Studio/About/Contact layouts to 1 column, reduces Studio top padding (`24px`), stacks `.project-modal` vertically (`16 / 10` image stage capped at `46vh`), and adjusts `.menu-content` proportions.
- **Mobile & Small Mobile (`<= 600px`, tested down to `360px`):** Sets `--side-space: 20px`, stacks `.hero-bottom` vertically, wraps `.hero-bottom-line`, `.section-topline`, and `.studio-image-caption` cleanly, keeps service images visible (`16 / 10` full-width below service text), sets `.gallery-track` cards to `85%` width, stacks `.about-values` to 1 column, hides `.menu-preview` inside the mobile menu, and enforces `>= 44px` touch targets on interactive controls.
- **Touch & Motion Queries:**
  - `@media (hover: none), (pointer: coarse)` restores the native cursor, hides `.cursor-dot`/`.cursor-ring`, and keeps the `"VIEW PROJECT ↗"` label visible on project cards.
  - `@media (prefers-reduced-motion: reduce)` disables smooth-scroll/animation durations and shows `.reveal` elements immediately.

---

## 12. Accessibility Considerations

- **Semantic Landmarks & Headings:** Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`, with a single `<h1>` in the Hero followed by `<h2>` section headings and `<h3>` item titles.
- **Dialog & Overlay Semantics:** Both `#menuOverlay` and `#projectOverlay` use `role="dialog"`, `aria-modal="true"`, `aria-hidden`, and the `inert` attribute when closed, with labelled close buttons (`aria-label`) and `aria-labelledby` / `aria-describedby` on the project modal.
- **Keyboard Navigation & Focus Management:** Every interactive control (`<button>`, `<a>`, and `.project-card` with `tabindex="0"` and `role="button"`) is keyboard-reachable; `trapFocus()` prevents tabbing outside open dialogs; `Escape` closes active overlays; `ArrowLeft`/`ArrowRight` cycle modal images; visible `:focus-visible` outlines adapt to light and dark sections.
- **Live Status Updates & Contrast:** `#galleryTrack` and `#contactStatus` use `aria-live="polite"`; secondary text on `#f3f4f5` porcelain surfaces uses `--muted-dark` (`#4f6070`) and `--label-dark` (`#3e5062`) for comfortable contrast.

---

## 13. Limitations of the Current Implementation

- **Static Front-End Only:** There is no backend server, database, admin dashboard, or user authentication.
- **Hardcoded Project & Contact Data:** The 20 reference projects and `contactDetails` are stored directly in `script.js`; adding or updating projects requires editing `script.js`.
- **Representative Visual References:** Current photographs are external Unsplash architectural URLs representing visual references rather than verified GLASSORA client installations (as disclosed in the gallery and modal footers).
- **Placeholder Contact Channels:** Until real values are added to `contactDetails` in `script.js`, clicking Instagram, WhatsApp, or Phone displays an inline notice rather than launching external channels.
- **External Network Dependency for Fonts & Photos:** Google Fonts (`DM Sans`, `Manrope`) and Unsplash imagery require an active internet connection; offline viewing falls back to system sans-serif fonts and empty image frames.

---

## 14. Future Enhancements

- Populate `contactDetails` in `script.js` with GLASSORA's live Instagram URL, WhatsApp number, and business phone number.
- Replace external Unsplash URLs with locally hosted, optimized WebP photographs of real completed GLASSORA installations.
- Move the `projects` dataset into an external `projects.json` file (or lightweight headless CMS) for easier content updates.
- Add an accessible project enquiry form (with validation and backend/email integration) alongside the direct contact cards.
- Add automated end-to-end browser tests (e.g., with Playwright) to verify live DOM interactions and responsive layouts on every change.

---

## 15. Conclusion

The GLASSORA website demonstrates how a disciplined **HTML5**, **CSS3**, and **Vanilla JavaScript** architecture can deliver a refined, editorial architectural brand experience without relying on heavy frameworks or distracting visual effects. With clear visual hierarchy, accessible keyboard and modal interactions, responsive layouts across desktop and mobile devices, and clean, modular front-end code, the project provides a solid foundation both for technical evaluation and future production expansion.
