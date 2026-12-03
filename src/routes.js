// Le pagine del sito. Ogni voce diventa un file HTML già pronto in fase di build.
export const SITE = "https://stefanoferraro.dev";

export const ROUTES = [
  { path: "/", page: "home", lang: "it" },
  { path: "/en/", page: "home", lang: "en" },
  { path: "/blender/", page: "blender", lang: "it" },
  { path: "/en/blender/", page: "blender", lang: "en" },
];

export function routeFor(pathname) {
  const p = pathname.endsWith("/") ? pathname : pathname + "/";
  return ROUTES.find((r) => r.path === p) || ROUTES[0];
}

export function pathFor(page, lang) {
  return ROUTES.find((r) => r.page === page && r.lang === lang).path;
}
