// Un oggetto = una card nella sezione Lavori. Aggiungere un progetto = aggiungere una voce.
// "visual" sceglie l'anteprima: un'immagine in /public/assets/work/ oppure un disegno SVG.
export const projects = [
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
    id: "concrete",
    href: "https://stefano-ferraro.github.io/ConcreteDreams/",
    external: true,
    visual: "shop",
    stack: ["UI", "HTML/CSS", "JavaScript"],
    it: {
      label: "Esercizio di redesign",
      title: "Concrete Dreams",
      text: "Concept e redesign di un brand streetwear: identità visiva, interfaccia e frontend.",
    },
    en: {
      label: "Redesign exercise",
      title: "Concrete Dreams",
      text: "Concept and redesign of a streetwear brand: visual identity, interface and frontend.",
    },
  },
  {
    id: "alacer",
    href: "https://stefano-ferraro.github.io/Alacer/",
    external: true,
    visual: "landing",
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
    visual: "doc",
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
