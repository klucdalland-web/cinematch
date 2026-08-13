import { tmdbApi } from "../api/tmdb.js";
import { escapeHtml, formatRating, getRatingClass, yearFromDate } from "../utils/helpers.js";

export function createMovieCard(movie, index = 0) {
  const poster = tmdbApi.imageUrl(movie.poster_path);
  const ratingClass = getRatingClass(movie.vote_average);
  const article = document.createElement("article");
  article.className = "movie-card";
  article.style.animationDelay = `${Math.min(index, 12) * 40}ms`;

  article.innerHTML = `
    <div class="movie-card__link">
      ${
        poster
          ? `<img class="movie-card__poster" src="${poster}" alt="Affiche de ${escapeHtml(
              movie.title
            )}" loading="lazy" />`
          : `<div class="movie-card__poster movie-card__poster--empty">Pas d'affiche</div>`
      }
    </div>
    <div class="movie-card__meta">
      <h3 class="movie-card__title">${escapeHtml(movie.title)}</h3>
      <div class="movie-card__info">
        <span class="movie-card__rating ${ratingClass}">${formatRating(movie.vote_average)}</span>
        <span>${yearFromDate(movie.release_date)}</span>
      </div>
    </div>
  `;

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
