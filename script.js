/* ═══════════════════════════════════════════
   POLYMATHS CLUB — script.js
   ═══════════════════════════════════════════ */

/* ── 1. CUSTOM CURSOR ── */
(function initCursor() {
  const cursor = document.getElementById("cursor");
  const dot = document.getElementById("cursorDot");
  if (!cursor || !dot) return;

  let mouseX = 0,
    mouseY = 0;
  let cursorX = 0,
    cursorY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  });

  // Smooth lag for outer ring
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.14;
    cursorY += (mouseY - cursorY) * 0.14;
    cursor.style.left = cursorX + "px";
    cursor.style.top = cursorY + "px";
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover state on interactive elements
  document
    .querySelectorAll(
      "a, button, .pillar-card, .project-card, .member-card, .session-item, .filter-btn",
    )
    .forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("hovered"));
      el.addEventListener("mouseleave", () =>
        cursor.classList.remove("hovered"),
      );
    });
})();

/* ── 2. SCROLL PROGRESS BAR ── */
(function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  window.addEventListener(
    "scroll",
    () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + "%";
    },
    { passive: true },
  );
})();

/* ── 3. NAV SCROLL SHADOW + ACTIVE LINK ── */
(function initNav() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll("[data-nav]");
  const sections = {};

  navLinks.forEach((link) => {
    const id = link.getAttribute("data-nav");
    const el = document.getElementById(id);
    if (el) sections[id] = el;
  });

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Shadow on scroll
          navbar.classList.toggle("scrolled", window.scrollY > 10);

          // Active section highlight
          let current = "";
          Object.entries(sections).forEach(([id, el]) => {
            const top = el.getBoundingClientRect().top;
            if (top <= 100) current = id;
          });

          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("data-nav") === current,
            );
          });

          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true },
  );
})();

/* ── 4. MOBILE HAMBURGER MENU ── */
(function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");
  const links = document.querySelectorAll(".mobile-link");
  if (!hamburger || !menu) return;

  function close() {
    hamburger.classList.remove("open");
    menu.classList.remove("open");
    document.body.style.overflow = "";
  }

  hamburger.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  links.forEach((link) => link.addEventListener("click", close));
})();

/* ── 5. PARALLAX DOT GRID ── */
(function initParallax() {
  const grid = document.getElementById("bgGrid");
  if (!grid) return;

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      grid.style.transform = `translateY(${y * 0.25}px)`;
    },
    { passive: true },
  );
})();

/* ── 6. REVEAL ON SCROLL ── */
(function initReveal() {
  const elements = document.querySelectorAll("[data-reveal]");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
  );

  elements.forEach((el) => observer.observe(el));
})();

/* ── 7. ANIMATED COUNTER ── */
(function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const duration = 900;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.round(easeOut(progress) * target) + "+";
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + "+";
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((el) => observer.observe(el));
})();

/* ── 8. TYPEWRITER TERMINAL ── */
(function initTerminal() {
  const terminal = document.getElementById("terminal");
  const heroVisual = terminal?.closest(".hero-visual");
  const terminalHeader = terminal?.querySelector(".terminal-header");
  const body = document.getElementById("terminalBody");
  if (!body || !terminal || !heroVisual || !terminalHeader) return;

  const lines = [
    { type: "comment", text: "# Polymaths session log" },
    { type: "blank" },
    { type: "cmd", prompt: ">", text: "club.init()" },
    {
      type: "output",
      text: "Polymaths online at Lycée Abou Hayane Tawhidi",
    },
    { type: "blank" },
    { type: "cmd", prompt: ">", text: "focus = ['science', 'code', 'nature', 'space']" },
    { type: "accent", text: "[ note ] stars, moon, Artemis II, and build-to-learn" },
    {
      type: "warn",
      text: "[ live ] lightning demos | build session | knowledge swap",
    },
    { type: "success", text: "[ ok ] ideas moving into prototypes" },
    { type: "blank" },
    { type: "cmd", prompt: ">", text: "network.attach('Hack Club')" },
    { type: "success", text: "[ ok ] global builder network connected" },
    { type: "blank" },
    { type: "comment", text: "# next step: build something real" },
    { type: "cursor" },
  ];

  const CHAR_DELAY = 28;
  const LINE_DELAY = 80;

  function renderLine(line) {
    const el = document.createElement("span");
    el.className = "t-line";

    if (line.type === "blank") {
      el.innerHTML = "&nbsp;";
      return el;
    }
    if (line.type === "cursor") {
      el.innerHTML =
        '<span class="t-prompt">➜</span> <span class="t-cursor"></span>';
      return el;
    }

    const classMap = {
      comment: "t-comment",
      output: "t-output",
      success: "t-success",
      accent: "t-accent",
      warn: "t-warn",
    };

    if (line.type === "cmd") {
      el.innerHTML = `<span class="t-prompt">${line.prompt}</span> `;
      return el; // text typed below
    }

    el.className = `t-line ${classMap[line.type] || ""}`;
    return el;
  }

  async function typeText(el, text, charDelay) {
    for (const ch of text) {
      el.textContent += ch;
      await new Promise((r) => setTimeout(r, charDelay + Math.random() * 12));
    }
  }

  async function run() {
    // Small pause before starting
    await new Promise((r) => setTimeout(r, 600));

    for (const line of lines) {
      const el = renderLine(line);
      body.appendChild(el);
      body.scrollTop = body.scrollHeight;

      if (line.type === "cmd") {
        const textNode = document.createElement("span");
        textNode.className = "t-cmd";
        el.appendChild(textNode);
        await typeText(textNode, line.text, CHAR_DELAY);
      } else if (line.type !== "blank" && line.type !== "cursor") {
        await typeText(el, line.text, CHAR_DELAY * 0.6);
      }

      await new Promise((r) => setTimeout(r, LINE_DELAY));
    }
  }

  // Only start when terminal is in view
  const obs = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        run();
        obs.disconnect();
      }
    },
    { threshold: 0.3 },
  );

  obs.observe(body);
})();

