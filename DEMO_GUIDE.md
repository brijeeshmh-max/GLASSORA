# GLASSORA — Live Demonstration Guide

A practical, step-by-step guide for presenting and demonstrating the **GLASSORA** website live in front of faculty or evaluators using **VS Code Live Server** and Chrome/Edge DevTools.

---

## 1. Before You Begin: Quick Pre-Demo Setup

1. Open the `mywebsite` folder in **VS Code**.
2. Confirm you have an active internet connection (needed so **Google Fonts** and **Unsplash** reference images load properly).
3. Close unnecessary browser tabs so your presentation looks clean.
4. Open `index.html` in VS Code and click **Go Live** (Live Server) — keep the browser tab ready, or open it fresh when demonstrating the loading screen.
5. Keep **DevTools** (`F12` or `Ctrl + Shift + I`) ready in case faculty ask to inspect responsive views or check for console errors.

---

## 2. Short Introduction (Before Opening the Website) — ~30 Seconds

Deliver this before switching to the browser:

> *"Good morning/afternoon. Before I open the site, here is a brief overview of what I built. **GLASSORA** is a responsive architectural glass brand and portfolio website created using pure **HTML5**, **CSS3**, and **Vanilla JavaScript**—without React, Bootstrap, Tailwind, or any external libraries.*
>
> *The goal was to design a website that feels like an authentic, minimalist architectural studio—using a Midnight Blue (`#182635`) and Porcelain White (`#f3f4f5`) colour system—while keeping the code lightweight, accessible, and easy to maintain. I'll now launch it via Live Server and walk you through the sections and interactive features."*

---

## 3. 3–5 Minute Presentation Flow & Correct Demonstration Order

Follow this exact top-to-bottom sequence so the demo feels structured and nothing gets skipped:

| Time | Step | What to Show & Say |
| :--- | :--- | :--- |
| **0:00 – 0:30** | **Intro & Launch** | Deliver the short introduction above, then open/refresh the Live Server URL so evaluators see `#siteLoader` fade out cleanly. |
| **0:30 – 1:00** | **Hero & Header** | Show the dark Hero (`#home`), top scroll progress bar (`#scrollProgress`), dual custom cursor, and desktop navigation links (`Home`–`Contact`). |
| **1:00 – 1:30** | **Studio** | Scroll to `01 / STUDIO` (`#studio`) to show the light/dark contrast transition and `16 / 9` architectural glass photograph. |
| **1:30 – 2:10** | **Services → Work** | Scroll to `02 / WHAT WE DO` (`#services`), explain the 4 glass disciplines, and click one service row (e.g., **Shower Enclosures**) to show automatic gallery filtering and smooth scrolling to `#projects`. |
| **2:10 – 3:10** | **Work Gallery & Modal** | Demonstrate filter tabs (`All works`, `Railings`, etc.), `←`/`→` track arrows, opening a project card into `#projectOverlay`, switching all 3 images, and closing with `Escape`. |
| **3:10 – 3:50** | **About, Contact & Footer** | Scroll through `04 / THE THINKING` (`#about`), test clicking an unconfigured card in `05 / GET IN TOUCH` (`#contact`) to show `#contactStatus`, and point out `#currentYear` + `"BACK TO THE TOP ↑"` in the footer. |
| **3:50 – 4:30** | **Responsive & Mobile Menu** | Open DevTools Device Toolbar, test Tablet (`768px`) and Mobile (`390px`), open the full-screen menu (`#menuOverlay`), show menu image previews (on `768px`), and close via a menu link. |
| **4:30 – 5:00** | **Conclusion** | Open the DevTools Console briefly to confirm zero errors (optional) and deliver the closing summary. |

---

## 4. Section-by-Section Demonstration Checklist

1. **Loading Screen (`#siteLoader`):** Refresh once (`Ctrl + R`) at the start. Point out the `GLASSORA.` mark, tagline (`"A CLEARER WAY TO SEE SPACE"`), and explain that it hides automatically on `load` with a `2000ms` safety fallback so users never get stuck.
2. **Hero Section (`#home`):** Point out the clean editorial layout (`"The art of seeing through."`), the subtle vertical grid line, the circular `"EXPLORE OUR WORK"` CTA, and move your mouse slowly across the screen to show the dual custom cursor (dot + smooth trailing ring).
3. **Studio Section (`#studio`):** Scroll down slowly so evaluators notice:
   - The sticky header shrinking (`84px` → `70px`) and turning solid Deep Midnight (`#101d2b`).
   - The `2px` scroll progress bar advancing across the top.
   - The custom cursor switching cleanly from light steel to Midnight Blue on the Porcelain White background.
