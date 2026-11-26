/* Noty Website Interactions · noty.odqin.space
 * Shared navbar, language switcher, mobile drawer, FAQ accordion, copy email,
 * scroll reveals, and live interactive Noty Side Panel preview on index.html.
 */
(function () {
  "use strict";

  const i18n = window.NotyI18n;
  const t = (key) => (i18n ? i18n.t(key) : key);
  const isRtl = () => document.documentElement.dir === "rtl";

  // Preserve active ?lang= query across internal sub-page links
  function syncInternalLinks() {
    const lang = i18n ? i18n.getLang() : "en";
    document.querySelectorAll("a[data-site-link]").forEach((a) => {
      const base = a.getAttribute("data-site-link");
      if (!base) return;
      if (lang === "en") {
        a.setAttribute("href", base);
      } else {
        const [pathPart, hashPart] = base.split("#");
        const sep = pathPart.includes("?") ? "&" : "?";
        a.setAttribute(
          "href",
          `${pathPart}${sep}lang=${encodeURIComponent(lang)}${hashPart ? "#" + hashPart : ""}`
        );
      }
    });
  }

  // 1. Sticky Header Scroll State
  function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 2. Language Switcher Dropdown
  function initLangDropdown() {
    const wraps = document.querySelectorAll("[data-lang-wrap]");
    wraps.forEach((wrap) => {
      const trigger = wrap.querySelector("[data-lang-trigger]");
      const menu = wrap.querySelector("[data-lang-menu]");
      if (!trigger || !menu) return;

      const setOpen = (open) => {
        wrap.classList.toggle("open", open);
        trigger.setAttribute("aria-expanded", open ? "true" : "false");
      };

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const next = !wrap.classList.contains("open");
        wraps.forEach((w) => {
          w.classList.remove("open");
          const tr = w.querySelector("[data-lang-trigger]");
          if (tr) tr.setAttribute("aria-expanded", "false");
        });
        setOpen(next);
      });

      menu.querySelectorAll("[data-lang-opt]").forEach((opt) => {
        opt.addEventListener("click", () => {
          const code = opt.getAttribute("data-lang-opt");
          if (i18n && code) i18n.setLang(code);
          setOpen(false);
        });
      });
    });

    document.addEventListener("click", () => {
      wraps.forEach((w) => {
        w.classList.remove("open");
        const tr = w.querySelector("[data-lang-trigger]");
        if (tr) tr.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        wraps.forEach((w) => {
          w.classList.remove("open");
          const tr = w.querySelector("[data-lang-trigger]");
          if (tr) tr.setAttribute("aria-expanded", "false");
        });
      }
    });
  }

  // 3. Mobile Drawer
  function initMobileMenu() {
    const btn = document.querySelector("[data-menu-toggle]");
    const drawer = document.querySelector("[data-mobile-drawer]");
    if (!btn || !drawer) return;

    btn.addEventListener("click", () => {
      const open = !drawer.classList.contains("open");
      drawer.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. FAQ Accordion
  function initFaq() {
    const items = document.querySelectorAll("[data-faq-item]");
    items.forEach((item) => {
      const btn = item.querySelector("[data-faq-btn]");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const willOpen = !item.classList.contains("open");
        items.forEach((other) => {
          other.classList.remove("open");
          const ob = other.querySelector("[data-faq-btn]");
          if (ob) ob.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // 5. Copy Email Button (Support & Privacy pages)
  function initCopyButtons() {
    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      const email = btn.getAttribute("data-copy-email") || "rynbadreddine18@gmail.com";
      const labelEl = btn.querySelector("[data-copy-label]") || btn;
      let timer = null;

      btn.addEventListener("click", async () => {
        let copied = false;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
            copied = true;
          }
        } catch (_) {}

        if (!copied) {
          const ta = document.createElement("textarea");
          ta.value = email;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.top = "0";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.focus();
          ta.select();
          try {
            copied = document.execCommand("copy");
          } catch (_) {}
          ta.remove();
        }

        if (copied) {
          labelEl.textContent = t("sup_mail_copied");
          btn.classList.add("copied");
          clearTimeout(timer);
          timer = setTimeout(() => {
            labelEl.textContent = t("sup_mail_copy");
            btn.classList.remove("copied");
          }, 2200);
        }
      });
    });
  }

  // 6. Scroll Reveal Observer
  function initReveals() {
    const els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("in");
      } else {
        obs.observe(el);
      }
    });
  }

  // 7. Interactive Hero Noty Side Panel Preview (index.html)
  function initHeroPreview() {
    const panel = document.querySelector("[data-demo-panel]");
    if (!panel) return;

    const segBtns = Array.from(panel.querySelectorAll("[data-demo-filter]"));
    const segThumb = panel.querySelector("[data-demo-thumb]");
    const cards = Array.from(panel.querySelectorAll("[data-demo-card]"));
    const countEl = panel.querySelector("[data-demo-count]");
    const themeBtn = panel.querySelector("[data-demo-theme]");
    const askOpenBtn = panel.querySelector("[data-demo-ask-open]");
    const askBackBtn = panel.querySelector("[data-demo-ask-back]");
    const askChips = Array.from(panel.querySelectorAll("[data-demo-ask-chip]"));
    const askUserBubble = panel.querySelector("[data-demo-ask-u]");
    const askAiBubble = panel.querySelector("[data-demo-ask-a]");
    const askSourceTitle = panel.querySelector("[data-demo-ask-src]");
    const savePageBtn = panel.querySelector("[data-demo-save-page]");
    const clipBtn = document.querySelector("[data-demo-clip]");
    const clippedCard = panel.querySelector('[data-demo-card="clipped"]');

    let activeFilter = "all";
    let activeAskMode = "tasks";
    let clippedVisible = false;

    const SUN_SVG =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
    const MOON_SVG =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

    function updateSegThumb() {
      const idx = segBtns.findIndex(
        (b) => b.getAttribute("data-demo-filter") === activeFilter
      );
      if (segThumb && idx >= 0) {
        const sign = isRtl() ? -1 : 1;
        segThumb.style.transform = `translateX(${sign * idx * 100}%)`;
      }
    }

    function applyFilter() {
      let visible = 0;
      cards.forEach((card) => {
        const type = card.getAttribute("data-card-type");
        const isClipped = card.getAttribute("data-demo-card") === "clipped";
        const allowed = !isClipped || clippedVisible;
        const match =
          allowed && (activeFilter === "all" || type === activeFilter);
        card.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });
      if (countEl) {
        countEl.textContent = `${visible} ${t("demo_items_count")}`;
      }
      segBtns.forEach((b) => {
        const on = b.getAttribute("data-demo-filter") === activeFilter;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      updateSegThumb();
    }

    segBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-demo-filter") || "all";
        applyFilter();
      });
    });

    // Checklist interactivity synced with floating Launch Checklist progress badge
    const taskBtns = Array.from(panel.querySelectorAll("[data-demo-task]"));
    const progressFill = panel.querySelector("[data-demo-pfill]");
    const progressLabel = panel.querySelector("[data-demo-plabel]");
    const floatPct = document.querySelector("[data-float-pct]");
    const floatBar = document.querySelector("[data-float-bar]");
    const floatSub = document.querySelector("[data-float-sub]");

    function getCompletedTasks() {
      return taskBtns.filter((b) => b.classList.contains("checked")).length;
    }

    function updateAskContent() {
      if (!askUserBubble || !askAiBubble || !askSourceTitle) return;
      const done = getCompletedTasks();
      const total = taskBtns.length;
      if (activeAskMode === "tasks") {
        askUserBubble.textContent = t("demo_ask_q1");
        askAiBubble.textContent =
          done === total ? t("demo_ask_a1_all") : t("demo_ask_a1");
        askSourceTitle.textContent = t("demo_note1_title");
      } else {
        askUserBubble.textContent = t("demo_ask_q2");
        askAiBubble.textContent = t("demo_ask_a2");
        askSourceTitle.textContent = t("demo_link1_title");
      }
      askChips.forEach((c) => {
        c.classList.toggle(
          "active",
          c.getAttribute("data-demo-ask-chip") === activeAskMode
        );
      });
    }

    function updateProgress() {
      const total = taskBtns.length || 3;
      const done = getCompletedTasks();
      const pct = Math.round((done / total) * 100);
      const full = done === total;

      if (progressFill) {
        progressFill.style.width = `${pct}%`;
        progressFill.classList.toggle("full", full);
      }
      if (progressLabel) {
        progressLabel.textContent = `${done}/${total} ${t("demo_tasks_unit")}`;
      }
      if (floatPct) floatPct.textContent = `${pct}%`;
      if (floatBar) {
        floatBar.style.width = `${pct}%`;
        floatBar.classList.toggle("full", full);
      }
      if (floatSub) {
        floatSub.textContent = `${done}/${total} ${t("hero_progress_done")}`;
      }
      updateAskContent();
    }

    taskBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = !btn.classList.contains("checked");
        btn.classList.toggle("checked", next);
        btn.setAttribute("aria-pressed", next ? "true" : "false");
        updateProgress();
      });
    });

    // Light <-> Matte Charcoal Dark inside preview
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const dark = !panel.classList.contains("is-dark");
        panel.classList.toggle("is-dark", dark);
        themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
        themeBtn.innerHTML = dark ? SUN_SVG : MOON_SVG;
      });
    }

    // Ask My Notes view inside preview
    if (askOpenBtn) {
      askOpenBtn.addEventListener("click", () => {
        panel.classList.add("ask-open");
        updateAskContent();
      });
    }
    if (askBackBtn) {
      askBackBtn.addEventListener("click", () => {
        panel.classList.remove("ask-open");
      });
    }
    askChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        activeAskMode = chip.getAttribute("data-demo-ask-chip") || "tasks";
        updateAskContent();
      });
    });

    // Clip / Save Page interactivity
    function triggerClip() {
      if (!clippedCard) return;
      clippedVisible = true;
      panel.classList.remove("ask-open");
      if (activeFilter === "links") activeFilter = "all";
      applyFilter();
      if (savePageBtn) {
        savePageBtn.classList.add("saved");
        const span = savePageBtn.querySelector("span");
        if (span) span.textContent = t("demo_saved_page");
      }
      if (clipBtn) {
        clipBtn.textContent = t("hero_clip_saved");
      }
    }

    if (clipBtn) clipBtn.addEventListener("click", triggerClip);
    if (savePageBtn) savePageBtn.addEventListener("click", triggerClip);

    applyFilter();
    updateProgress();

    document.addEventListener("noty:langchange", () => {
      applyFilter();
      updateProgress();
      if (clippedVisible && savePageBtn) {
        const span = savePageBtn.querySelector("span");
        if (span) span.textContent = t("demo_saved_page");
      }
      if (clippedVisible && clipBtn) {
        clipBtn.textContent = t("hero_clip_saved");
      }
    });
  }

  // 8. Bento Interactive Checklist
  function initBentoChecklist() {
    document.querySelectorAll("[data-bento-task]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = !btn.classList.contains("checked");
        btn.classList.toggle("checked", next);
        btn.setAttribute("aria-pressed", next ? "true" : "false");
      });
    });
  }

  // 9. Staggered How It Works Mode Toggle (Side Panel <-> Classic Popup)
  function initHowItWorks() {
    const root = document.querySelector("[data-how-root]");
    if (!root) return;
    const btns = Array.from(root.querySelectorAll("[data-how-mode]"));
    const thumb = root.querySelector("[data-how-thumb]");
    let mode = "sp";

    function render() {
      const idx = mode === "pop" ? 1 : 0;
      if (thumb) {
        const sign = isRtl() ? -1 : 1;
        thumb.style.transform = `translateX(${sign * idx * 100}%)`;
      }
      btns.forEach((b) => {
        const on = b.getAttribute("data-how-mode") === mode;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });

      const prefix = mode === "pop" ? "how_pop_" : "how_sp_";
      [1, 2, 3].forEach((n) => {
        const h = root.querySelector(`[data-how-h="${n}"]`);
        const p = root.querySelector(`[data-how-p="${n}"]`);
        if (h) h.textContent = t(`${prefix}${n}_h`);
        if (p) p.textContent = t(`${prefix}${n}_p`);
      });
    }

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-how-mode") || "sp";
        render();
      });
    });

    render();
    document.addEventListener("noty:langchange", render);
  }

  // 10. Matte Charcoal On-Device AI Prompt Showcase
  function initAiShowcase() {
    const root = document.querySelector("[data-ai-demo]");
    if (!root) return;
    const tabs = Array.from(root.querySelectorAll("[data-ai-tab]"));
    const qEl = root.querySelector("[data-ai-q]");
    const aEl = root.querySelector("[data-ai-a]");
    const sEl = root.querySelector("[data-ai-s]");
    let current = "1";

    function render() {
      if (qEl) qEl.textContent = t(`ai_q_${current}`);
      if (aEl) aEl.textContent = t(`ai_a_${current}`);
      if (sEl) sEl.textContent = t(`ai_s_${current}`);
      tabs.forEach((tab) => {
        const on = tab.getAttribute("data-ai-tab") === current;
        tab.classList.toggle("active", on);
        tab.setAttribute("aria-selected", on ? "true" : "false");
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        current = tab.getAttribute("data-ai-tab") || "1";
        render();
      });
    });

    render();
    document.addEventListener("noty:langchange", render);
  }

  // Boot everything after DOM ready
  function boot() {
    if (i18n) i18n.apply();
    syncInternalLinks();
    initHeaderScroll();
    initLangDropdown();
    initMobileMenu();
    initFaq();
    initCopyButtons();
    initHeroPreview();
    initBentoChecklist();
    initHowItWorks();
    initAiShowcase();
    initReveals();

    document.addEventListener("noty:langchange", syncInternalLinks);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
