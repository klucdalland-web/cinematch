import { router } from "./router.js";
import { initHeader } from "./components/header.js";
import { renderHomePage } from "./pages/home.js";
import { renderFavoritesPage } from "./pages/favorites.js";

const app = document.getElementById("app");

function init() {
  initHeader();

  router.add(/^\/$/, () => renderHomePage(app));
  router.add(/^\/favorites\/?$/, () => renderFavoritesPage(app));

  router.start();
}

init();
