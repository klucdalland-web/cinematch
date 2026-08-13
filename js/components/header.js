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

export function initHeader() {
  updateFavoritesBadge();
  window.addEventListener("favorites:change", updateFavoritesBadge);
}
