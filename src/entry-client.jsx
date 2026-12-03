import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { routeFor } from "./routes.js";
import "./styles/global.css";

const { page, lang } = routeFor(window.location.pathname);
const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App page={page} lang={lang} />
  </StrictMode>
);

// In produzione la pagina arriva già renderizzata: React la "riattiva".
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
