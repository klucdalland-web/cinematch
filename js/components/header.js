import { favoritesService } from "../services/favorites.js";

export function updateFavoritesBadge() {
  const badge = document.getElementById("favorites-count");
  if (!badge) return;

  const count = favoritesService.count();
  badge.hidden = count === 0;
  badge.textContent = String(count);
}

export function setActiveNav(routeName) {
  document.querySelectorAll(".nav__link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.route === routeName);
  });
}

import { router } from "../router.js";

export function initHeader() {
  updateFavoritesBadge();
  window.addEventListener("favorites:change", updateFavoritesBadge);
  // mobile nav toggle
  const toggle = document.getElementById("nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    // create backdrop if missing
    let backdrop = document.getElementById("nav-backdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "nav-backdrop";
      backdrop.className = "nav-backdrop";
      document.body.appendChild(backdrop);
    }

    const openNav = () => {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      backdrop.classList.add("is-visible");
    };

    const closeNav = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      backdrop.classList.remove("is-visible");
    };

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      if (nav.classList.contains("is-open")) closeNav();
      else openNav();
    });

    // handle link clicks: use router.navigate to avoid missed default navigation
    nav.querySelectorAll(".nav__link").forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href") || "#/";
        // allow normal behavior for external links
        if (href.startsWith("http") || link.target === "_blank") return;
        e.preventDefault();
        const path = href.replace(/^#/, "");
        router.navigate(path);
        closeNav();
      });
    });

    // close on backdrop click
    backdrop.addEventListener("click", closeNav);

    // close on ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
      }
    });
  }
}
