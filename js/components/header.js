export function setActiveNav(routeName) {
  document.querySelectorAll(".nav__link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.route === routeName);
  });
}

export function initHeader() {}
