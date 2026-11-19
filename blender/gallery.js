(function () {
  "use strict";

  /* ── Lingua (IT/EN) ───────────────────────────────────────────────────── */
  SFLang.init({
    it: {
      "meta.title": "Blender Gallery — Stefano Ferraro",
      "meta.description": "Blender Gallery — render 3D, animazioni e sperimentazioni di Stefano Ferraro.",
      "skip": "Vai al contenuto",
      "nav.label": "Navigazione principale",
      "nav.lang": "Lingua",
      "nav.back": "Portfolio",
      "head.eyebrow": "3D & Creatività",
      "head.lead": "Render, animazioni e sperimentazioni realizzati in Blender nel tempo libero. Ogni lavoro fa parte di un percorso personale di esplorazione della grafica 3D — modellazione, materiali, luci e compositing.",
      "images.title": "Render & Immagini",
      "images.open1": "Apri render 1",
      "images.open2": "Apri render 2",
      "videos.title": "Animazioni & Video",
      "videos.fallback": "Il tuo browser non supporta il tag video.",
      "videos.caption1": "Animazione 1",
      "lb.label": "Visualizzatore immagini",
      "lb.close": "Chiudi",
      "lb.prev": "Immagine precedente",
      "lb.next": "Immagine successiva",
      "footer.place": "Milano, Italia"
    },
    en: {
      "meta.title": "Blender Gallery — Stefano Ferraro",
      "meta.description": "Blender Gallery — 3D renders, animations and experiments by Stefano Ferraro.",
      "skip": "Skip to content",
      "nav.label": "Main navigation",
      "nav.lang": "Language",
      "nav.back": "Portfolio",
      "head.eyebrow": "3D & Creativity",
      "head.lead": "Renders, animations and experiments made in Blender in my free time. Each piece is part of a personal journey into 3D graphics — modelling, materials, lighting and compositing.",
      "images.title": "Renders & Images",
      "images.open1": "Open render 1",
      "images.open2": "Open render 2",
      "videos.title": "Animations & Video",
      "videos.fallback": "Your browser does not support the video tag.",
      "videos.caption1": "Animation 1",
      "lb.label": "Image viewer",
      "lb.close": "Close",
      "lb.prev": "Previous image",
      "lb.next": "Next image",
      "footer.place": "Milan, Italy"
    }
  });

  /* ── Lightbox (images only) ────────────────────────────────────────────── */
  const imageItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox   = document.getElementById("lightbox");
  const lbImg      = document.getElementById("lb-img");
  const lbClose    = document.getElementById("lb-close");
  const lbPrev     = document.getElementById("lb-prev");
  const lbNext     = document.getElementById("lb-next");
  const lbCounter  = document.getElementById("lb-counter");
  const lbImgWrap  = document.getElementById("lb-img-wrap");

  if (!lightbox || !lbImg || !lbClose || !imageItems.length) return;

  /* Build array of { src, alt } from image items */
  const images = imageItems.map(function (item) {
    const img = item.querySelector("img");
    return { src: img ? img.src : "", alt: img ? img.alt : "" };
  });

  let currentIndex = 0;
  let lastFocused  = null;

  function updateCounter() {
    if (lbCounter) lbCounter.textContent = (currentIndex + 1) + " / " + images.length;
  }

  function showImage(index) {
    lbImg.src = images[index].src;
    lbImg.alt = images[index].alt;
    updateCounter();
    /* Hide prev/next when there is only one image */
    if (lbPrev) lbPrev.style.display = images.length < 2 ? "none" : "";
    if (lbNext) lbNext.style.display = images.length < 2 ? "none" : "";
  }

  function openLightbox(index) {
    lastFocused  = document.activeElement;
    currentIndex = index;
    showImage(index);
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  }

  /* Ogni miniatura è un <button>: Invio/Spazio funzionano nativamente */
  imageItems.forEach(function (item, index) {
    item.addEventListener("click", function () { openLightbox(index); });
  });

  /* Lightbox controls */
  lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", prevImage);
  if (lbNext) lbNext.addEventListener("click", nextImage);

  /* Click backdrop (not the image) to close */
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox || e.target === lbImgWrap) closeLightbox();
  });

  /* Keyboard navigation */
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape")     { closeLightbox(); }
    if (e.key === "ArrowLeft")  { prevImage(); }
    if (e.key === "ArrowRight") { nextImage(); }
  });

  /* Touch swipe support */
  var touchStartX = 0;
  lightbox.addEventListener("touchstart", function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) nextImage();
    else prevImage();
  }, { passive: true });
})();
