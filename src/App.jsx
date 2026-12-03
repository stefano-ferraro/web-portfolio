import Home from "./pages/Home.jsx";
import Blender from "./pages/Blender.jsx";
import { content } from "./content/index.js";

export default function App({ page, lang }) {
  const t = content[lang];
  return page === "blender" ? <Blender t={t} lang={lang} /> : <Home t={t} lang={lang} />;
}
