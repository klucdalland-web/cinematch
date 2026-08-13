import { favoritesService } from "../services/favorites.js";
import { renderMovieGrid } from "../components/movieCard.js";
import { setActiveNav } from "../components/header.js";

export function renderFavoritesPage(root) {
  setActiveNav("favorites");

  const favorites = favoritesService.getAll();

  root.innerHTML = `
    <section class="favorites-page">
      <div class="favorites-page__intro">
        <h1>Mes favoris</h1>
        <p>${favorites.length} film${favorites.length > 1 ? "s" : ""} enregistré${
          favorites.length > 1 ? "s" : ""
        }</p>
      </div>
      <div id="favorites-list"></div>
    </section>
  `;

  const list = root.querySelector("#favorites-list");

  if (!favorites.length) {
    list.innerHTML = `
      <div class="favorites-empty">
        <h2>Pas encore de favoris</h2>
        <p>Clique sur le cœur d’un film pour l’ajouter ici.</p>
        <a class="btn btn--primary" href="#/">Retour</a>
      </div>
    `;
    return;
  }

  renderMovieGrid(list, favorites);

  window.addEventListener(
    "favorites:change",
    () => {
      if (window.location.hash.includes("favorites")) {
        renderFavoritesPage(root);
      }
    },
    { once: true }
  );
}
