import { CONFIG } from "../config.js";
import { debounce } from "../utils/helpers.js";

export function createSearchBar({ placeholder, onSearch, initialValue = "" }) {
  const wrapper = document.createElement("div");
  wrapper.className = "search";
  wrapper.innerHTML = `
    <svg class="search__icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
    <label class="sr-only" for="movie-search">Rechercher un film</label>
    <input
      id="movie-search"
      class="search__input"
      type="search"
      placeholder="${placeholder}"
      value="${initialValue}"
      autocomplete="off"
    />
    <button class="search__clear" type="button" hidden aria-label="Effacer la recherche">×</button>
  `;

  const input = wrapper.querySelector("input");
  const clearBtn = wrapper.querySelector(".search__clear");

  const syncClear = () => {
    clearBtn.hidden = !input.value;
  };

  const runSearch = debounce((value) => onSearch(value.trim()), CONFIG.DEBOUNCE_MS);

  input.addEventListener("input", () => {
    syncClear();
    runSearch(input.value);
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    syncClear();
    onSearch("");
    input.focus();
  });

  syncClear();
  return wrapper;
}
