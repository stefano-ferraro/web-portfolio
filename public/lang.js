/* --------------------------------------------------------------------------
   Selettore IT/EN condiviso (home, blender/).
   Uso: SFLang.init({ it: {...}, en: {...} })
   Attributi supportati: data-i18n (testo), data-i18n-aria-label, data-i18n-alt.
   La lingua è salvata nella stessa chiave usata da esame/script.js.
   -------------------------------------------------------------------------- */
(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-lang";

  function getStored() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      if (v === "it" || v === "en") return v;
    } catch (e) { /* storage non disponibile */ }
    return "it";
  }

  function store(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  function init(dict) {
    function t(lang, key) {
      return (dict[lang] && dict[lang][key]) || dict.it[key] || key;
    }

    function apply(lang) {
      document.documentElement.lang = lang;

      var title = dict[lang]["meta.title"];
      if (title) document.title = title;
      var desc = document.querySelector('meta[name="description"]');
      if (desc && dict[lang]["meta.description"]) desc.setAttribute("content", dict[lang]["meta.description"]);

      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        el.textContent = t(lang, el.getAttribute("data-i18n"));
      });
      document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
        el.setAttribute("aria-label", t(lang, el.getAttribute("data-i18n-aria-label")));
      });
      document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
        el.setAttribute("alt", t(lang, el.getAttribute("data-i18n-alt")));
      });
      document.querySelectorAll("[data-lang]").forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
      });
    }

    var current = getStored();
    apply(current);

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-lang");
        if (!dict[next] || next === current) return;
        current = next;
        store(next);
        apply(next);
      });
    });

    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    return { t: function (key) { return t(current, key); }, lang: function () { return current; } };
  }

  window.SFLang = { init: init };
})();
