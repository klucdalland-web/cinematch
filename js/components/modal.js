import { tmdbApi } from "../api/tmdb.js";
import {
  escapeHtml,
  formatRating,
  getRatingClass,
  yearFromDate,
} from "../utils/helpers.js";

let root;
let dialog;
let onKeyDown;

function ensureRoot() {
  root = document.getElementById("modal-root");
  if (!root) return null;
  return root;
}

function lockScroll(locked) {
  document.body.classList.toggle("modal-open", locked);
}

export function closeMovieModal() {
  const el = ensureRoot();
  if (!el) return;

  el.hidden = true;
  el.innerHTML = "";
  lockScroll(false);

  if (onKeyDown) {
    document.removeEventListener("keydown", onKeyDown);
    onKeyDown = null;
  }
}

function bindCloseHandlers() {
  const el = ensureRoot();
  el.querySelector("[data-modal-close]")?.addEventListener("click", closeMovieModal);

  onKeyDown = (event) => {
    if (event.key === "Escape") closeMovieModal();
  };
  document.addEventListener("keydown", onKeyDown);
}

export async function openMovieModal(movieId, preview = {}) {
  const el = ensureRoot();
  if (!el) return;

  lockScroll(true);
  el.hidden = false;
  el.innerHTML = `
    <button class="modal__backdrop" type="button" data-modal-close aria-label="Fermer"></button>
    <div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button class="modal__close" type="button" data-modal-close aria-label="Fermer">×</button>
      <div class="modal__loading">
        <div class="loader__reel" aria-hidden="true" style="margin:0 auto 1rem"></div>
        <p>Chargement…</p>
      </div>
    </div>
  `;
  bindCloseHandlers();
  dialog = el.querySelector(".modal__dialog");

  try {
    const movie = await tmdbApi.getMovieDetails(movieId);
    const poster = tmdbApi.imageUrl(movie.poster_path || preview.poster_path);
    const ratingClass = getRatingClass(movie.vote_average);

    dialog.innerHTML = `
      <button class="modal__close" type="button" data-modal-close aria-label="Fermer">×</button>
      <div class="modal__header">
        ${
          poster
            ? `<img class="modal__poster" src="${poster}" alt="" />`
            : `<div class="modal__poster"></div>`
        }
        <div>
          <h2 class="modal__title" id="modal-title">${escapeHtml(movie.title)}</h2>
          <div class="modal__meta">
            <span class="movie-card__rating ${ratingClass}">${formatRating(
              movie.vote_average
            )}</span>
            <span>${yearFromDate(movie.release_date)}</span>
          </div>
          <div class="modal__genres">
            ${(movie.genres || [])
              .map((genre) => `<span class="chip">${escapeHtml(genre.name)}</span>`)
              .join("") || `<span class="chip">Genre inconnu</span>`}
          </div>
        </div>
      </div>
      <section class="modal__section">
        <h3>Synopsis</h3>
        <p class="modal__overview">
          ${escapeHtml(movie.overview || "Pas de synopsis.")}
        </p>
      </section>
    `;

    dialog.querySelector("[data-modal-close]")?.addEventListener("click", closeMovieModal);
  } catch (error) {
    dialog.innerHTML = `
      <button class="modal__close" type="button" data-modal-close aria-label="Fermer">×</button>
      <div class="modal__error">
        <p class="state-panel__title">Erreur</p>
        <p>${escapeHtml(error.message)}</p>
      </div>
    `;
    dialog.querySelector("[data-modal-close]")?.addEventListener("click", closeMovieModal);
  }
}
