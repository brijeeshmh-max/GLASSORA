
/* =========================================
   GLASSORA — INTERACTIONS & FUNCTIONALITY
========================================= */

(() => {
  "use strict";

  /* ---------- BACKEND CONFIGURATION ---------- */

  const API_BASE_URL = "https://glassora-backend.onrender.com";

  /* ---------- HELPER FUNCTIONS ---------- */

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const reducedMotionQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function prefersReducedMotion() {
    return reducedMotionQuery.matches;
  }

  /* ---------- LOADING SCREEN ---------- */

  const loader = $("#siteLoader");
  let loaderHidden = false;

  function hideLoader() {
    if (!loader || loaderHidden) return;

    loaderHidden = true;
    loader.classList.add("is-hidden");

    window.setTimeout(() => {
      loader.remove();
    }, 650);
  }

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader, { once: true });
    window.setTimeout(hideLoader, 2000);
  }

  /* ---------- SCROLL PROGRESS, HEADER & ACTIVE NAV ---------- */

  const header = $("#siteHeader");
  const progressBar = $("#scrollProgress span");
  const sections = $$("main section[id]");
  const desktopNavLinks = $$(".desktop-nav .nav-link");
  const menuLinks = $$(".menu-link");

  let scrollScheduled = false;
  let refreshCursorAtPointer = null;

  function setActiveNav(sectionId) {
    desktopNavLinks.forEach((link) => {
      const isActive =
        link.getAttribute("href") === `#${sectionId}`;

      link.classList.toggle("active", isActive);
    });

    menuLinks.forEach((link) => {
      const isActive =
        link.getAttribute("href") === `#${sectionId}`;

      link.classList.toggle("active", isActive);
    });
  }

  function resolveActiveSection() {
    if (!sections.length) return;

    const scrollTop = window.scrollY;
    const viewportBottom = scrollTop + window.innerHeight;
    const documentHeight =
      document.documentElement.scrollHeight;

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

  function updateScrollState() {
    const scrollTop = window.scrollY;
    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      scrollHeight > 0
        ? Math.min((scrollTop / scrollHeight) * 100, 100)
        : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (header) {
      header.classList.toggle("scrolled", scrollTop > 40);
    }

    resolveActiveSection();
    refreshCursorAtPointer?.();
    scrollScheduled = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollScheduled) {
        window.requestAnimationFrame(updateScrollState);
        scrollScheduled = true;
      }
    },
    { passive: true }
  );

  updateScrollState();

  /* ---------- DUAL CUSTOM CURSOR ---------- */

  const cursorDot = $(".cursor-dot");
  const cursorRing = $(".cursor-ring");

  const hasFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (cursorDot && cursorRing && hasFinePointer) {
    const interactiveSelector =
      "a, button, [role='button'], .project-card, .service-row";

    let cursorVisible = false;
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let ringFrameId = null;

    function positionElement(element, x, y) {
      element.style.transform =
        `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    }

    function animateRing() {
      const ease = prefersReducedMotion() ? 1 : 0.22;

      ringX += (targetX - ringX) * ease;
      ringY += (targetY - ringY) * ease;

      positionElement(cursorRing, ringX, ringY);

      const deltaX = Math.abs(targetX - ringX);
      const deltaY = Math.abs(targetY - ringY);

      if (deltaX > 0.15 || deltaY > 0.15) {
        ringFrameId = window.requestAnimationFrame(animateRing);
      } else {
        ringX = targetX;
        ringY = targetY;
        positionElement(cursorRing, ringX, ringY);
        ringFrameId = null;
      }
    }

    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType !== "mouse") return;

        targetX = event.clientX;
        targetY = event.clientY;

        positionElement(cursorDot, targetX, targetY);

        if (!cursorVisible) {
          ringX = targetX;
          ringY = targetY;

          positionElement(cursorRing, ringX, ringY);

          document.body.classList.add("cursor-ready");
          cursorVisible = true;
        } else if (ringFrameId === null) {
          ringFrameId = window.requestAnimationFrame(animateRing);
        }
      },
      { passive: true }
    );

    function updateCursorStateFromElement(element) {
      if (!(element instanceof Element)) return;

      document.body.classList.toggle(
        "cursor-on-light",
        Boolean(element.closest(".section-light, .project-modal"))
      );

      const interactive = element.closest(interactiveSelector);

      const isDisabled =
        interactive instanceof HTMLButtonElement &&
        interactive.disabled;

      document.body.classList.toggle(
        "cursor-hover",
        Boolean(interactive) && !isDisabled
      );
    }

    refreshCursorAtPointer = () => {
      if (!cursorVisible) return;

      const elementUnderPointer =
        document.elementFromPoint(targetX, targetY);

      updateCursorStateFromElement(elementUnderPointer);
    };

    document.addEventListener("pointerover", (event) => {
      updateCursorStateFromElement(event.target);
    });

    document.addEventListener("pointerout", (event) => {
      const target = event.target;
      const nextTarget = event.relatedTarget;

      if (!(target instanceof Element)) return;

      const interactive = target.closest(interactiveSelector);
      if (!interactive) return;

      if (
        nextTarget instanceof Node &&
        interactive.contains(nextTarget)
      ) {
        return;
      }

      document.body.classList.remove("cursor-hover");
    });

    document.addEventListener("pointerleave", () => {
      document.body.classList.remove(
        "cursor-ready",
        "cursor-hover",
        "cursor-on-light"
      );

      cursorVisible = false;

      if (ringFrameId !== null) {
        window.cancelAnimationFrame(ringFrameId);
        ringFrameId = null;
      }
    });
  }

  /* ---------- FOCUS TRAP HELPER ---------- */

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
    } else if (
      !event.shiftKey &&
      document.activeElement === last
    ) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- MOBILE / FULL-SCREEN MENU ---------- */

  const menuToggle = $("#menuToggle");
  const menuClose = $("#menuClose");
  const menuOverlay = $("#menuOverlay");
  const menuBrand = $(".menu-brand", menuOverlay || document);
  const menuPreviewImage = $("#menuPreviewImage");
  const menuPreviewLabel = $("#menuPreviewLabel");

  let previousMenuFocus = null;

  const menuPreviews = {
    home: {
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      label: "THE GLASSORA EXPERIENCE"
    },
    studio: {
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      label: "OUR DESIGN APPROACH"
    },
    services: {
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
      label: "GLASS SOLUTIONS"
    },
    projects: {
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      label: "SELECTED WORK"
    },
    about: {
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      label: "THE THINKING BEHIND GLASSORA"
    },
    reviews: {
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      label: "CLIENT EXPERIENCES"
    },
    inquiry: {
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
      label: "LET'S START YOUR PROJECT"
    },
    contact: {
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      label: "LET'S CONNECT"
    }
  };

  function openMenu() {
    if (!menuOverlay) return;

    previousMenuFocus = document.activeElement;

    menuOverlay.classList.add("open");
    menuOverlay.setAttribute("aria-hidden", "false");
    menuOverlay.removeAttribute("inert");

    document.body.classList.add("menu-open");

    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close navigation menu");
    }

    menuClose?.focus({ preventScroll: true });
  }

  function closeMenu({ restoreFocus = true } = {}) {
    if (!menuOverlay) return;

    menuOverlay.classList.remove("open");
    menuOverlay.setAttribute("aria-hidden", "true");
    menuOverlay.setAttribute("inert", "");

    document.body.classList.remove("menu-open");

    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (restoreFocus && previousMenuFocus instanceof HTMLElement) {
      previousMenuFocus.focus({ preventScroll: true });
    }

    refreshCursorAtPointer?.();
  }

  menuToggle?.addEventListener("click", () => {
    if (menuOverlay?.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  menuClose?.addEventListener("click", () => {
    closeMenu();
  });

  menuBrand?.addEventListener("click", () => {
    closeMenu({ restoreFocus: false });
  });

  menuLinks.forEach((link) => {
    const showPreview = () => {
      const key = link.dataset.preview;
      const preview = menuPreviews[key];

      if (!preview) return;

      if (menuPreviewImage) {
        menuPreviewImage.style.backgroundImage =
          `url("${preview.image}")`;
      }

      if (menuPreviewLabel) {
        menuPreviewLabel.textContent = preview.label;
      }
    };

    link.addEventListener("mouseenter", showPreview);
    link.addEventListener("focus", showPreview);

    link.addEventListener("click", () => {
      closeMenu({ restoreFocus: false });
    });
  });

  menuOverlay?.addEventListener("keydown", (event) => {
    trapFocus(event, menuOverlay, "a[href], button:not(:disabled)");
  });

  /* ---------- PROJECT DATA ---------- */

  const projects = [
    {
      id: "r1",
      title: "Open Horizon",
      category: "railings",
      description:
        "A clean glass railing concept that maintains openness while defining the architectural edge.",
      images: [
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "r2",
      title: "Edge & Elegance",
      category: "railings",
      description:
        "A minimal railing reference focused on simple lines and an uninterrupted visual connection.",
      images: [
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "r3",
      title: "Floating Lines",
      category: "railings",
      description:
        "An architectural reference where glass creates a light and uncluttered boundary.",
      images: [
        "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "r4",
      title: "Clear Perspective",
      category: "railings",
      description:
        "A contemporary glass application that complements the surrounding architectural structure.",
      images: [
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "r5",
      title: "Elevated Living",
      category: "railings",
      description:
        "A spacious interior reference using transparent boundaries to preserve natural light.",
      images: [
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "s1",
      title: "Pure Form",
      category: "showers",
      description:
        "A modern shower enclosure reference that keeps the bathroom feeling bright and spacious.",
      images: [
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "s2",
      title: "Quiet Luxury",
      category: "showers",
      description:
        "A restrained bathroom concept where glass helps create a calm and uncluttered atmosphere.",
      images: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "s3",
      title: "Minimal Retreat",
      category: "showers",
      description:
        "A contemporary bathroom reference built around simplicity, clean surfaces and light.",
      images: [
        "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "s4",
      title: "Essential Balance",
      category: "showers",
      description:
        "A balanced bathroom design reference that combines practical separation with visual openness.",
      images: [
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "s5",
      title: "Modern Sanctuary",
      category: "showers",
      description:
        "A serene interior reference with a focus on material harmony and a clean finish.",
      images: [
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "p1",
      title: "Open Boundaries",
      category: "partitions",
      description:
        "A modern workspace reference using glass partitions to create defined yet connected spaces.",
      images: [
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "p2",
      title: "Connected Spaces",
      category: "partitions",
      description:
        "A workspace concept that balances privacy and collaboration through transparent divisions.",
      images: [
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "p3",
      title: "Defined Freedom",
      category: "partitions",
      description:
        "A contemporary interior reference where separate areas remain visually connected.",
      images: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "p4",
      title: "The Quiet Divide",
      category: "partitions",
      description:
        "A minimal partition reference designed to maintain a sense of openness within an interior.",
      images: [
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "p5",
      title: "Modern Framework",
      category: "partitions",
      description:
        "A flexible interior concept that uses glass to bring structure and light into a workspace.",
      images: [
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "x1",
      title: "Material Poetry",
      category: "special",
      description:
        "A distinctive architectural reference exploring the relationship between glass, light and form.",
      images: [
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "x2",
      title: "Light in Motion",
      category: "special",
      description:
        "An interior reference focused on natural light, material contrast and architectural simplicity.",
      images: [
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "x3",
      title: "Beyond Reflection",
      category: "special",
      description:
        "A contemporary design reference where reflective surfaces become part of the architecture.",
      images: [
        "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "x4",
      title: "Refined Details",
      category: "special",
      description:
        "A carefully composed interior reference that highlights the importance of subtle details.",
      images: [
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85"
      ]
    },
    {
      id: "x5",
      title: "Timeless Perspective",
      category: "special",
      description:
        "A timeless architectural reference built around proportion, transparency and thoughtful design.",
      images: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85"
      ]
    }
  ];

  /* ---------- GALLERY RENDERING & CONTROLS ---------- */

  const galleryTrack = $("#galleryTrack");
  const filterButtons = $$(".filter-btn");
  const galleryPrev = $("#galleryPrev");
  const galleryNext = $("#galleryNext");
  const galleryStatus = $("#galleryStatus");

  function getCategoryName(category) {
    const names = {
      railings: "RAILINGS & HANDRAILS",
      showers: "SHOWER ENCLOSURES",
      partitions: "GLASS PARTITIONS",
      special: "SPECIALISED GLASS WORKS"
    };

    return names[category] || "ARCHITECTURAL GLASS";
  }

  function updateFilterCounts() {
    filterButtons.forEach((button) => {
      const countBadge = $("span", button);
      if (!countBadge) return;

      const filter = button.dataset.filter;

      const count =
        filter === "all"
          ? projects.length
          : projects.filter((item) => item.category === filter).length;

      countBadge.textContent = String(count).padStart(2, "0");
    });
  }

  function updateGalleryControlStates() {
    if (!galleryTrack || !galleryPrev || !galleryNext) return;

    const maxScroll = Math.max(
      0,
      galleryTrack.scrollWidth - galleryTrack.clientWidth
    );

    const currentScroll = galleryTrack.scrollLeft;

    galleryPrev.disabled = currentScroll <= 4;
    galleryNext.disabled = currentScroll >= maxScroll - 4;

    refreshCursorAtPointer?.();
  }

  function createProjectCard(project, index) {
    const card = document.createElement("article");

    card.className = "project-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${project.title} project`);
    card.dataset.projectId = project.id;

    const imageWrap = document.createElement("div");
    imageWrap.className = "project-image";

    const image = document.createElement("img");

    image.src = project.images[0];
    image.alt = `${project.title} architectural reference`;
    image.loading = "lazy";
    image.decoding = "async";
    image.width = 1400;
    image.height = 1050;

    const viewsTag = document.createElement("span");

    viewsTag.className = "project-views-tag";
    viewsTag.textContent =
      `${String(project.images.length).padStart(2, "0")} VIEWS`;

    imageWrap.append(image, viewsTag);

    const info = document.createElement("div");
    info.className = "project-card-info";

    const text = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const category = document.createElement("p");
    category.textContent = getCategoryName(project.category);

    text.append(title, category);

    const number = document.createElement("span");

    number.className = "project-card-number";
    number.textContent = String(index + 1).padStart(2, "0");

    info.append(text, number);
    card.append(imageWrap, info);

    return card;
  }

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

    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === category;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    if (galleryStatus) {
      const countText =
        String(filteredProjects.length).padStart(2, "0");

      galleryStatus.textContent =
        category === "all"
          ? `SHOWING ${countText} ARCHITECTURAL REFERENCES`
          : `SHOWING ${countText} REFERENCES · ${getCategoryName(category)}`;
    }

    window.requestAnimationFrame(updateGalleryControlStates);
  }

  updateFilterCounts();
  renderGallery();

  galleryTrack?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const card = target.closest(".project-card");

    if (!card || !card.dataset.projectId) return;

    openProject(card.dataset.projectId);
  });

  galleryTrack?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;

    const target = event.target;
    if (!(target instanceof Element)) return;

    const card = target.closest(".project-card");

    if (!card || !card.dataset.projectId) return;

    event.preventDefault();
    openProject(card.dataset.projectId);
  });

  galleryTrack?.addEventListener(
    "scroll",
    () => {
      window.requestAnimationFrame(updateGalleryControlStates);
    },
    { passive: true }
  );

  let resizeScheduled = false;

  window.addEventListener(
    "resize",
    () => {
      if (!resizeScheduled) {
        window.requestAnimationFrame(() => {
          updateGalleryControlStates();
          resizeScheduled = false;
        });

        resizeScheduled = true;
      }
    },
    { passive: true }
  );

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      renderGallery(button.dataset.filter);
    });
  });

  /* ---------- SERVICE FILTERING ---------- */

  const servicesList = $(".services-list");

  function filterAndJumpToGallery(category) {
    if (!category) return;

    renderGallery(category);

    $("#projects")?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start"
    });
  }

  servicesList?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const trigger = target.closest(
      "[data-service-filter], [data-service-row]"
    );

    if (!trigger) return;

    const category =
      trigger.dataset.serviceFilter ||
      trigger.dataset.serviceRow;

    filterAndJumpToGallery(category);
  });

  /* ---------- GALLERY PREVIOUS / NEXT ---------- */

  function scrollGallery(direction) {
    if (!galleryTrack) return;

    const firstCard = $(".project-card", galleryTrack);
    if (!firstCard) return;

    const styles = window.getComputedStyle(galleryTrack);

    const gap =
      parseFloat(styles.columnGap || styles.gap) || 24;

    const amount =
      firstCard.getBoundingClientRect().width + gap;

    galleryTrack.scrollBy({
      left: direction * amount,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }

  galleryPrev?.addEventListener("click", () => {
    scrollGallery(-1);
  });

  galleryNext?.addEventListener("click", () => {
    scrollGallery(1);
  });

  /* ---------- PROJECT PREVIEW MODAL ---------- */

  const projectOverlay = $("#projectOverlay");
  const modalClose = $("#modalClose");
  const modalPrevImage = $("#modalPrevImage");
  const modalNextImage = $("#modalNextImage");

  const projectMainImage = $("#projectMainImage");
  const projectTitle = $("#projectTitle");
  const projectDescription = $("#projectDescription");
  const projectCategory = $("#projectCategory");
  const projectImageCounter = $("#projectImageCounter");
  const projectThumbs = $("#projectThumbs");

  let currentProject = null;
  let currentImageIndex = 0;
  let previousModalFocus = null;

  function displayProjectImage(index) {
    if (
      !currentProject ||
      !projectMainImage ||
      !projectImageCounter
    ) {
      return;
    }

    const images = currentProject.images;

    currentImageIndex =
      (index + images.length) % images.length;

    projectMainImage.src = images[currentImageIndex];

    projectMainImage.alt =
      `${currentProject.title} — image ${currentImageIndex + 1}`;

    projectImageCounter.textContent =
      `${String(currentImageIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

    $$(".modal-thumb", projectThumbs).forEach((thumbnail, i) => {
      const isActive = i === currentImageIndex;

      thumbnail.classList.toggle("active", isActive);
      thumbnail.setAttribute("aria-pressed", String(isActive));
    });
  }

  function openProject(projectId) {
    const project = projects.find((item) => item.id === projectId);

    if (!project || !projectOverlay) return;

    currentProject = project;
    currentImageIndex = 0;
    previousModalFocus = document.activeElement;

    if (projectTitle) {
      projectTitle.textContent = project.title;
    }

    if (projectDescription) {
      projectDescription.textContent = project.description;
    }

    if (projectCategory) {
      projectCategory.textContent =
        getCategoryName(project.category);
    }

    if (projectThumbs) {
      const fragment = document.createDocumentFragment();

      project.images.forEach((imageURL, index) => {
        const thumbnail = document.createElement("button");

        thumbnail.type = "button";
        thumbnail.className = "modal-thumb";
        thumbnail.dataset.imageIndex = String(index);

        thumbnail.setAttribute(
          "aria-label",
          `Show project image ${index + 1}`
        );

        thumbnail.setAttribute("aria-pressed", "false");

        const image = document.createElement("img");

        image.src = imageURL;
        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";
        image.width = 140;
        image.height = 112;

        thumbnail.appendChild(image);
        fragment.appendChild(thumbnail);
      });

      projectThumbs.replaceChildren(fragment);
    }

    displayProjectImage(0);

    projectOverlay.classList.add("open");
    projectOverlay.setAttribute("aria-hidden", "false");
    projectOverlay.removeAttribute("inert");

    document.body.classList.add("modal-open");

    modalClose?.focus({ preventScroll: true });
  }

  function closeProject() {
    if (!projectOverlay) return;

    projectOverlay.classList.remove("open");
    projectOverlay.setAttribute("aria-hidden", "true");
    projectOverlay.setAttribute("inert", "");

    document.body.classList.remove("modal-open");

    projectMainImage?.removeAttribute("src");

    if (previousModalFocus instanceof HTMLElement) {
      previousModalFocus.focus({ preventScroll: true });
    }

    currentProject = null;
    refreshCursorAtPointer?.();
  }

  projectThumbs?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const thumb = target.closest(".modal-thumb");

    if (!thumb || thumb.dataset.imageIndex === undefined) {
      return;
    }

    displayProjectImage(Number(thumb.dataset.imageIndex));
  });

  modalClose?.addEventListener("click", closeProject);

  modalPrevImage?.addEventListener("click", () => {
    displayProjectImage(currentImageIndex - 1);
  });

  modalNextImage?.addEventListener("click", () => {
    displayProjectImage(currentImageIndex + 1);
  });

  projectOverlay?.addEventListener("click", (event) => {
    if (event.target === projectOverlay) {
      closeProject();
    }
  });

  projectOverlay?.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      trapFocus(
        event,
        projectOverlay,
        "button:not(:disabled)"
      );
    }
  });

  /* ---------- GLOBAL MODAL & ESCAPE KEYS ---------- */

  const reviewOverlay = $("#reviewOverlay");

  document.addEventListener("keydown", (event) => {
    if (projectOverlay?.classList.contains("open")) {
      if (event.key === "Escape") {
        closeProject();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        displayProjectImage(currentImageIndex + 1);
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        displayProjectImage(currentImageIndex - 1);
        return;
      }
    }

    if (
      event.key === "Escape" &&
      menuOverlay?.classList.contains("open")
    ) {
      closeMenu();
      return;
    }

    if (
      event.key === "Escape" &&
      reviewOverlay?.classList.contains("is-open")
    ) {
      closeReviewModal();
    }
  });

  /* ---------- SCROLL REVEAL ---------- */

  const revealElements = $$(".reveal");

  if (
    "IntersectionObserver" in window &&
    !prefersReducedMotion()
  ) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -24px 0px"
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });
  }

  /* ---------- CONTACT DETAILS ---------- */

  const contactDetails = {
    instagram: "",
    whatsapp: "",
    phone: ""
  };

  const instagramLink = $("#instagramLink");
  const whatsappLink = $("#whatsappLink");
  const phoneLink = $("#phoneLink");
  const contactStatus = $("#contactStatus");

  function configureContactLink({
    element,
    channelName,
    value,
    href,
    textElement,
    displayText,
    external = true
  }) {
    if (!element) return;

    if (value) {
      element.href = href;
      element.classList.add("contact-active");
      element.classList.remove("contact-unavailable");
      element.removeAttribute("aria-disabled");

      if (external) {
        element.target = "_blank";
        element.rel = "noopener noreferrer";
      } else {
        element.removeAttribute("target");
        element.removeAttribute("rel");
      }

      if (textElement) {
        textElement.textContent = displayText;
      }
    } else {
      element.href = "#contact";
      element.classList.add("contact-unavailable");
      element.setAttribute("aria-disabled", "true");

      element.removeAttribute("target");
      element.removeAttribute("rel");

      const arrow = $(".contact-card-arrow", element);

      if (arrow) {
        arrow.textContent = "—";
      }

      element.addEventListener("click", (event) => {
        event.preventDefault();

        if (contactStatus) {
          contactStatus.textContent =
            `${channelName} details are not yet configured.`;
        }
      });
    }
  }

  configureContactLink({
    element: instagramLink,
    channelName: "Instagram",
    value: contactDetails.instagram,
    href: contactDetails.instagram,
    textElement: $("#instagramText"),
    displayText: "Visit our Instagram",
    external: true
  });

  const whatsappDigits =
    contactDetails.whatsapp.replace(/\D/g, "");

  configureContactLink({
    element: whatsappLink,
    channelName: "WhatsApp",
    value: whatsappDigits,
    href: `https://wa.me/${whatsappDigits}`,
    textElement: $("#whatsappText"),
    displayText: "Message us on WhatsApp",
    external: true
  });

  configureContactLink({
    element: phoneLink,
    channelName: "Phone",
    value: contactDetails.phone,
    href: `tel:${contactDetails.phone}`,
    textElement: $("#phoneText"),
    displayText: contactDetails.phone,
    external: false
  });

  /* =========================================
     SMART PROJECT INQUIRY
  ========================================= */

  const inquiryForm = $("#projectInquiryForm");
  const inquirySteps = $$(
    "[data-inquiry-step]",
    inquiryForm || document
  );

  const inquiryStepLabels = $$("[data-step-label]");
  const inquiryStepCount = $("#inquiryStepCount");
  const inquiryProgressTrack = $("#inquiryProgressTrack");
  const inquiryProgressBar = $("#inquiryProgressBar");
  const inquiryStatus = $("#inquiryFormStatus");

  // Keep the original HTML ID to preserve compatibility.
  const inquirySubmitButton = $("#inquiryWhatsAppButton");

  const inquiryImageInput = $("#inquiryImages");
  const inquiryImagePreviews = $("#inquiryImagePreviews");

  let currentInquiryStep = 1;
  let inquiryImages = [];
  let inquirySubmitting = false;
  let inquirySubmissionSucceeded = false;

  const MAX_INQUIRY_IMAGES = 5;
  const MAX_INQUIRY_IMAGE_SIZE = 5 * 1024 * 1024;

  /* ---------- UPDATE OLD WHATSAPP TEXT ---------- */

    /* ---------- UPDATE OLD WHATSAPP TEXT ---------- */

  function replaceInquiryText(oldText, newText) {
    if (!inquiryForm) return;

    const walker = document.createTreeWalker(
      inquiryForm,
      NodeFilter.SHOW_TEXT
    );

    const textNodes = [];

    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    textNodes.forEach((node) => {
      if (node.nodeValue.includes(oldText)) {
        node.nodeValue = node.nodeValue.replace(
          oldText,
          newText
        );
      }
    });
  }

  function updateInquiryVisibleText() {
    if (!inquiryForm) return;

    replaceInquiryText(
      "Take a moment to check the information before opening WhatsApp.",
      "Take a moment to check the information before submitting your enquiry."
    );

    replaceInquiryText(
      "Your enquiry will open in WhatsApp as a prepared message. Please attach your selected reference images manually before sending.",
      "Your selected reference images will be uploaded securely along with your enquiry."
    );

    replaceInquiryText(
      "Your enquiry will open in WhatsApp",
      "Your enquiry will be submitted securely"
    );

    replaceInquiryText(
      "attach them manually in WhatsApp",
      "they will be uploaded securely with your enquiry"
    );

    replaceInquiryText(
      "Send via WhatsApp",
      "Submit Enquiry"
    );

    replaceInquiryText(
      "SEND VIA WHATSAPP",
      "SUBMIT ENQUIRY"
    );

    if (inquirySubmitButton) {
      inquirySubmitButton.setAttribute(
        "aria-label",
        "Submit enquiry"
      );

      const walker = document.createTreeWalker(
        inquirySubmitButton,
        NodeFilter.SHOW_TEXT
      );

      const buttonTextNodes = [];

      while (walker.nextNode()) {
        buttonTextNodes.push(walker.currentNode);
      }

      let changed = false;

      buttonTextNodes.forEach((node) => {
        if (/send\s*via\s*whatsapp/i.test(node.nodeValue)) {
          node.nodeValue = node.nodeValue.replace(
            /send\s*via\s*whatsapp/i,
            "SUBMIT ENQUIRY"
          );

          changed = true;
        }
      });

      if (
        !changed &&
        !inquirySubmitButton.querySelector("svg, img")
      ) {
        inquirySubmitButton.textContent = "SUBMIT ENQUIRY";
      }
    }
  }
  /* ---------- STATUS MESSAGE ---------- */

  // Use the existing status element only.
  // Do not create a second status element.
  function setInquiryStatus(message, isError = false) {
    if (!inquiryStatus) return;

    inquiryStatus.textContent = message;

    inquiryStatus.classList.toggle("is-error", isError);

    inquiryStatus.classList.toggle(
      "is-success",
      Boolean(message) && !isError
    );

    inquiryStatus.setAttribute("role", "status");
    inquiryStatus.setAttribute("aria-live", "polite");
  }

  /* ---------- STEP PROGRESS ---------- */

  function updateInquiryProgress(step) {
    currentInquiryStep = Math.min(4, Math.max(1, step));

    inquirySteps.forEach((panel) => {
      const panelStep = Number(panel.dataset.inquiryStep);

      const isActive =
        panelStep === currentInquiryStep;

      panel.hidden = !isActive;
      panel.classList.toggle("is-active", isActive);

      panel.setAttribute(
        "aria-hidden",
        String(!isActive)
      );
    });

    inquiryStepLabels.forEach((label) => {
      const labelStep = Number(label.dataset.stepLabel);

      label.classList.toggle(
        "is-active",
        labelStep === currentInquiryStep
      );

      label.classList.toggle(
        "is-complete",
        labelStep < currentInquiryStep
      );

      if (labelStep === currentInquiryStep) {
        label.setAttribute("aria-current", "step");
      } else {
        label.removeAttribute("aria-current");
      }
    });

    if (inquiryStepCount) {
      inquiryStepCount.textContent =
        `STEP ${String(currentInquiryStep).padStart(2, "0")} / 04`;
    }

    if (inquiryProgressBar) {
      inquiryProgressBar.style.width =
        `${(currentInquiryStep / 4) * 100}%`;
    }

    if (inquiryProgressTrack) {
      inquiryProgressTrack.setAttribute(
        "aria-valuenow",
        String(currentInquiryStep)
      );
    }

    setInquiryStatus("");
  }

  /* ---------- FIELD HELPERS ---------- */

  function getInquiryFieldValue(selector) {
    return $(selector, inquiryForm)?.value.trim() || "";
  }

  function selectedInquiryServices() {
    return $$(
      'input[name="inquiryServices"]:checked',
      inquiryForm
    ).map((input) => input.value);
  }

  /* ---------- VALIDATION ---------- */

  function validateInquiryDetails() {
    const name = getInquiryFieldValue("#inquiryName");
    const phone = getInquiryFieldValue("#inquiryPhone");
    const location = getInquiryFieldValue("#inquiryLocation");

    const phoneDigits = phone.replace(/\D/g, "");

    if (!name || !phone || !location) {
      setInquiryStatus(
        "Please complete your name, phone number and project location.",
        true
      );

      const firstMissing = [
        "#inquiryName",
        "#inquiryPhone",
        "#inquiryLocation"
      ]
        .map((selector) => $(selector, inquiryForm))
        .find((field) => field && !field.value.trim());

      firstMissing?.focus();

      return false;
    }

    if (
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      setInquiryStatus(
        "Please enter a valid phone number.",
        true
      );

      $("#inquiryPhone", inquiryForm)?.focus();

      return false;
    }

    return true;
  }

  function validateInquiryServices() {
    const selected = $$(
      'input[name="inquiryServices"]:checked',
      inquiryForm
    );

    if (!selected.length) {
      setInquiryStatus(
        "Please select at least one service to continue.",
        true
      );

      $('input[name="inquiryServices"]', inquiryForm)?.focus();

      return false;
    }

    return true;
  }

  function validateInquiryRequirements() {
    const description =
      getInquiryFieldValue("#inquiryDescription");

    if (!description) {
      setInquiryStatus(
        "Please describe your project before continuing.",
        true
      );

      $("#inquiryDescription", inquiryForm)?.focus();

      return false;
    }

    return true;
  }

  /* ---------- INQUIRY SUMMARY ---------- */

  function updateInquirySummary() {
    const name = getInquiryFieldValue("#inquiryName");
    const phone = getInquiryFieldValue("#inquiryPhone");
    const location = getInquiryFieldValue("#inquiryLocation");

    const description =
      getInquiryFieldValue("#inquiryDescription");

    const services = selectedInquiryServices();

    const summaryName = $("#summaryName");
    const summaryPhone = $("#summaryPhone");
    const summaryLocation = $("#summaryLocation");
    const summaryServices = $("#summaryServices");
    const summaryDescription = $("#summaryDescription");
    const summaryImages = $("#summaryImages");

    if (summaryName) {
      summaryName.textContent = name || "—";
    }

    if (summaryPhone) {
      summaryPhone.textContent = phone || "—";
    }

    if (summaryLocation) {
      summaryLocation.textContent = location || "—";
    }

    if (summaryDescription) {
      summaryDescription.textContent = description || "—";
    }

    if (summaryServices) {
      summaryServices.replaceChildren();

      if (!services.length) {
        summaryServices.textContent = "No services selected.";
      } else {
        services.forEach((service) => {
          const item = document.createElement("span");

          item.className = "inquiry-summary-service";
          item.textContent = service;

          summaryServices.appendChild(item);
        });
      }
    }

    if (summaryImages) {
      summaryImages.textContent = inquiryImages.length
        ? `${inquiryImages.length} reference image${inquiryImages.length === 1 ? "" : "s"} selected — they will be uploaded securely with your enquiry.`
        : "No reference images selected.";
    }
  }

  /* ---------- IMAGE INPUT SYNCHRONISATION ---------- */

  function syncInquiryImageInput() {
    if (
      !inquiryImageInput ||
      typeof DataTransfer === "undefined"
    ) {
      return;
    }

    const transfer = new DataTransfer();

    inquiryImages.forEach((entry) => {
      transfer.items.add(entry.file);
    });

    inquiryImageInput.files = transfer.files;
  }

  /* ---------- IMAGE PREVIEWS ---------- */

  function renderInquiryImagePreviews() {
    if (!inquiryImagePreviews) return;

    inquiryImagePreviews.replaceChildren();

    inquiryImages.forEach((entry, index) => {
      const card = document.createElement("div");

      card.className = "inquiry-preview-card";

      const image = document.createElement("img");

      image.src = entry.url;
      image.alt = `Selected project reference ${index + 1}`;
      image.loading = "lazy";

      const details = document.createElement("span");

      details.className = "inquiry-image-preview-name";
      details.textContent = entry.file.name;
      details.title = entry.file.name;

      const remove = document.createElement("button");

      remove.type = "button";
      remove.className = "inquiry-preview-remove";

      remove.dataset.removeInquiryImage = String(index);

      remove.setAttribute(
        "aria-label",
        `Remove ${entry.file.name}`
      );

      remove.textContent = "×";

      card.append(image, details, remove);

      inquiryImagePreviews.appendChild(card);
    });

    updateInquirySummary();
  }

  /* ---------- IMAGE SELECTION ---------- */

  inquiryImageInput?.addEventListener("change", () => {
    const incoming = Array.from(
      inquiryImageInput.files || []
    );

    let rejected = 0;

    incoming.forEach((file) => {
      const duplicate = inquiryImages.some((entry) =>
        entry.file.name === file.name &&
        entry.file.size === file.size &&
        entry.file.lastModified === file.lastModified
      );

      if (duplicate) return;

      if (
        ![
          "image/jpeg",
          "image/png",
          "image/webp"
        ].includes(file.type)
      ) {
        rejected++;
        return;
      }

      if (
        file.size > MAX_INQUIRY_IMAGE_SIZE ||
        inquiryImages.length >= MAX_INQUIRY_IMAGES
      ) {
        rejected++;
        return;
      }

      inquiryImages.push({
        file,
        url: URL.createObjectURL(file)
      });
    });

    syncInquiryImageInput();
    renderInquiryImagePreviews();

    if (rejected) {
      setInquiryStatus(
        "Some images were not added. You can select up to 5 images, each no larger than 5 MB, in JPG, PNG or WebP format.",
        true
      );
    } else {
      setInquiryStatus("");
    }
  });

  /* ---------- REMOVE SELECTED IMAGES ---------- */

  inquiryImagePreviews?.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const removeButton = target.closest(
      "[data-remove-inquiry-image]"
    );

    if (!removeButton) return;

    const index = Number(
      removeButton.dataset.removeInquiryImage
    );

    if (
      !Number.isInteger(index) ||
      !inquiryImages[index]
    ) {
      return;
    }

    URL.revokeObjectURL(inquiryImages[index].url);

    inquiryImages.splice(index, 1);

    syncInquiryImageInput();
    renderInquiryImagePreviews();

    setInquiryStatus("");
  });

  /* ---------- NEXT / BACK / EDIT CONTROLS ---------- */

  inquiryForm?.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const nextButton = target.closest("[data-inquiry-next]");
    const backButton = target.closest("[data-inquiry-back]");
    const editButton = target.closest("[data-inquiry-edit]");

    if (nextButton) {
      event.preventDefault();

      if (
        currentInquiryStep === 1 &&
        !validateInquiryDetails()
      ) {
        return;
      }

      if (
        currentInquiryStep === 2 &&
        !validateInquiryServices()
      ) {
        return;
      }

      if (
        currentInquiryStep === 3 &&
        !validateInquiryRequirements()
      ) {
        return;
      }

      if (currentInquiryStep < 4) {
        if (currentInquiryStep === 3) {
          updateInquirySummary();
        }

        updateInquiryProgress(currentInquiryStep + 1);

        const heading = $(
          ".inquiry-step.is-active h3",
          inquiryForm
        );

        heading?.setAttribute("tabindex", "-1");
        heading?.focus({ preventScroll: true });
      }

      return;
    }

    if (backButton) {
      event.preventDefault();

      if (currentInquiryStep > 1) {
        updateInquiryProgress(currentInquiryStep - 1);

        $(".inquiry-step.is-active h3", inquiryForm)
          ?.focus({ preventScroll: true });
      }

      return;
    }

    if (editButton) {
      event.preventDefault();

      const targetStep = Number(
        editButton.dataset.inquiryEdit
      );

      if (targetStep >= 1 && targetStep <= 3) {
        updateInquiryProgress(targetStep);

        $(".inquiry-step.is-active h3", inquiryForm)
          ?.focus({ preventScroll: true });
      }
    }
  });

  /* ---------- SERVICE SELECTION STYLING ---------- */

  inquiryForm?.addEventListener("change", (event) => {
    if (
      event.target instanceof HTMLInputElement &&
      event.target.name === "inquiryServices"
    ) {
      event.target
        .closest(".inquiry-service-option")
        ?.classList.toggle(
          "is-selected",
          event.target.checked
        );
    }
  });

  /* ---------- BACKEND ENQUIRY SUBMISSION ---------- */

  inquirySubmitButton?.addEventListener("click", async (event) => {
    event.preventDefault();

    if (inquirySubmitting || inquirySubmissionSucceeded) {
      return;
    }

    if (!validateInquiryDetails()) {
      updateInquiryProgress(1);
      validateInquiryDetails();
      return;
    }

    if (!validateInquiryServices()) {
      updateInquiryProgress(2);
      validateInquiryServices();
      return;
    }

    if (!validateInquiryRequirements()) {
      updateInquiryProgress(3);
      validateInquiryRequirements();
      return;
    }

    updateInquirySummary();

    const formData = new FormData();

    formData.append(
      "customerName",
      getInquiryFieldValue("#inquiryName")
    );

    formData.append(
      "customerPhone",
      getInquiryFieldValue("#inquiryPhone")
    );

    formData.append(
      "projectLocation",
      getInquiryFieldValue("#inquiryLocation")
    );

    formData.append(
      "projectDescription",
      getInquiryFieldValue("#inquiryDescription")
    );

    selectedInquiryServices().forEach((service) => {
      formData.append("inquiryServices", service);
    });

    inquiryImages.forEach((entry) => {
      formData.append("projectImages", entry.file);
    });

    inquirySubmitting = true;

    inquirySubmitButton.disabled = true;
    inquirySubmitButton.textContent = "SUBMITTING...";

    setInquiryStatus(
      "Submitting your enquiry securely..."
    );

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/enquiries`,
        {
          method: "POST",
          body: formData
        }
      );

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error(
          "The server returned an unexpected response."
        );
      }

      if (!response.ok) {
        throw new Error(
          data.detail || "Could not save your enquiry."
        );
      }

      if (!data.enquiry_id) {
        throw new Error(
          "The server did not return an Enquiry ID."
        );
      }

      inquirySubmissionSucceeded = true;

      setInquiryStatus(
        `Your enquiry has been saved successfully! Your Enquiry ID is ${data.enquiry_id}. Our team will contact you soon.`
      );

      inquirySubmitButton.textContent = "ENQUIRY SUBMITTED";
      inquirySubmitButton.disabled = true;

      console.log("Enquiry saved successfully:", data);

    } catch (error) {
      console.error("Enquiry submission error:", error);

      setInquiryStatus(
        `Your enquiry could not be saved. Please try again. ${error.message}`,
        true
      );

      inquirySubmitButton.textContent = "SUBMIT ENQUIRY";
      inquirySubmitButton.disabled = false;

    } finally {
      inquirySubmitting = false;
    }
  });

  /* ---------- INITIALISE INQUIRY FORM ---------- */

  if (inquiryForm) {
    inquiryImagePreviews?.classList.add(
      "inquiry-preview-grid"
    );

    updateInquiryProgress(1);
    updateInquirySummary();
    updateInquiryVisibleText();
    renderInquiryImagePreviews();
  }

  /* ---------- REVIEWS MODAL ---------- */

  const reviewWriteButton = $("#reviewWriteButton");
  const reviewModalClose = $("#reviewModalClose");
  const reviewForm = $("#reviewForm");
  const reviewRatingContainer = $("#reviewRating");
  const reviewFormStatus = $("#reviewFormStatus");
  const reviewDisclaimer = $("#reviewDisclaimer");

  const reviewStars = $$(".rating-star", reviewRatingContainer || document);

  let selectedReviewRating = 0;
  let previousReviewFocus = null;

  const reviewFocusableSelector =
    "button:not(:disabled), input:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex='-1'])";

  function openReviewModal() {
    if (!reviewOverlay || !reviewForm) return;

    if (
      menuOverlay?.classList.contains("open") ||
      projectOverlay?.classList.contains("open")
    ) {
      return;
    }

    previousReviewFocus = document.activeElement;

    reviewOverlay.classList.add("is-open");
    reviewOverlay.setAttribute("aria-hidden", "false");
    reviewOverlay.removeAttribute("inert");

    document.body.classList.add("review-modal-open");

    reviewModalClose?.focus({ preventScroll: true });

    refreshCursorAtPointer?.();
  }

  function closeReviewModal({ restoreFocus = true } = {}) {
    if (!reviewOverlay) return;

    reviewOverlay.classList.remove("is-open");
    reviewOverlay.setAttribute("aria-hidden", "true");
    reviewOverlay.setAttribute("inert", "");

    document.body.classList.remove("review-modal-open");

    if (
      restoreFocus &&
      previousReviewFocus instanceof HTMLElement
    ) {
      previousReviewFocus.focus({ preventScroll: true });
    }

    refreshCursorAtPointer?.();
  }

  reviewWriteButton?.addEventListener("click", openReviewModal);

  reviewModalClose?.addEventListener("click", () => {
    closeReviewModal();
  });

  reviewOverlay?.addEventListener("click", (event) => {
    if (event.target === reviewOverlay) {
      closeReviewModal();
    }
  });

  reviewOverlay?.addEventListener("keydown", (event) => {
    trapFocus(event, reviewOverlay, reviewFocusableSelector);
  });

  function updateReviewRating(rating) {
    selectedReviewRating = rating;

    reviewStars.forEach((star) => {
      const starRating = Number(star.dataset.rating);

      star.classList.toggle(
        "is-selected",
        starRating <= rating
      );

      star.setAttribute(
        "aria-checked",
        String(starRating === rating)
      );
    });
  }

  reviewStars.forEach((star, index) => {
    star.addEventListener("click", () => {
      updateReviewRating(Number(star.dataset.rating));
    });

    star.addEventListener("keydown", (event) => {
      if (
        !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)
      ) {
        return;
      }

      event.preventDefault();

      let nextIndex = index;

      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % reviewStars.length;
      }

      if (event.key === "ArrowLeft") {
        nextIndex =
          (index - 1 + reviewStars.length) % reviewStars.length;
      }

      if (event.key === "Home") {
        nextIndex = 0;
      }

      if (event.key === "End") {
        nextIndex = reviewStars.length - 1;
      }

      const nextStar = reviewStars[nextIndex];

      updateReviewRating(Number(nextStar.dataset.rating));
      nextStar.focus();
    });
  });

  if (reviewDisclaimer) {
  reviewDisclaimer.textContent = "";
}

  
reviewForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!reviewFormStatus) return;

  const name =
    $("#reviewName", reviewForm)?.value.trim() || "";

  const message =
    $("#reviewMessage", reviewForm)?.value.trim() || "";

  if (!name || !message) {
    reviewFormStatus.textContent =
      "Please complete your name and review.";
    return;
  }

  if (
    selectedReviewRating < 1 ||
    selectedReviewRating > 5
  ) {
    reviewFormStatus.textContent =
      "Please select a star rating before submitting.";

    reviewStars[0]?.focus();
    return;
  }

  const submitButton =
    reviewForm.querySelector('[type="submit"]');

  try {
    if (submitButton) submitButton.disabled = true;

    reviewFormStatus.textContent =
      "Submitting your review...";

    const response = await fetch(
      `${API_BASE_URL}/api/reviews`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          customer_name: name,
          rating: selectedReviewRating,
          message: message
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.detail || "Could not submit your review."
      );
    }

    reviewFormStatus.textContent =
      "Thank you! Your review has been submitted successfully and is waiting for admin approval.";

    reviewForm.reset();
    updateReviewRating(0);

  } catch (error) {
    console.error("Review submission error:", error);

    reviewFormStatus.textContent =
      error.message ||
      "Unable to submit your review. Please try again.";
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});


  /* ---------- LOAD APPROVED PUBLIC REVIEWS ---------- */

  async function loadApprovedReviews() {
    const reviewsList = $("#reviewsList");

    if (!reviewsList) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/reviews`
      );

      if (!response.ok) {
        throw new Error("Could not load published reviews.");
      }

      const reviews = await response.json();

      // Show the existing empty state if there are no approved reviews.
      if (!Array.isArray(reviews) || reviews.length === 0) {
        return;
      }

      reviewsList.replaceChildren();

      reviews.forEach((review) => {
        const card = document.createElement("article");
        card.className = "review-card";

        const stars = document.createElement("div");
        stars.className = "review-card-stars";
        stars.textContent =
          "★".repeat(Math.max(0, Math.min(5, Number(review.rating) || 0)));

        const message = document.createElement("p");
        message.className = "review-card-message";
        message.textContent = review.message || "";

        const footer = document.createElement("div");
        footer.className = "review-card-footer";

        const name = document.createElement("span");
        name.className = "review-card-name";
        name.textContent = review.customer_name || "Customer";

        const date = document.createElement("span");
        date.className = "review-card-date";

        if (review.created_at) {
          const reviewDate = new Date(review.created_at);

          date.textContent = Number.isNaN(reviewDate.getTime())
            ? ""
            : reviewDate.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
              });
        }

        footer.append(name, date);
        card.append(stars, message, footer);
        reviewsList.appendChild(card);
      });

    } catch (error) {
      console.error("Public reviews loading error:", error);
    }
  }

  loadApprovedReviews();


  /* ---------- CURRENT YEAR ---------- */

  const currentYear = $("#currentYear");

  if (currentYear) {
    currentYear.textContent =
      String(new Date().getFullYear());
  }

})();
