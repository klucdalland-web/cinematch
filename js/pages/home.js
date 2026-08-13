import { tmdbApi } from "../api/tmdb.js";
import { createSearchBar } from "../components/search.js";
import { renderMovieGrid, renderSkeletonGrid } from "../components/movieCard.js";
import { setActiveNav } from "../components/header.js";

export async function renderHomePage(root) {
  setActiveNav("home");

  root.innerHTML = `
    <section class="hero" aria-label="Accueil CinéMatch">
      <div class="hero__media" id="hero-media"></div>
      <div class="hero__content">
        <h1 class="hero__brand">CinéMatch</h1>
        <p class="hero__tagline">Films populaires, recherche et favoris.</p>
        <div id="hero-search"></div>
      </div>
    </section>

    <section class="section" aria-labelledby="catalog-title">
      <div class="catalog-toolbar">
        <div class="section__head" style="margin:0">
          <h2 class="section__title" id="catalog-title">Films populaires</h2>
        </div>
      </div>
      <div id="catalog"></div>
      <div class="pagination" id="pagination" hidden>
        <button class="btn btn--ghost" type="button" id="prev-page">Précédent</button>
        <span class="pagination__label" id="page-label">Page 1</span>
        <button class="btn btn--ghost" type="button" id="next-page">Suivant</button>
      </div>
    </section>
  `;

  const catalog = root.querySelector("#catalog");
  const titleEl = root.querySelector("#catalog-title");
  const pagination = root.querySelector("#pagination");
  const pageLabel = root.querySelector("#page-label");
  const prevBtn = root.querySelector("#prev-page");
  const nextBtn = root.querySelector("#next-page");
  const heroMedia = root.querySelector("#hero-media");

  let query = "";
  let page = 1;
  let totalPages = 1;

  async function load() {
    renderSkeletonGrid(catalog);
    pagination.hidden = true;

    try {
      const data = query
        ? await tmdbApi.searchMovies(query, page)
        : await tmdbApi.getPopularMovies(page);

      totalPages = Math.min(data.total_pages || 1, 500);
      titleEl.textContent = query
        ? `Résultats pour « ${query} »`
        : "Films populaires";

      renderMovieGrid(catalog, data.results || []);

      if ((data.results || []).length) {
        pagination.hidden = false;
        pageLabel.textContent = `Page ${page} / ${totalPages}`;
        prevBtn.disabled = page <= 1;
        nextBtn.disabled = page >= totalPages;
      }

      if (!query && page === 1 && data.results?.[0]?.backdrop_path) {
        const backdrop = tmdbApi.imageUrl(
          data.results[0].backdrop_path,
          "w1280"
        );
        heroMedia.innerHTML = `<img src="${backdrop}" alt="" />`;
      }
    } catch (error) {
      catalog.innerHTML = `
        <div class="state-panel state-panel--error">
          <p class="state-panel__title">Erreur de chargement</p>
          <p>${error.message}</p>
        </div>
      `;
    }
  }

  const searchBar = createSearchBar({
    placeholder: "Rechercher un titre…",
    onSearch: (value) => {
      query = value;
      page = 1;
      load();
    },
  });
  root.querySelector("#hero-search").appendChild(searchBar);

  prevBtn.addEventListener("click", () => {
    if (page > 1) {
      page -= 1;
      load();
      catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  nextBtn.addEventListener("click", () => {
    if (page < totalPages) {
      page += 1;
      load();
      catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  await load();
}
