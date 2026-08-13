import { CONFIG } from "../config.js";

function read() {
  try {
    const raw = localStorage.getItem(CONFIG.FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function write(favorites) {
  localStorage.setItem(CONFIG.FAVORITES_KEY, JSON.stringify(favorites));
  window.dispatchEvent(new CustomEvent("favorites:change", { detail: favorites }));
}

export const favoritesService = {
  getAll() {
    return read();
  },

  count() {
    return read().length;
  },

  isFavorite(id) {
    return read().some((movie) => movie.id === Number(id));
  },

  toggle(movie) {
    const favorites = read();
    const id = Number(movie.id);
    const index = favorites.findIndex((item) => item.id === id);

    if (index >= 0) {
      favorites.splice(index, 1);
      write(favorites);
      return { added: false, favorites };
    }

    favorites.unshift({
      id,
      title: movie.title,
      poster_path: movie.poster_path,
      vote_average: movie.vote_average,
      release_date: movie.release_date,
    });
    write(favorites);
    return { added: true, favorites };
  },
};
