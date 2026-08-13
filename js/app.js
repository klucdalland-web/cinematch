import { router } from "./router.js";
import { initHeader } from "./components/header.js";
import { renderHomePage } from "./pages/home.js";

const app = document.getElementById("app");

function init() {
  initHeader();
  router.add(/^\/$/, () => renderHomePage(app));
  router.start();
}

init();
