import { tmdbApi } from "../api/tmdb.js";
import { favoritesService } from "../services/favorites.js";
import {
  escapeHtml,
  formatRating,
  getRatingClass,
  yearFromDate,
} from "../utils/helpers.js";
import { showToast } from "./toast.js";
import { openMovieModal } from "./modal.js";

function heartIcon(filled) {
  return filled
    ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21s-7.2-4.35-9.6-8.4C.6 9.3 2.1 5.8 5.4 5.1c1.8-.4 3.6.3 4.7 1.7 1.1-1.4 2.9-2.1 4.7-1.7 3.3.7 4.8 4.2 3 7.5C19.2 16.65 12 21 12 21z"/></svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12.1 8.1c.8-1.4 2.4-2.3 4.1-2 2.7.5 3.9 3.2 2.5 5.7-1.7 3-5.7 6.1-6.6 6.8-.9-.7-4.9-3.8-6.6-6.8C4 9.3 5.2 6.6 7.9 6.1c1.7-.3 3.3.6 4.2 2z"/></svg>`;
}

export function createMovieCard(movie, index = 0) {
  const poster = tmdbApi.imageUrl(movie.poster_path);
  const isFav = favoritesService.isFavorite(movie.id);
  const ratingClass = getRatingClass(movie.vote_average);
  const article = document.createElement("article");
  article.className = "movie-card";
  article.style.animationDelay = `${Math.min(index, 12) * 40}ms`;

  article.innerHTML = `
    <button class="movie-card__fav ${isFav ? "is-active" : ""}" type="button" aria-label="${
      isFav ? "Retirer des favoris" : "Ajouter aux favoris"
    }" data-fav-id="${movie.id}">
      ${heartIcon(isFav)}
    </button>
    <button class="movie-card__link" type="button" data-open-modal="${movie.id}" aria-label="Voir les détails de ${escapeHtml(
      movie.title
    )}">
      ${
        poster
          ? `<img class="movie-card__poster" src="${poster}" alt="Affiche de ${escapeHtml(
              movie.title
            )}" loading="lazy" />`
          : `<div class="movie-card__poster movie-card__poster--empty">Pas d'affiche</div>`
      }
    </button>
    <div class="movie-card__meta">
      <h3 class="movie-card__title">${escapeHtml(movie.title)}</h3>
      <div class="movie-card__info">
        <span class="movie-card__rating ${ratingClass}">${formatRating(
          movie.vote_average
        )}</span>
        <span>${yearFromDate(movie.release_date)}</span>
      </div>
    </div>
  `;

  const favBtn = article.querySelector("[data-fav-id]");
  favBtn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const { added } = favoritesService.toggle(movie);
    favBtn.classList.toggle("is-active", added);
    favBtn.setAttribute(
      "aria-label",
      added ? "Retirer des favoris" : "Ajouter aux favoris"
    );
    favBtn.innerHTML = heartIcon(added);
    showToast(added ? "Ajouté" : "Retiré");
  });

  article.querySelector("[data-open-modal]").addEventListener("click", () => {
    openMovieModal(movie.id, movie);
  });

  return article;
}

export function renderMovieGrid(container, movies) {
  container.innerHTML = "";
  if (!movies.length) {
    container.innerHTML = `
      <div class="state-panel">
        <p class="state-panel__title">Aucun film trouvé</p>
        <p>Aucun résultat.</p>
      </div>
    `;
    return;
  }

  const grid = document.createElement("div");
  grid.className = "movie-grid";
  movies.forEach((movie, index) => {
    grid.appendChild(createMovieCard(movie, index));
  });
  container.appendChild(grid);
}

export function renderSkeletonGrid(container, count = 8) {
  const grid = document.createElement("div");
  grid.className = "movie-grid skeleton-grid";
  grid.innerHTML = Array.from({ length: count })
    .map(
      () => `
      <div class="movie-card">
        <div class="skeleton skeleton--poster"></div>
        <div class="skeleton skeleton--line"></div>
        <div class="skeleton skeleton--line-sm"></div>
      </div>
    `
    )
    .join("");
  container.innerHTML = "";
  container.appendChild(grid);
}