4. **Services Section (`#services`):** Briefly highlight the four categories (`01 Railings & Handrails`, `02 Shower Enclosures`, `03 Glass Doors & Partitions`, `04 Specialised Glass Works`). Click **Shower Enclosures** (either the row or `EXPLORE PROJECTS ↗`) to jump straight into the filtered gallery.
5. **Work / Project Gallery (`#projects`):** Demonstrate filtering and horizontal scrolling (detailed in Section 5 below). Point out the footer disclaimer noting that the photos are representative architectural references.
6. **About Section (`#about`):** Highlight the three design values (`01 Clarity`, `02 Precision`, `03 Purpose`).
7. **Contact Section (`#contact`):** Click **Instagram** or **WhatsApp** to show that placeholder channels do **not** open broken `#` tabs—instead, they display `"Instagram details are not yet configured."` in `#contactStatus`, ready to activate once real details are added in `script.js`.
8. **Footer (`footer.site-footer`):** Show the automatic year (`© 2026 GLASSORA`) and click `"BACK TO THE TOP ↑"` to glide back to `#home`.

---

## 5. How to Demonstrate Gallery Filters & the Project Preview Modal

Follow this crisp sequence in the **Work** section (`#projects`):

1. **Reset to All Works:** After arriving from a service row (e.g., *Showers*), point out that `Showers 05` is highlighted and `#galleryStatus` reads `SHOWING 05 REFERENCES · SHOWER ENCLOSURES`. Now click **`All works 20`** to show all 20 projects returning immediately.
2. **Test Category Filters:** Click **`Railings 05`** and **`Partitions 05`** so evaluators see the count badge, `#galleryStatus`, and cards update smoothly.
3. **Demonstrate Track Arrows (`←` / `→`):**
   - Switch back to **`All works 20`**.
   - Point out that `#galleryPrev` (`←`) starts disabled at scroll position `0`.
   - Click `#galleryNext` (`→`) twice—notice `#galleryPrev` becomes enabled and cards scroll smoothly by one card width.
4. **Open a Project Preview Modal (`#projectOverlay`):**
   - Click any card (e.g., **`Open Horizon`**).
   - Point out the project category (`RAILINGS & HANDRAILS`), title, description, and `01 / 03` image counter.
5. **Demonstrate All 3 Image Navigation Methods:**
   - Click the **`→`** button (`#modalNextImage`) on the image stage → counter updates to `02 / 03`.
   - Press the **`ArrowRight`** key on your keyboard → counter updates to `03 / 03`.
   - Click the **first thumbnail** (`#projectThumbs`) → returns to `01 / 03`.
6. **Demonstrate Keyboard Accessibility & Close:**
   - Press **`Tab`** a couple of times to show focus stays trapped cleanly inside the modal buttons.
   - Press **`Escape`** → modal closes cleanly and keyboard focus returns to the exact project card that opened it.

---

## 6. How to Demonstrate the Responsive Mobile & Tablet Layout

1. Press **`F12`** (or right-click → **Inspect**) and click the **Toggle Device Toolbar** icon (`Ctrl + Shift + M`).
2. **Tablet View (`768px` width):**
   - Show how `.desktop-nav` switches to the hamburger button (`#menuToggle`).
   - Click `#menuToggle` to open the full-screen menu (`#menuOverlay`).
   - Hover over **Studio**, **Services**, and **Work** inside the menu to show the right-hand preview image (`.menu-preview`) and label changing dynamically.
   - Click **Work** inside the menu → overlay closes and scrolls to `#projects`.
3. **Mobile View (`390px` and `360px` width):**
   - Scroll from top to bottom slowly to show:
     - Zero horizontal overflow.
     - Single-column Hero, Studio, About, and Contact layouts.
     - Service images remaining visible below each service description.
     - Gallery filter buttons wrapping neatly with `44px` tap targets and `85%`-width swipeable project cards.
   - Click a project card on `390px` to show the stacked Project Modal (`16 / 10` image stage + readable details + thumbnails fitting cleanly inside the mobile viewport).
   - Point out that the custom cursor is automatically hidden on touch viewports (`@media (hover: none), (pointer: coarse)`).

---

## 7. Key Technical Features Worth Highlighting

Keep these 6 technical points handy—evaluators love hearing *why* you built something a certain way:

