import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { renderHead } from "./lib/head.js";

export function render(route) {
  return {
    html: renderToString(<App page={route.page} lang={route.lang} />),
    head: renderHead(route),
  };
}