/* ── 9. DRAGGABLE HERO TERMINAL ── */
(function initDraggableTerminal() {
  const terminal = document.getElementById("terminal");
  const terminalShell = document.getElementById("terminalShell");
  const heroRight = terminal?.closest(".hero-right");
  const heroVisual = terminal?.closest(".hero-visual");
  const terminalHeader = terminal?.querySelector(".terminal-header");
  if (!terminal || !terminalShell || !heroRight || !heroVisual || !terminalHeader) return;

  let activePointerId = null;
  let startX = 0;
  let startY = 0;
  let originX = 0;
  let originY = 0;
  let offsetX = 0;
  let offsetY = 0;

  function getBounds() {
    const heroWidth = heroRight.clientWidth;
    const heroHeight = heroRight.clientHeight;
    const terminalWidth = terminalShell.offsetWidth;
    const terminalHeight = terminalShell.offsetHeight;
    const horizontalPadding = 24;
    const verticalPadding = 20;

    return {
      minX: -Math.max(0, (heroWidth - terminalWidth) / 2 - horizontalPadding),
      maxX: Math.max(0, (heroWidth - terminalWidth) / 2 - horizontalPadding),
      minY: -Math.max(0, (heroHeight - terminalHeight) / 2 - verticalPadding),
      maxY: Math.max(0, (heroHeight - terminalHeight) / 2 - verticalPadding),
    };
  }

  function clampOffsets() {
    const bounds = getBounds();
    offsetX = Math.min(bounds.maxX, Math.max(bounds.minX, offsetX));
    offsetY = Math.min(bounds.maxY, Math.max(bounds.minY, offsetY));
    terminalShell.style.setProperty("--terminal-x", `${offsetX}px`);
    terminalShell.style.setProperty("--terminal-y", `${offsetY}px`);
  }

  function stopDrag() {
    activePointerId = null;
    terminal.classList.remove("dragging");
    document.body.style.userSelect = "";
  }

  terminalHeader.addEventListener("pointerdown", (event) => {
    if (window.innerWidth <= 860) return;

    activePointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    originX = offsetX;
    originY = offsetY;

    terminal.classList.add("dragging");
    document.body.style.userSelect = "none";
    terminalHeader.setPointerCapture(event.pointerId);
  });

  terminalHeader.addEventListener("pointermove", (event) => {
    if (event.pointerId !== activePointerId) return;

    offsetX = originX + (event.clientX - startX);
    offsetY = originY + (event.clientY - startY);
    clampOffsets();
  });

  terminalHeader.addEventListener("pointerup", (event) => {
    if (event.pointerId !== activePointerId) return;
    stopDrag();
  });

  terminalHeader.addEventListener("pointercancel", (event) => {
    if (event.pointerId !== activePointerId) return;
    stopDrag();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth <= 860) {
      offsetX = 0;
      offsetY = 0;
    }
    clampOffsets();
  });

  clampOffsets();
})();

/* ── 10. PROJECT FILTER ── */
(function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      cards.forEach((card) => {
        const status = card.getAttribute("data-status");
        const show = filter === "all" || status === filter;

        if (show) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
})();

/* ── 11. SMOOTH ANCHOR SCROLL ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const navH =
        parseInt(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--nav-h",
          ),
          10,
        ) || 64;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
})();
