import { CONFIG } from "../config.js";

class TmdbApi {
  constructor() {
    this.baseUrl = CONFIG.TMDB_BASE_URL;
    this.accessToken = CONFIG.TMDB_ACCESS_TOKEN;
    this.language = CONFIG.LANGUAGE;
  }

  get isConfigured() {
    return Boolean(this.accessToken && this.accessToken.startsWith("eyJ"));
  }

  async request(endpoint, params = {}) {
    if (!this.isConfigured) {
      throw new Error("Token TMDB manquant dans js/config.js");
    }

    const url = new URL(`${this.baseUrl}${endpoint}`);
    url.searchParams.set("language", this.language);

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${this.accessToken}`,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("Token TMDB invalide");
      }
      throw new Error(`Erreur API (${response.status})`);
    }

    return response.json();
  }

  getPopularMovies(page = 1) {
    return this.request("/movie/popular", { page });
  }

  searchMovies(query, page = 1) {
    return this.request("/search/movie", { query, page, include_adult: false });
  }

  getMovieDetails(id) {
    return this.request(`/movie/${id}`, {
      append_to_response: "credits,videos",
    });
  }

  getTrendingMovies() {
    return this.request("/trending/movie/week");
  }

  imageUrl(path, size = CONFIG.POSTER_SIZE) {
    if (!path) return null;
    return `${CONFIG.TMDB_IMAGE_BASE}/${size}${path}`;
  }
}

export const tmdbApi = new TmdbApi();
