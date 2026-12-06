/* =========================================
   GLASSORA — INTERACTIONS & FUNCTIONALITY
========================================= */

(() => {
  "use strict";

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
      const isActive = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("active", isActive);
    });

    menuLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("active", isActive);
    });
  }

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

  function updateScrollState() {
    const scrollTop = window.scrollY;
    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      scrollHeight > 0 ? Math.min((scrollTop / scrollHeight) * 100, 100) : 0;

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
        interactive instanceof HTMLButtonElement && interactive.disabled;

      document.body.classList.toggle(
        "cursor-hover",
        Boolean(interactive) && !isDisabled
      );
    }

    refreshCursorAtPointer = () => {
      if (!cursorVisible) return;
      const elementUnderPointer = document.elementFromPoint(targetX, targetY);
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
        menuPreviewImage.style.backgroundImage = `url("${preview.image}")`;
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
    trapFocus(
      event,
      menuOverlay,
      "a[href], button:not(:disabled)"
    );
  });


  /* ---------- PROJECT DATA ---------- */

  /*
    Each project has its own unique ID.
    This prevents two projects using the same
    image from opening the wrong preview.
  */

  const projects = [
    // RAILINGS — 5 PROJECTS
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

    // SHOWERS — 5 PROJECTS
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

    // PARTITIONS — 5 PROJECTS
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

    // SPECIAL WORKS — 5 PROJECTS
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
    viewsTag.textContent = `${String(project.images.length).padStart(2, "0")} VIEWS`;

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
      const countText = String(filteredProjects.length).padStart(2, "0");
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

    const trigger = target.closest("[data-service-filter], [data-service-row]");
    if (!trigger) return;

    const category =
      trigger.dataset.serviceFilter || trigger.dataset.serviceRow;
    filterAndJumpToGallery(category);
  });


  /* ---------- GALLERY PREVIOUS / NEXT ---------- */

  function scrollGallery(direction) {
    if (!galleryTrack) return;

    const firstCard = $(".project-card", galleryTrack);
    if (!firstCard) return;

    const styles = window.getComputedStyle(galleryTrack);
    const gap = parseFloat(styles.columnGap || styles.gap) || 24;
    const amount = firstCard.getBoundingClientRect().width + gap;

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
    if (!currentProject || !projectMainImage || !projectImageCounter) return;

    const images = currentProject.images;
    currentImageIndex = (index + images.length) % images.length;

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

    if (projectTitle) projectTitle.textContent = project.title;
    if (projectDescription) projectDescription.textContent = project.description;
    if (projectCategory) {
      projectCategory.textContent = getCategoryName(project.category);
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
    if (!thumb || thumb.dataset.imageIndex === undefined) return;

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

    if (event.key === "Escape" && menuOverlay?.classList.contains("open")) {
      closeMenu();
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

  /*
    Add your real contact information here.

    Instagram:
    Example: "https://www.instagram.com/yourusername"

    WhatsApp:
    Use country code followed by phone number.
    Example: "919876543210"

    Phone:
    Example: "+919876543210"
  */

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

  const whatsappDigits = contactDetails.whatsapp.replace(/\D/g, "");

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



  /* ---------- FLOATING REVIEW WIDGET ---------- */

  const reviewWidget = $("#reviewWidget");
  const reviewTrigger = $("#reviewTrigger");
  const reviewPanel = $("#reviewPanel");
  const reviewClose = $("#reviewClose");
  const reviewForm = $("#reviewForm");
  const reviewRating = $("#reviewRating");
  const reviewFormStatus = $("#reviewFormStatus");
  const reviewDisclaimer = $(".review-disclaimer", reviewForm || document);

  let selectedReviewRating = 0;
  let previousReviewFocus = null;

  const reviewFocusableSelector =
    "button:not(:disabled), input:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex='-1'])";

  function openReviewWidget() {
    if (!reviewWidget || !reviewPanel || !reviewTrigger) return;

    // Keep the floating panel from remaining open behind another overlay.
    if (menuOverlay?.classList.contains("open") ||
        projectOverlay?.classList.contains("open")) {
      return;
    }

    previousReviewFocus = document.activeElement;
    reviewPanel.classList.add("is-open");
    reviewPanel.setAttribute("aria-hidden", "false");
    reviewPanel.removeAttribute("inert");
    reviewTrigger.setAttribute("aria-expanded", "true");

    reviewClose?.focus({ preventScroll: true });
    refreshCursorAtPointer?.();
  }

  function closeReviewWidget({ restoreFocus = true } = {}) {
    if (!reviewPanel || !reviewTrigger) return;

    reviewPanel.classList.remove("is-open");
    reviewPanel.setAttribute("aria-hidden", "true");
    reviewPanel.setAttribute("inert", "");
    reviewTrigger.setAttribute("aria-expanded", "false");

    if (restoreFocus && previousReviewFocus instanceof HTMLElement) {
      previousReviewFocus.focus({ preventScroll: true });
    }

    refreshCursorAtPointer?.();
  }

  reviewTrigger?.addEventListener("click", () => {
    if (reviewPanel?.classList.contains("is-open")) {
      closeReviewWidget();
    } else {
      openReviewWidget();
    }
  });

  reviewClose?.addEventListener("click", () => {
    closeReviewWidget();
  });

  reviewPanel?.addEventListener("click", (event) => {
    if (event.target === reviewPanel) {
      closeReviewWidget();
    }
  });

  reviewPanel?.addEventListener("keydown", (event) => {
    trapFocus(event, reviewPanel, reviewFocusableSelector);
  });

  // Star selection
  const reviewStars = $$(".rating-star", reviewRating || document);

  function updateReviewRating(rating) {
    selectedReviewRating = rating;

    reviewStars.forEach((star) => {
      const starRating = Number(star.dataset.rating);
      const isSelected = starRating <= rating;

      star.classList.toggle("is-selected", isSelected);
      star.setAttribute("aria-checked", String(starRating === rating));
    });
  }

  reviewStars.forEach((star, index) => {
    star.addEventListener("click", () => {
      updateReviewRating(Number(star.dataset.rating));
    });

    star.addEventListener("keydown", (event) => {
      if (
        event.key !== "ArrowRight" &&
        event.key !== "ArrowLeft" &&
        event.key !== "Home" &&
        event.key !== "End"
      ) {
        return;
      }

      event.preventDefault();

      let nextIndex = index;

      if (event.key === "ArrowRight") nextIndex = (index + 1) % reviewStars.length;
      if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + reviewStars.length) % reviewStars.length;
      }
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = reviewStars.length - 1;

      const nextStar = reviewStars[nextIndex];
      updateReviewRating(Number(nextStar.dataset.rating));
      nextStar.focus();
    });
  });

  // Explain the current frontend-only demo state clearly.
  if (reviewDisclaimer) {
    reviewDisclaimer.textContent =
      "Demo only: reviews are not saved or sent yet. Backend connection is needed.";
  }

  reviewForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!reviewFormStatus) return;

    const nameInput = $("#reviewName", reviewForm);
    const messageInput = $("#reviewMessage", reviewForm);
    const name = nameInput?.value.trim() || "";
    const message = messageInput?.value.trim() || "";

    if (!name || !message) {
      reviewFormStatus.textContent = "Please complete your name and review.";
      return;
    }

    if (selectedReviewRating < 1 || selectedReviewRating > 5) {
      reviewFormStatus.textContent = "Please select a star rating before submitting.";
      reviewStars[0]?.focus();
      return;
    }

    // No backend is connected yet, so do not pretend this was stored.
    reviewFormStatus.textContent =
      "Thanks for trying the review form! This demo does not save or publish reviews yet.";

    reviewForm.reset();
    updateReviewRating(0);
  });


  /* ---------- CURRENT YEAR ---------- */

  const currentYear = $("#currentYear");

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }
})();