1. **Zero Frameworks / Lightweight Architecture:** Everything runs on native HTML5, CSS3, and ~1,200 lines of clean Vanilla JS (`"use strict"` inside an IIFE)—fast load time, zero dependency bloat.
2. **Safe DOM Creation (`DocumentFragment` + `createElement`):** Gallery cards and modal thumbnails are created without `innerHTML`, preventing XSS risks and reducing layout reflows.
3. **Unique Project IDs (`r1`–`x5`):** Projects are matched by `dataset.projectId` rather than image URLs, so projects sharing architectural reference photos never open the wrong preview.
4. **Performance-Conscious Events:** Scroll progress and resize checks are throttled with `requestAnimationFrame`; scroll reveals use `IntersectionObserver` (unobserving after reveal); event delegation handles clicks on `#galleryTrack`, `.services-list`, and `#projectThumbs`.
5. **Accessibility First:** Uses `role="dialog"`, `aria-modal="true"`, `inert`, `trapFocus()`, `aria-pressed`, `aria-live="polite"`, `prefers-reduced-motion` support, and focus restoration via `focus({ preventScroll: true })`.
6. **Palette & Contrast Discipline:** Sticks strictly to Midnight Blue and Porcelain White tokens in `:root`, using accessible contrast colors (`--muted-dark`, `--label-dark`) on light backgrounds instead of heavy blur or glassmorphism.

---

## 8. Short Conclusion (After the Demonstration) — ~25 Seconds

Deliver this after closing DevTools:

> *"To summarize, GLASSORA demonstrates how core HTML5, CSS3, and Vanilla JavaScript can deliver a modern, responsive architectural website without heavy frameworks or visual clutter. All interactive workflows—service-to-gallery filtering, horizontal card controls, multi-image modal navigation, keyboard accessibility, and mobile adaptation—work reliably across screen sizes. Thank you for your time; I'd be happy to answer any questions or walk through specific parts of the code."*

---

## 9. Possible Faculty Questions While You Demonstrate

1. **"Did you use Bootstrap, Tailwind, or React anywhere?"**
   *Answer:* No—every layout (Flexbox, Grid), responsive breakpoint, and interactive feature is written in pure HTML5, CSS3, and Vanilla JavaScript.
2. **"Where is the project data coming from? Is there a database?"**
   *Answer:* There is no backend or database; the 20 reference projects are stored in a structured JavaScript `projects` array inside `script.js` and rendered dynamically into the DOM.
3. **"Are these real completed projects by GLASSORA?"**
   *Answer:* No—as noted in the gallery footer and `README.md`, the photographs are representative architectural references from Unsplash used for design demonstration.
4. **"What happens if someone clicks Instagram, WhatsApp, or Phone right now?"**
   *Answer:* Because `contactDetails` in `script.js` are placeholders left empty intentionally, `configureContactLink()` marks them `aria-disabled="true"` and displays a polite notice in `#contactStatus` instead of opening a broken `#` link. Once real details are entered, links activate automatically.
5. **"How did you make sure the modal works for keyboard-only users?"**
   *Answer:* When the modal opens, focus moves to `#modalClose`, `trapFocus()` keeps `Tab` cycling inside the modal, `ArrowLeft`/`ArrowRight` switch images, `Escape` closes it, and focus returns to the card that opened it.
6. **"Why did you avoid blur/glassmorphism effects?"**
   *Answer:* Heavy full-screen blur and continuous background animations can reduce text contrast and scrolling smoothness; solid Midnight Blue and Porcelain White surfaces keep typography crisp and performance fast.
7. **"How does the custom cursor behave on mobile phones?"**
   *Answer:* Both CSS (`@media (hover: none), (pointer: coarse)`) and JavaScript (`window.matchMedia("(hover: hover) and (pointer: fine)")`) disable the custom cursor on touch devices so normal touch scrolling and tapping work naturally.

---

## 10. Common Mistakes to Avoid During the Presentation

- **Don't open `index.html` via `file://` if Live Server is available:** Always run through VS Code Live Server so local hosting behaves consistently.
- **Don't rush past the Service → Gallery connection:** Explicitly say *"Watch the URL/section jump and filter badge update when I click this service"* before clicking.
- **Don't click unconfigured Contact cards expecting Instagram/WhatsApp to open:** Explain upfront that they are intentionally safe placeholders showing `#contactStatus` feedback.
- **Don't forget to demonstrate keyboard controls:** Evaluators are often impressed when you navigate the modal with `ArrowRight` / `Tab` / `Escape` instead of only using the mouse.
- **Don't claim backend/database/real client projects exist:** Stay transparent that it is a static front-end site using Unsplash reference imagery.
- **Don't leave DevTools mobile zoom or throttled network turned on** if you switch back to desktop view—reset Device Toolbar (`Ctrl + Shift + M`) cleanly when returning to full-screen desktop.
