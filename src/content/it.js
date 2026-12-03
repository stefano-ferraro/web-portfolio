import { LINKEDIN_URL, GITHUB_URL } from "./shared.js";

export default {
  lang: "it",
  meta: {
    home: {
      title: "Stefano Ferraro — Web, reti e 3D · Milano",
      description:
        "Portfolio di Stefano Ferraro, perito informatico a Milano: siti web, e-commerce su Shopify, reti e sistemi, modellazione 3D con Blender e Three.js.",
    },
    blender: {
      title: "Blender — render e animazioni 3D · Stefano Ferraro",
      description: "Render e animazioni realizzati in Blender: modellazione, materiali, luci.",
    },
  },
  a11y: {
    skip: "Vai al contenuto",
    nav: "Navigazione principale",
    lang: "Lingua",
    home: "Stefano Ferraro, torna all'inizio",
  },
  nav: { work: "Lavori", skills: "Competenze", method: "Metodo", about: "Chi sono", cta: "Contatti" },

  hero: {
    prompt: "stefano.ferraro — web · reti · 3D · Milano",
    title: ["Costruisco siti,", "reti e scene 3D", "che funzionano davvero."],
    lead:
      "Sono Stefano, perito informatico a Milano. Lavoro sulle infrastrutture IT e nel tempo libero progetto siti web, configuro reti e modello in 3D. Qui sotto trovi quello che ho costruito.",
    primary: "Guarda i lavori",
    secondary: "Contattami",
    status: "online da Milano · IT / EN",
    canvas: "Animazione: una piccola rete di dispositivi collegati, con segnali che viaggiano tra i nodi.",
  },
  ticker: ["React", "JavaScript", "HTML / CSS", "Shopify", "Three.js", "Blender", "Java", "SQL", "Git", "Linux", "SSH", "Cisco", "Reti", "Unity"],

  skills: {
    label: "Competenze",
    title: "Cosa so fare.",
    proof: "Visto in",
    items: [
      {
        id: "web",
        tag: "01 / web",
        title: "Web",
        lead: "Siti veloci e curati, dal codice scritto a mano ai negozi online.",
        points: [
          "HTML, CSS, JavaScript e React",
          "Negozio online su Shopify",
          "Siti in due lingue, accessibili e veloci da telefono",
          "Git, GitHub e pubblicazione automatica",
        ],
        proof: "Concrete Dreams, ALACER, questo sito",
      },
      {
        id: "net",
        tag: "02 / reti",
        title: "Reti e sistemi",
        lead: "La parte che non si vede: reti, server e sistemi che devono restare accesi.",
        points: [
          "Reti Cisco: indirizzamento e switching",
          "Linux, SSH e riga di comando",
          "Hardware e sistemi operativi",
          "Monitoraggio di infrastrutture IT H24",
        ],
        proof: "CCNA, IT Essentials, lavoro in data center",
      },
      {
        id: "3d",
        tag: "03 / 3d",
        title: "3D e visual",
        lead: "Modellazione e animazione per spiegare un'idea meglio di una slide.",
        points: [
          "Blender: modellazione, materiali, luci e render",
          "Animazioni, come il logo di Concrete Dreams",
          "Scene 3D interattive nel browser con Three.js",
          "Basi di Unity",
        ],
        proof: "Render Blender, presentazione 3D, l'inizio di questa pagina",
      },
    ],
  },

  method: {
    label: "Metodo",
    title: "Come lavoro, passo per passo.",
    steps: [
      { n: "01", title: "Capire", text: "Prima di scrivere codice chiedo a cosa serve davvero e chi lo userà." },
      { n: "02", title: "Progettare", text: "Disegno la struttura e scelgo strumenti semplici, facili da mantenere." },
      { n: "03", title: "Costruire", text: "Procedo a piccoli passi, provo spesso e mostro i progressi." },
      { n: "04", title: "Documentare", text: "Lascio note chiare e tutto in ordine, così chiunque può riprendere il lavoro." },
    ],
  },

  work: {
    label: "Lavori",
    title: "Quello che ho costruito.",
    note: "Progetti reali, scolastici e personali: ognuno ha la sua etichetta.",
    external: "si apre in una nuova scheda",
  },

  about: {
    photoAlt: "Stefano Ferraro, di notte davanti all'Arco di Trionfo a Parigi",
    photoPlace: "Parigi",
    label: "Chi sono",
    title: "Curioso di come funzionano le cose dietro le quinte.",
    text: [
      "Mi sono diplomato perito in Informatica e Telecomunicazioni nel 2026 e oggi lavoro come Data Center Trainee, sulle infrastrutture IT che devono restare accese giorno e notte.",
      "Da lì porto un'abitudine: niente improvvisazione. Documento quello che faccio, prevedo un piano B e lascio tutto in ordine. Nel tempo libero costruisco siti, sperimento con il 3D e imparo cose nuove.",
    ],
    rack: "6U · online",
    units: [
      { k: "Lavoro", v: "Data Center Trainee (apprendistato)", m: "Infrastrutture IT critiche · Milano · dal 2026" },
      { k: "Lavoro", v: "Cameriere / Chef de rang", m: "Ristorazione · 2025–2026 · ritmo alto, lavoro di squadra" },
      { k: "Diploma", v: "Perito in Informatica e Telecomunicazioni", m: "ITIS E. Torricelli, Milano · 2026" },
      { k: "Cisco", v: "CCNA: Introduction to Networks", m: "Reti, indirizzamento, switching" },
      { k: "Cisco", v: "IT Essentials 7", m: "Hardware, sistemi operativi, assistenza" },
      { k: "Lingue", v: "Cambridge B2 First", m: "Italiano e inglese" },
    ],
  },

  contact: {
    label: "Contatti",
    title: "Parliamone.",
    lead: "Per un progetto, una collaborazione o anche solo per scambiare due idee: scrivimi.",
    cmd: "contatta --stefano",
    email: "email",
    emailHint: "attiva JavaScript per vedere l'indirizzo, oppure scrivimi su LinkedIn",
    copy: "copia",
    copied: "copiata",
    write: "scrivi",
    linkedin: "linkedin",
    open: "apri",
    zone: "base",
    zoneValue: "Milano · italiano e inglese",
    subject: "Ciao Stefano",
    linkedinUrl: LINKEDIN_URL,
    githubUrl: GITHUB_URL,
  },

  footer: { place: "Milano", made: "Fatto a mano con React. Niente cookie, niente tracciamento." },

  blender: {
    back: "Torna al sito",
    eyebrow: "3D · tempo libero",
    title: "Blender",
    lead: "Render e animazioni fatti in Blender per imparare: modellazione, materiali, luci e compositing.",
    images: "Render",
    videos: "Animazioni",
    open: "Apri render",
    alt: "Render Blender",
    video: "Animazione",
    videoFallback: "Il tuo browser non riproduce questo video.",
    lb: { label: "Visualizzatore immagini", close: "Chiudi", prev: "Precedente", next: "Successiva" },
  },
};
