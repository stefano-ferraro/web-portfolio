import { pathFor } from "../routes.js";

const LANG_KEY = "portfolio-lang";
const remember = (l) => { try { localStorage.setItem(LANG_KEY, l); } catch { /* storage non disponibile */ } };

export default function Nav({ t, lang, page }) {
  const home = pathFor("home", lang);
  const anchor = (id) => (page === "home" ? `#${id}` : `${home}#${id}`);
  return (
    <header className="nav">
      <a className="skip" href="#main">{t.a11y.skip}</a>
      <div className="wrap nav__inner">
        <a className="brand" href={page === "home" ? "#top" : home} aria-label={t.a11y.home}>
          <img src="/assets/logo.png" alt="" width="30" height="30" />
          <span>stefano<b>.</b>ferraro</span>
        </a>
        <nav aria-label={t.a11y.nav}>
          <ul className="nav__links">
            <li><a href={anchor("lavori")}>{t.nav.work}</a></li>
            <li><a href={anchor("competenze")}>{t.nav.skills}</a></li>
            <li><a href={anchor("metodo")}>{t.nav.method}</a></li>
            <li><a href={anchor("chi-sono")}>{t.nav.about}</a></li>
          </ul>
        </nav>
        <div className="lang" role="group" aria-label={t.a11y.lang}>
          {["it", "en"].map((l) => (
            <a key={l} href={pathFor(page, l)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined} onClick={() => remember(l)}>
              {l.toUpperCase()}
            </a>
          ))}
        </div>
        <a className="btn btn--primary btn--sm nav__cta" href={anchor("contatti")}>{t.nav.cta}</a>
      </div>
    </header>
  );
}
