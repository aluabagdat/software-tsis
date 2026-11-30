(function () {
  "use strict";

  function setupMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) {
      return;
    }

    function updateToggleLabel(isOpen) {
      if (window.PortfolioI18n && typeof window.PortfolioI18n.t === "function") {
        var key = isOpen ? "a11y.closeMenu" : "a11y.openMenu";
        toggle.setAttribute("aria-label", window.PortfolioI18n.t(key));
      }
    }

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("is-open", open);
      updateToggleLabel(open);
    }

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!expanded);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && nav.classList.contains("is-open")) {
        setOpen(false);
      }
    });

    document.addEventListener("portfolio:langchange", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      updateToggleLabel(expanded);
    });
  }

  function applyStaggerDelays(items) {
    var parentGroups = new Map();

    items.forEach(function (el) {
      var container = el.parentElement || document.body;
      var count = parentGroups.get(container) || 0;
      var delayMs = Math.min(count * 60, 180);
      el.style.setProperty("--reveal-delay", delayMs + "ms");
      parentGroups.set(container, count + 1);
    });
  }

  function revealAllImmediately(items) {
    document.documentElement.classList.remove("js-enhanced");
    items.forEach(function (el) {
      el.style.removeProperty("--reveal-delay");
      el.classList.add("is-visible");
    });
  }

  function setupScrollReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) {
      return;
    }

    var motionQuery =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)");

    if ((motionQuery && motionQuery.matches) || !("IntersectionObserver" in window)) {
      revealAllImmediately(items);
      return;
    }

    try {
      applyStaggerDelays(items);
      document.documentElement.classList.add("js-enhanced");

      var observer = new IntersectionObserver(
        function (entries, obs) {
          var batchIndex = 0;
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              if (!entry.target.style.getPropertyValue("--reveal-delay")) {
                entry.target.style.setProperty("--reveal-delay", Math.min(batchIndex * 60, 180) + "ms");
              }
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
              batchIndex += 1;
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
      );

      items.forEach(function (el) {
        observer.observe(el);
      });

      if (motionQuery && typeof motionQuery.addEventListener === "function") {
        motionQuery.addEventListener("change", function (event) {
          if (event.matches) {
            revealAllImmediately(items);
            observer.disconnect();
          }
        });
      }
    } catch (_err) {
      revealAllImmediately(items);
    }
  }

  function init() {
    setupMobileNav();
    setupScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
