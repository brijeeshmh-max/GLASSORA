# GLASSORA — Project Presentation & Viva Preparation Guide

This guide explains the **GLASSORA** website project in clear, beginner-friendly terms based strictly on the actual code in `index.html`, `style.css`, and `script.js`. Use it to understand every part of the implementation and prepare confidently for your project evaluation or viva.

---

## 1. Project Introduction

### Project Title
**GLASSORA — Architectural Glass Solutions Website**

### Introduction to GLASSORA
GLASSORA is a modern, responsive front-end brand and portfolio website for an architectural glass company. It presents the company's design philosophy, four architectural glass service categories, an interactive reference gallery of 20 projects (with 3 image views each), a multi-image preview modal, and direct contact channels—all styled in a **Midnight Blue** (`#182635` / `#101d2b`) and **Porcelain White** (`#f3f4f5`) editorial design system.

### Problem Statement
Many small business or student portfolio websites either rely on generic templates and heavy UI frameworks that load slowly, or use excessive visual effects (like blurred glassmorphism overlays and continuous background animations) that hurt readability and scrolling smoothness. The challenge was to build a refined, realistic, fast-loading architectural website using only core web technologies (**HTML5**, **CSS3**, and **Vanilla JavaScript**) while still offering smooth interactivity and full accessibility.

### Objectives
- Design and develop a clean, lightweight static website using **HTML5**, **CSS3**, and **Vanilla JavaScript** (zero frameworks).
- Communicate a premium architectural identity through strong typography (**Manrope** and **DM Sans**) and alternating light/dark contrast.
- Connect the four service categories directly to a filterable project portfolio.
- Provide an accessible, keyboard-friendly project preview modal with multi-image navigation.
- Ensure proper responsive behaviour across desktop (`1440px`), laptop (`1024px`), tablet (`768px`), and mobile (`390px` / `360px`) screens.

### Scope of the Project
- **Included (Front-End Static Site):** Semantic multi-section page layout, CSS design system, responsive navigation drawer with live image previews, dual custom cursor, scroll progress bar, scroll-reveal animations, category filtering, 20 representative reference projects (`r1`–`x5`), interactive modal viewer, safe contact placeholders, and automatic copyright year.
- **Not Included (Out of Scope):** Backend server, database, admin dashboard, user login, or online booking/payment system.

---

## 2. Technology Explanation

### HTML5 and Its Role (`index.html`)
**HTML5** (HyperText Markup Language, version 5) provides the **structure and meaning** of the webpage.
- Instead of using generic `<div>` tags everywhere, HTML5 uses **semantic tags** (tags whose names describe their purpose) such as `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`.
- It includes **ARIA attributes** (Accessible Rich Internet Applications—special HTML attributes like `aria-label`, `aria-hidden`, and `aria-modal` that help screen readers understand interactive elements).
- It uses **`data-*` attributes** (custom HTML attributes like `data-filter="railings"` and `data-preview="studio"`) so JavaScript can attach behaviour to specific elements cleanly.

### CSS3 and Its Role (`style.css`)
**CSS3** (Cascading Style Sheets, level 3) controls **visual presentation, layout, colours, typography, and responsiveness**.
- **CSS Variables (`:root`):** Named colour and font tokens (like `--midnight: #182635` and `--porcelain: #f3f4f5`) ensure consistency across the entire site.
- **Flexbox and CSS Grid:** Modern layout systems that align elements cleanly in rows or columns (for example, the 2-column Studio layout and the horizontally scrolling gallery track).
- **Fluid Sizing (`clamp()`):** Automatically scales headings and spacing smoothly between small and large screens without sudden jumps.
- **Media Queries (`@media`):** Rules that adapt the layout for tablets (`<= 1050px`, `<= 820px`), phones (`<= 600px`), touch screens (`hover: none`), and users who prefer reduced motion (`prefers-reduced-motion: reduce`).

