// Un oggetto = una card nella sezione Lavori. Aggiungere un progetto = aggiungere una voce.
// "image" è l'anteprima in /public/assets/work/; senza immagine si può usare "visual" (disegno SVG).
export const projects = [
  {
    id: "concrete",
    href: "https://concretedreams.it/",
    external: true,
    image: "/assets/work/concretedreams.jpg",
    stack: ["Shopify", "E-commerce", "Blender"],
    it: {
      label: "Progetto reale · online",
      title: "Concrete Dreams",
      text: "Il negozio online di un brand streetwear, realizzato su Shopify. Il logo animato in homepage l'ho modellato e animato in Blender.",
    },
    en: {
      label: "Real project · live",
      title: "Concrete Dreams",
      text: "The online store of a streetwear brand, built on Shopify. I modelled and animated the logo on the homepage in Blender.",
    },
  },
  {
    id: "concrete-site",
    href: "/concretedreams/",
    external: false,
    image: "/assets/work/concretedreams-site.jpg",
    stack: ["HTML/CSS", "JavaScript", "IT/EN"],
    it: {
      label: "Progetto reale · nuovo sito",
      title: "Concrete Dreams, su misura",
      text: "Il nuovo sito del brand, scritto a mano senza framework: catalogo, carrello e due lingue, con il pagamento che passa al checkout di Shopify.",
    },
    en: {
      label: "Real project · new site",
      title: "Concrete Dreams, custom build",
      text: "The brand's new site, hand-written with no framework: catalogue, bag and two languages, with payment handed off to Shopify checkout.",
    },
  },
  {
    id: "workshop",
    href: "/workshop/",
    external: false,
    image: "/assets/work/workshop.jpg",
    stack: ["Three.js", "JavaScript", "3D"],
    it: {
      label: "Progetto di gruppo",
      title: "Presentazione 3D interattiva",
      text: "Per un workshop sulla manutenzione dei data center: 16 passi dentro un campus in 3D, con ridondanza, turni, KPI e una crisi simulata.",
    },
    en: {
      label: "Team project",
      title: "Interactive 3D presentation",
      text: "For a data center maintenance workshop: 16 steps through a 3D campus, covering redundancy, shifts, KPIs and a simulated crisis.",
    },
  },
  {
    id: "alacer",
    href: "https://stefano-ferraro.github.io/Alacer/",
    external: true,
    image: "/assets/work/alacer.jpg",
    stack: ["Landing page", "HTML/CSS"],
    it: {
      label: "Progetto scolastico",
      title: "ALACER",
      text: "Landing page per un'azienda immaginaria di networking per startup e piccoli brand.",
    },
    en: {
      label: "School project",
      title: "ALACER",
      text: "Landing page for a fictional networking company for startups and small brands.",
    },
  },
  {
    id: "esame",
    href: "/esame/",
    external: false,
    image: "/assets/work/esame.jpg",
    stack: ["Web design", "IT/EN"],
    it: {
      label: "Esame di maturità 2026",
      title: "Tesina di maturità",
      text: "Il sito che ho presentato all'esame, dedicato al web design.",
    },
    en: {
      label: "Final exam 2026",
      title: "Final exam project",
      text: "The website I presented at my final exam, focused on web design.",
    },
  },
  {
    id: "blender",
    href: { it: "/blender/", en: "/en/blender/" },
    external: false,
    image: "/assets/work/blender.jpg",
    stack: ["Blender", "3D"],
    it: {
      label: "3D personale",
      title: "Render Blender",
      text: "Modellazione, materiali e luci: render e animazioni fatti nel tempo libero.",
    },
    en: {
      label: "Personal 3D",
      title: "Blender renders",
      text: "Modelling, materials and lighting: renders and animations made in my free time.",
    },
  },
];
