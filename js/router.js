const routes = [];

export const router = {
  add(pattern, handler) {
    routes.push({ pattern, handler });
  },

  parse() {
    const hash = window.location.hash.replace(/^#/, "") || "/";
    const path = hash.startsWith("/") ? hash : `/${hash}`;

    for (const route of routes) {
      const match = path.match(route.pattern);
      if (match) {
        return route.handler(match.groups || {});
      }
    }

    return routes[0]?.handler({}) ?? Promise.resolve();
  },

  navigate(path) {
    window.location.hash = path.startsWith("#") ? path : `#${path}`;
  },

  start() {
    window.addEventListener("hashchange", () => this.parse());
    return this.parse();
  },
};