### JavaScript and Its Role (`script.js`)
**Vanilla JavaScript** (plain JavaScript without libraries like jQuery or React) adds **interactivity and dynamic behaviour**.
- Everything is wrapped inside an **IIFE** (*Immediately Invoked Function Expression*—a function `(() => { ... })()` that runs immediately and keeps variables private so they don't pollute the browser's global scope) with `"use strict"` enabled to catch common coding mistakes.
- It reads user actions (clicks, scrolling, pointer movement, keyboard presses) and updates the **DOM** (*Document Object Model*—the browser's live in-memory tree of HTML elements).

### How HTML, CSS, and JavaScript Work Together
Think of building a house:
1. **HTML** is the **walls, rooms, and doors** (`#galleryTrack`, `#projectOverlay`, `.filter-btn`).
2. **CSS** is the **paint, lighting, and furniture arrangement** (`.open` shows a hidden overlay, `.active` highlights the chosen filter button in Midnight Blue, `.is-visible` fades a `.reveal` block in).
3. **JavaScript** is the **electricity and switches**: when you click a button, JavaScript checks which category you clicked (`data-filter`), builds the matching cards, and adds or removes CSS classes like `.active` or `.open` so CSS updates what you see on screen.

---

## 3. Website Walkthrough

1. **Home / Hero (`<section class="hero" id="home">`):**
   The dark (`#182635`) opening screen introduces GLASSORA with the eyebrow `"ARCHITECTURAL GLASS SOLUTIONS"`, the large display heading `"The art of seeing through."`, a short brand description, a circular `"EXPLORE OUR WORK"` link that jumps to `#projects`, a subtle side label (`01 / 06`), and a bottom strip (`PRECISION · SIMPLICITY · TIMELESS DESIGN`).
2. **Studio (`<section class="studio-section section-light" id="studio">`):**
   Switches to Porcelain White (`#f3f4f5`) for strong visual contrast. Uses a 2-column layout pairing the heading `"Space deserves to breathe."` with a studio introduction, a `"DISCOVER OUR APPROACH"` link to `#about`, and a `16 / 9` architectural glass photograph with a solid `#101d2b` caption bar.
3. **Services (`<section class="services-section section-dark" id="services">`):**
   Uses Deep Midnight (`#101d2b`) to showcase four numbered services:
   - `01` **Railings & Handrails** (`railings`)
   - `02` **Shower Enclosures** (`showers`)
   - `03` **Glass Doors & Partitions** (`partitions`)
   - `04` **Specialised Glass Works** (`special`)
   Each row shows a number, title, short description, `16 / 10` image, arrow, and `"EXPLORE PROJECTS"` button connected directly to the gallery.
4. **Work / Project Gallery (`<section class="projects-section section-light" id="projects">`):**
   Returns to Porcelain White (`#f3f4f5`). Displays filter buttons (`All works 20`, `Railings 05`, `Showers 05`, `Partitions 05`, `Special works 05`), `←` / `→` scroll buttons, a horizontal track (`#galleryTrack`) populated dynamically with 20 cards, a live `#galleryStatus` counter, and a note clarifying that the photos are representative visual references.
5. **About (`<section class="about-section section-dark" id="about">`):**
   Midnight Blue section (`"Less barrier. More possibility."`) presenting GLASSORA's design philosophy and three value pillars: `01 Clarity`, `02 Precision`, and `03 Purpose`.
6. **Contact (`<section class="contact-section section-dark" id="contact">`):**
   Deep Midnight section (`"Let's make room for ideas."`) with three enquiry cards (**Instagram**, **WhatsApp**, **Phone**) and a live status paragraph (`#contactStatus`) that gives clear feedback when placeholder channels are not yet configured.
7. **Footer (`<footer class="site-footer">`):**
   Darkest footer (`#0b1621`) with the `GLASSORA.` brand mark, short tagline, `"BACK TO THE TOP ↑"` link, and auto-updating copyright year (`© <span id="currentYear"></span> GLASSORA`).

---

## 4. Technical Implementation

| Feature | Basic Logic | HTML Elements | CSS Classes | JS Functions / Variables |
| :--- | :--- | :--- | :--- | :--- |
| **Responsive Navigation & Full-Screen Menu** | Desktop shows inline links; below `820px` a hamburger button opens a full-screen dialog overlay. Hovering/focusing links swaps preview image & label. | `#siteHeader`, `.desktop-nav`, `#menuToggle`, `#menuOverlay`, `#menuClose`, `.menu-link`, `#menuPreviewImage`, `#menuPreviewLabel` | `.site-header`, `.scrolled`, `.menu-overlay`, `.open`, `.menu-link`, `.active`, `.menu-preview` | `openMenu()`, `closeMenu()`, `menuPreviews`, `trapFocus()`, `setActiveNav()` |
| **Custom Dual Cursor** | On mouse devices (`hover: hover` & `pointer: fine`), a small dot tracks the pointer instantly and an outer ring eases smoothly using `requestAnimationFrame`. Changes colour on light vs dark sections. | `.cursor-dot`, `.cursor-ring` | `.cursor-dot`, `.cursor-ring`, `body.cursor-ready`, `body.cursor-hover`, `body.cursor-on-light` | `positionElement()`, `animateRing()`, `updateCursorStateFromElement()`, `refreshCursorAtPointer()` |
| **Loading Screen** | Covers the viewport on load, then fades out once the page finishes loading—or after `2000ms` max so the user is never stuck—and removes itself from the DOM. | `#siteLoader`, `.loader-mark`, `.loader-line` | `.site-loader`, `.is-hidden`, `@keyframes loaderMove` | `hideLoader()`, `loaderHidden` |
| **Scroll Progress Indicator** | Calculates `(scrollY / maxScrollableHeight) * 100` on `scroll` (throttled with `requestAnimationFrame`) and sets the top bar width %. | `#scrollProgress`, `#scrollProgress span` | `.scroll-progress` | `updateScrollState()`, `resolveActiveSection()` |
| **Scroll Reveal Animations** | Uses `IntersectionObserver` to watch `.reveal` elements; once `10%` enters the viewport, adds `.is-visible` and stops observing. | `.reveal` on headings, rows, and blocks | `.reveal`, `.reveal.is-visible` | `revealElements`, `revealObserver`, `prefersReducedMotion()` |
| **Service Category Filtering** | Clicking a `.service-row` or its `EXPLORE PROJECTS` button reads `data-service-filter` / `data-service-row`, filters the gallery, and scrolls smoothly to `#projects`. | `.services-list`, `[data-service-row]`, `[data-service-filter]` | `.service-row`, `.service-explore` | `filterAndJumpToGallery()`, delegated listener on `servicesList` |
| **Gallery Filtering & Controls** | Filters the 20-item `projects` array by `category`, builds cards with `DocumentFragment`, updates counts and `#galleryStatus`, and disables `←`/`→` at scroll ends. | `#projects`, `.filter-btn`, `#galleryPrev`, `#galleryNext`, `#galleryTrack`, `#galleryStatus` | `.filter-btn`, `.active`, `.gallery-control`, `.gallery-track`, `.project-card` | `projects`, `createProjectCard()`, `renderGallery()`, `updateFilterCounts()`, `scrollGallery()`, `updateGalleryControlStates()` |
| **Project Preview Modal** | Finds the clicked project by its unique `id` (`dataset.projectId`), populates title/category/description/thumbnails, opens `#projectOverlay`, and traps focus. | `#projectOverlay`, `.project-modal`, `#modalClose`, `#projectTitle`, `#projectDescription`, `#projectCategory` | `.project-overlay`, `.open`, `.project-modal`, `body.modal-open` | `openProject()`, `closeProject()`, `previousModalFocus`, `trapFocus()` |
| **Modal Image Navigation** | Switches between the project's 3 images via `#modalPrevImage`, `#modalNextImage`, `.modal-thumb` clicks, or `ArrowLeft`/`ArrowRight` keys, wrapping around with `%`. | `#projectMainImage`, `#modalPrevImage`, `#modalNextImage`, `#projectImageCounter`, `#projectThumbs` | `.modal-image-wrap`, `.modal-nav-btn`, `.modal-thumb`, `.active` | `displayProjectImage()`, `currentImageIndex`, delegated listener on `projectThumbs` |
| **Keyboard Accessibility** | Supports `Tab` focus trapping in open overlays, `Escape` to close menu/modal, `ArrowLeft`/`ArrowRight` in modal, `Enter`/`Space` on `.project-card`, and restores focus on close. | `tabindex="0"`, `role="button"`, `role="dialog"`, `aria-modal="true"`, `inert` | `:focus-visible` outlines | `trapFocus()`, global `document` `keydown` listener, `focus({ preventScroll: true })` |
| **Responsive Layouts** | Adapts grids, font sizes, padding, card columns (`3` → `2` → `85%`), stacked modal proportions, and `44px` mobile tap targets across breakpoints. | `meta[name="viewport"]` | `@media (max-width: 1050px)`, `(max-width: 820px)`, `(max-width: 600px)`, `(hover: none)` | `scrollGallery()` reading computed `gap`, `resize` listener updating buttons |

---

## 5. Viva Questions and Answers (32 Questions)

### Basic HTML Questions

**Q1. Why did you use semantic HTML tags like `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` instead of only `<div>`?**
Semantic tags tell browsers, search engines, and screen readers what role each block plays. For example, `<main>` marks the primary page content, `<nav>` identifies navigation links, and `<article>` represents self-contained items like each service row or project card.

**Q2. What does `<script src="script.js" defer></script>` do, and why is `defer` used?**
`defer` tells the browser to download `script.js` in the background while parsing `index.html`, and execute it only after the HTML document is fully parsed. This prevents render blocking and ensures all DOM elements exist when the script runs.

**Q3. What is the purpose of `<meta name="viewport" content="width=device-width, initial-scale=1.0">`?**
It tells mobile browsers to match the page width to the device's actual screen width at a 1:1 zoom scale, rather than rendering a shrunken desktop view.

**Q4. Why do `<button>` elements have `type="button"` explicitly written?**
Inside HTML, a `<button>` defaults to `type="submit"` if placed inside a `<form>`. Writing `type="button"` makes it explicit that the button triggers JavaScript actions and will never accidentally submit or reload a form.

**Q5. Why do `data-*` attributes like `data-filter="railings"` and `data-preview="studio"` exist in `index.html`?**
`data-*` attributes allow us to store custom metadata directly on HTML elements in a standard way. JavaScript reads them via `element.dataset.filter` or `element.dataset.preview` without relying on fragile CSS class names or text content.

### CSS Concepts

**Q6. What are CSS custom properties (`--midnight`, `--porcelain`), and why are they defined in `:root`?**
CSS custom properties (variables) store reusable values such as colours, font families, and spacing. Defining them in `:root` makes them globally available across `style.css` so changing a brand colour in one place updates the whole site.

**Q7. Explain the difference between CSS Flexbox and CSS Grid in this project.**
Flexbox lays out items along **one dimension** (either a row or a column), which we use in `.site-header`, `.gallery-toolbar`, and `.footer-main`. CSS Grid handles **two-dimensional** rows and columns or exact column tracks, which we use in `.studio-layout`, `.service-row`, `.gallery-track`, and `.about-values`.

**Q8. How does `clamp(48px, 7.8vw, 112px)` work on `.hero-title`?**
`clamp(min, preferred, max)` picks a responsive middle value (`7.8vw`, i.e., `7.8%` of viewport width) while never shrinking below `48px` on small screens or growing larger than `112px` on very wide monitors.

**Q9. Why do we use `aspect-ratio: 4 / 3` and `object-fit: cover` on project images?**
`aspect-ratio: 4 / 3` ensures every project card keeps uniform proportions regardless of screen width. `object-fit: cover` fills that frame cleanly without stretching or distorting the photograph.

**Q10. Why does `.cursor-dot` and `.cursor-ring` use `transform: translate3d(...)` instead of `left` and `top`?**
Updating `left` and `top` forces the browser to recalculate layout/geometry on every frame, which can cause stutter. `transform: translate3d(...)` runs on the GPU compositor layer, keeping cursor movement smooth without affecting layout.

### JavaScript Concepts

**Q11. Why is `script.js` wrapped in `(() => { "use strict"; ... })()`?**
That pattern is an **IIFE** (Immediately Invoked Function Expression). It executes immediately on load and keeps all variables and helper functions (`$`, `projects`, `openProject`) private inside its scope so they cannot conflict with other scripts or the global `window` object. `"use strict"` catches silent errors like undeclared variables.

**Q12. What is the difference between `querySelector` (`$`) and `querySelectorAll` (`$$`) in `script.js`?**
`querySelector` returns the **first matching element** (or `null` if none exists), whereas `querySelectorAll` returns a static `NodeList` of **all matching elements**. Our `$$` helper converts that `NodeList` into a standard JavaScript array using `[...parent.querySelectorAll(selector)]` so array methods like `.forEach()` and `.filter()` work directly.

**Q13. Why do we use optional chaining (`?.`) like `modalClose?.addEventListener(...)`?**
Optional chaining safely checks whether an element exists before accessing its properties or methods. If an element were missing from the DOM, `?.` prevents a `TypeError: Cannot read properties of null` crash in the browser console.

**Q14. What does `window.requestAnimationFrame()` do in the scroll and cursor code?**
`requestAnimationFrame` schedules a visual update right before the browser's next screen repaint (typically 60+ times per second). In `updateScrollState`, it prevents running redundant calculations multiple times within a single frame; in `animateRing`, it creates smooth easing and stops automatically once the ring reaches the pointer.

**Q15. How does the `IntersectionObserver` API improve performance for `.reveal` animations?**
Instead of listening to every pixel of `scroll` and calling `getBoundingClientRect()` on every element, `IntersectionObserver` lets the browser asynchronously notify JavaScript only when a `.reveal` element crosses into the viewport (`threshold: 0.1`), and `observer.unobserve(entry.target)` stops watching it immediately afterward.

### DOM Manipulation & Event Handling

**Q16. Why did you use `document.createElement()` and `DocumentFragment` instead of `innerHTML` to build project cards?**
Using `document.createElement()` and `textContent` treats values strictly as plain text rather than HTML markup, preventing **XSS** (Cross-Site Scripting) risks and avoiding unnecessary HTML string parsing. `DocumentFragment` lets us assemble all filtered cards in memory and insert them into `#galleryTrack` in a single DOM update (`replaceChildren(fragment)`).

**Q17. What is event delegation, and where is it used in `script.js`?**
Event delegation means attaching **one** event listener to a parent container instead of attaching individual listeners to every child item. When a child is clicked, the event "bubbles" up to the parent, which identifies the clicked child using `event.target.closest(...)`. We use it on:
- `#galleryTrack` (for `.project-card` clicks and `Enter`/`Space` keys)
- `.services-list` (for `[data-service-filter]` and `[data-service-row]` clicks)
- `#projectThumbs` (for `.modal-thumb` clicks)

**Q18. Why is event delegation especially useful for `#galleryTrack` and `#projectThumbs`?**
Because `#galleryTrack` and `#projectThumbs` are cleared and re-rendered dynamically whenever the user changes filters or opens a different project. With event delegation on the permanent parent container, we never need to re-attach or clean up listeners on newly created cards or thumbnails.

**Q19. How does the dual custom cursor avoid flickering when moving between nested elements inside a button or card?**
Inside the `pointerout` listener, it checks `interactive.contains(nextTarget)` (`event.relatedTarget`). If the pointer moved from a button's outer box onto an inner `<span>` inside that same button, `contains()` is `true`, so it keeps `.cursor-hover` active instead of removing and re-adding it.

**Q20. What does `event.preventDefault()` do on the project card `Space` key handler and unconfigured contact links?**
Pressing `Space` normally scrolls the page down, and clicking an `<a>` link normally jumps/navigates to its `href`. Calling `event.preventDefault()` cancels those default browser behaviours so `Space` opens the project modal cleanly and unconfigured contact cards show `#contactStatus` without jumping or opening broken tabs.

### CSS Media Queries & Responsive Design

**Q21. What are the main responsive breakpoints in `style.css` and what changes at each?**
- `max-width: 1050px` (laptop/tablet): `--side-space` becomes `5vw`, `.hero-side-note` hides, and `.gallery-track` switches from 3 cards to 2 cards per view.
- `max-width: 820px` (small tablet): `.desktop-nav` hides and `#menuToggle` appears, 2-column sections stack to 1 column, and the modal image switches to a `16 / 10` stage capped at `46vh`.
- `max-width: 600px` (mobile): `--side-space` becomes `20px`, hero description/CTA stack vertically, `.gallery-track` cards become `85%` wide, `.menu-preview` hides, and touch buttons enforce a `>= 44px` tap height.

**Q22. How does `@media (hover: none), (pointer: coarse)` improve the mobile experience?**
Touch screens don't have a mouse hover pointer. This media query detects touch devices, restores the normal cursor, hides `.cursor-dot` and `.cursor-ring`, and keeps the `"VIEW PROJECT ↗"` label visible on project cards since touch users cannot hover to reveal it.

**Q23. How does `prefers-reduced-motion: reduce` work in both CSS and JavaScript?**
Some users enable "Reduce Motion" in their OS settings to avoid motion sickness. In `style.css`, `@media (prefers-reduced-motion: reduce)` collapses transition/animation durations and reveals `.reveal` blocks immediately. In `script.js`, `prefersReducedMotion()` checks `window.matchMedia("(prefers-reduced-motion: reduce)")` so smooth scrolling switches to `"auto"` and the cursor ring snaps directly without easing.

### Accessibility

**Q24. How do `aria-hidden`, `inert`, and `role="dialog"` work together on `#menuOverlay` and `#projectOverlay`?**
When closed, `aria-hidden="true"` hides the overlay from screen readers, and `inert` prevents keyboard `Tab` focus or clicks from reaching hidden buttons inside it. When opened, JavaScript sets `aria-hidden="false"` and removes `inert`, while `role="dialog"` and `aria-modal="true"` announce to assistive technology that a modal dialog is active.

**Q25. What is a focus trap (`trapFocus`), and why is it important?**
A focus trap keeps keyboard `Tab` and `Shift + Tab` navigation cycling within the open menu or modal instead of letting focus escape behind the overlay onto the background page. When the user reaches the last focusable button and presses `Tab`, focus wraps to the first button (and vice versa with `Shift + Tab`).

**Q26. Why does `closeProject()` call `previousModalFocus.focus({ preventScroll: true })`?**
Restoring focus returns keyboard users to the exact `.project-card` they opened, so they don't lose their place on the page. `{ preventScroll: true }` ensures the browser does not unexpectedly jump the viewport if the element is already in view.

**Q27. Why did we add `tabindex="0"` and `role="button"` to `.project-card` (`<article>`)?**
An `<article>` is not focusable by default. Adding `tabindex="0"` places it in the natural `Tab` order, `role="button"` tells screen readers it acts as a trigger, and listening for `Enter` and `Space` lets keyboard users open the preview modal just like mouse users.

### Project-Specific Implementation Questions

**Q28. Why does each project in `projects` have a unique `id` (`r1`–`x5`) instead of identifying projects by their image URL or title?**
Multiple reference projects share some of the same Unsplash architectural image URLs. If we matched projects by image URL, clicking one project could open the wrong project's title and description. Using unique IDs (`dataset.projectId = project.id`) guarantees the right project always opens.

**Q29. How does image wrapping work in `displayProjectImage(index)` when clicking Next on image 3 or Previous on image 1?**
It uses the modulo formula `(index + images.length) % images.length`. For `3` images: clicking Next on index `2` gives `(3 + 3) % 3 = 0` (back to image 1); clicking Previous on index `0` gives `(-1 + 3) % 3 = 2` (wraps to image 3).

**Q30. How does clicking a Service in `#services` filter the Work gallery?**
The delegated click listener on `.services-list` reads `trigger.dataset.serviceFilter || trigger.dataset.serviceRow` (for example `"showers"`), passes it to `renderGallery("showers")` to re-render `#galleryTrack` and update active filter buttons + `#galleryStatus`, and then calls `$("#projects")?.scrollIntoView(...)`.

**Q31. Why is `contactDetails` handled by `configureContactLink()` instead of hardcoding `href="#"` links?**
Hardcoding `href="#"` with `target="_blank"` would open an empty duplicate tab or jump to the top of the page when clicked. `configureContactLink()` checks whether each channel (`instagram`, `whatsapp`, `phone`) has a real value: if empty, it marks the card unavailable (`aria-disabled="true"`) and updates `#contactStatus` with a clear message instead of navigating to a broken link.

**Q32. How does `scrollGallery(direction)` know how far to scroll when `←` or `→` is clicked?**
Instead of hardcoding pixel widths that break on tablet or mobile, `scrollGallery` measures the first rendered card's live width (`firstCard.getBoundingClientRect().width`) plus the current CSS gap (`window.getComputedStyle(galleryTrack).columnGap`) and scrolls by `direction * (width + gap)`.

---

## 6. Important Code Explanation (Step-by-Step)

### A. Building and Filtering Gallery Cards Safely (`script.js`)
```js
function renderGallery(category = "all") {
  if (!galleryTrack) return;

  const filteredProjects =
    category === "all"
      ? projects
      : projects.filter((project) => project.category === category);

  const fragment = document.createDocumentFragment();
  filteredProjects.forEach((project, index) => {
    fragment.appendChild(createProjectCard(project, index));
  });

  galleryTrack.replaceChildren(fragment);
  galleryTrack.scrollTo({ left: 0, behavior: "auto" });
  ...
}
```
**How it works step by step:**
1. If no category is passed, it defaults to `"all"`.
2. If `"all"` is selected, it uses all 20 items in `projects`; otherwise `Array.filter()` keeps only items whose `project.category` matches (`"railings"`, `"showers"`, `"partitions"`, or `"special"`).
3. It creates an empty in-memory container (`DocumentFragment`) and appends each card built by `createProjectCard()`.
4. `galleryTrack.replaceChildren(fragment)` swaps out the old cards in a single fast DOM operation and resets horizontal scroll to `0`.
5. Finally, it updates `.active` + `aria-pressed` on the filter buttons, updates `#galleryStatus`, and asks `requestAnimationFrame(updateGalleryControlStates)` to disable `←`/`→` if at the start or end.

### B. Circular Image Navigation in the Modal (`script.js`)
```js
function displayProjectImage(index) {
  if (!currentProject || !projectMainImage || !projectImageCounter) return;

  const images = currentProject.images;
  currentImageIndex = (index + images.length) % images.length;

  projectMainImage.src = images[currentImageIndex];
  projectMainImage.alt =
    `${currentProject.title} — image ${currentImageIndex + 1}`;

  projectImageCounter.textContent =
    `${String(currentImageIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
  ...
}
```
**How it works step by step:**
1. Ensures a project is currently open before doing anything.
2. Uses `(index + images.length) % images.length` so moving past the last image loops to `0` and moving before `0` loops to the last image.
3. Updates `#projectMainImage`'s `src` and descriptive `alt` text.
4. Formats the counter (`padStart(2, "0")` turns `1` into `"01"`) so it displays `"01 / 03"`, `"02 / 03"`, or `"03 / 03"`.
5. Loops over `.modal-thumb` buttons to highlight the matching thumbnail with `.active` and `aria-pressed="true"`.

### C. Focus Trapping Inside Overlays (`script.js`)
```js
function trapFocus(event, container, selector) {
  if (event.key !== "Tab") return;

  const focusable = $$(selector, container).filter((element) => {
    return (
      !element.disabled &&
      element.getAttribute("aria-hidden") !== "true"
    );
  });

  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
```
**How it works step by step:**
1. Only runs when the user presses the `Tab` key.
2. Collects all enabled, visible focusable elements inside the open menu or modal.
3. Identifies the `first` and `last` focusable items.
4. If the user presses `Shift + Tab` while on the `first` element, it cancels default tabbing and loops focus to `last`.
5. If the user presses `Tab` while on the `last` element, it loops focus back to `first`.

### D. Active Navigation & Scroll Progress (`script.js`)
```js
function resolveActiveSection() {
  if (!sections.length) return;

  const scrollTop = window.scrollY;
  const viewportBottom = scrollTop + window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;

  if (viewportBottom >= documentHeight - 24) {
    setActiveNav(sections[sections.length - 1].id);
    return;
  }

  const triggerLine = scrollTop + window.innerHeight * 0.35;
  let currentId = sections[0].id;

  sections.forEach((section) => {
    if (section.offsetTop <= triggerLine) {
      currentId = section.id;
    }
  });

  setActiveNav(currentId);
}
```
**How it works step by step:**
1. If the user has scrolled to the very bottom of the page (`viewportBottom >= documentHeight - 24`), it immediately marks the last section (`contact`) active so short bottom sections still highlight reliably.
2. Otherwise, it sets a `triggerLine` at `35%` down from the top of the viewport.
3. It checks each section's top position (`section.offsetTop`); the last section whose top has crossed above `triggerLine` becomes the active section in both the desktop navbar and the full-screen menu.

---

## 7. Limitations and Future Scope

### Current Limitations (Actual Implementation)
- **Static front-end only:** No backend server, database, login system, or CMS is connected.
- **Hardcoded data in `script.js`:** The 20 projects and `contactDetails` live inside JavaScript objects rather than an external API or database.
- **Representative reference imagery:** Images are external Unsplash URLs used as visual references rather than verified GLASSORA client photography (noted in the gallery and modal footers).
- **Placeholder contact channels:** Instagram, WhatsApp, and Phone start empty (`""`) and display an inline status message until real details are configured in `contactDetails`.
- **Network requirement for external assets:** Google Fonts and Unsplash images require internet access to load.

### Possible Future Enhancements
- Replace placeholder `contactDetails` in `script.js` with real business Instagram, WhatsApp, and phone details.
- Replace external Unsplash URLs with locally stored, WebP-optimized photographs of completed projects.
- Move the `projects` array into an external `projects.json` file or lightweight CMS API so non-developers can update portfolio items easily.
- Add a contact/quote enquiry form connected to a backend endpoint or email service.

---

## 8. Final Project Explanation (2–3 Minute Viva Speech)

> *"Good morning/afternoon. My project is **GLASSORA**, an architectural glass solutions brand and portfolio website built entirely with **HTML5**, **CSS3**, and **Vanilla JavaScript**, without using any external CSS or JavaScript frameworks.*
>
> *The goal of the project was to design a website that feels like an authentic, editorial architectural studio—using a Midnight Blue (`#182635`) and Porcelain White (`#f3f4f5`) colour system with Manrope headings and DM Sans body text—while keeping the code lightweight, fast, and accessible.*
>
> *Let me walk you through the structure. Starting from the top, we have a branded loading screen with a safety timeout so users never get stuck, followed by a fixed header with a scroll progress bar and active section highlighting. On tablet and mobile screens, the header switches to a full-screen navigation overlay where hovering or focusing any link previews an image for that section.*
>
> *The page alternates between dark and light sections for visual contrast: starting with the minimal Hero section, moving into the Porcelain White Studio introduction, then the Deep Midnight Services section covering four architectural glass categories—Railings, Shower Enclosures, Glass Partitions, and Specialised Glass Works. Clicking any service row or its Explore button filters the Work gallery directly to that category and scrolls smoothly down to it.*
>
> *In the Work section, JavaScript dynamically renders 20 reference projects—5 per category, each with 3 images—from a structured `projects` array using `DocumentFragment` and `document.createElement` rather than `innerHTML` for safety and performance. Each project has a unique ID so opening any card launches the Project Preview Modal with the exact project details, thumbnail switching, previous/next buttons, and keyboard support for `ArrowLeft`, `ArrowRight`, `Tab` focus trapping, and `Escape`.*
>
> *Finally, the About section highlights GLASSORA's three pillars—Clarity, Precision, and Purpose—followed by the Contact section, where placeholder links are safely handled with inline status messages until real Instagram, WhatsApp, or phone details are entered, and a Footer whose copyright year updates automatically in JavaScript.*
>
> *Overall, the project gave me hands-on practice with semantic HTML5, responsive CSS Grid and media queries, `IntersectionObserver`, `requestAnimationFrame`, event delegation, and keyboard accessibility—all in clean, maintainable Vanilla code. Thank you, I'd be happy to answer any questions."*
