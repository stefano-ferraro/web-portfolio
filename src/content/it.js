import { LINKEDIN_URL, GITHUB_URL } from "./shared.js";

export default {
  lang: "it",
  meta: {
    home: {
      title: "Stefano Ferraro — Siti web e reti per attività a Milano",
      description:
        "Siti web veloci, reti e Wi-Fi che funzionano, backup e assistenza IT per negozi, studi e piccole attività a Milano. Preventivo gratuito.",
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
    menu: "Menu",
  },
  nav: { services: "Servizi", method: "Metodo", work: "Lavori", about: "Chi sono", contact: "Contatti", cta: "Scrivimi" },

  hero: {
    prompt: "stefano.ferraro — web & IT · Milano",
    title: ["Siti web e reti", "per attività che", "non si possono fermare."],
    lead:
      "Sono Stefano, perito informatico a Milano. Creo siti veloci che fanno trovare la tua attività online e metto in ordine la rete del tuo negozio o ufficio, così tutto funziona e tu pensi al resto.",
    primary: "Chiedi un preventivo gratuito",
    secondary: "Guarda i lavori",
    status: "disponibile per nuovi progetti",
    canvas: "Animazione: una piccola rete di dispositivi collegati, con segnali che viaggiano tra i nodi.",
  },
  ticker: ["Siti vetrina", "Landing page", "Restyling", "SEO locale", "Google Business", "Wi-Fi", "Rete ufficio", "NAS", "Backup", "Assistenza PC", "Linux", "Cisco"],

  services: {
    label: "Servizi",
    title: "Due cose, fatte bene.",
    items: [
      {
        id: "web",
        tag: "01 / web",
        title: "Siti web",
        lead: "Il tuo biglietto da visita online: chiaro, veloce da telefono, facile da trovare su Google.",
        points: [
          "Sito vetrina o landing page su misura",
          "Restyling di un sito vecchio o lento",
          "Dominio, hosting ed email professionale configurati",
          "SEO di base e scheda Google Business",
        ],
        for: "Per negozi, ristoranti, studi professionali e artigiani.",
      },
      {
        id: "it",
        tag: "02 / it",
        title: "IT e reti",
        lead: "La parte che non si vede ma che deve funzionare sempre: rete, dispositivi, dati.",
        points: [
          "Rete e Wi-Fi in ufficio o in negozio, senza zone morte",
          "Installazione e configurazione di PC, stampanti e NAS",
          "Backup automatici: se si rompe qualcosa, i dati restano",
          "Assistenza da remoto o di persona a Milano",
        ],
        for: "Per piccoli uffici, negozi e chi lavora da casa.",
      },
    ],
  },

  method: {
    label: "Metodo",
    title: "Come lavoro, passo per passo.",
    steps: [
      { n: "01", title: "Ci sentiamo", text: "Mi racconti cosa ti serve e come lavori oggi. Senza impegno." },
      { n: "02", title: "Proposta chiara", text: "Ti mando cosa farò, in quanto tempo e a che prezzo. Niente sorprese." },
      { n: "03", title: "Realizzo", text: "Lavoro e ti mostro i progressi: si corregge insieme, prima della consegna." },
      { n: "04", title: "Resto raggiungibile", text: "Dopo la consegna ti spiego come usarlo e resto disponibile per dubbi e modifiche." },
    ],
  },

  work: {
    label: "Lavori",
    title: "Progetti reali, etichette oneste.",
    note: "Sono all'inizio come freelance: qui trovi progetti personali, scolastici e di gruppo, ognuno con la sua etichetta.",
    open: "Apri",
    external: "si apre in una nuova scheda",
  },

  about: {
    photoAlt: "Stefano Ferraro, di notte davanti all'Arco di Trionfo a Parigi",
    photoPlace: "Parigi",
    label: "Chi sono",
    title: "Un metodo da infrastruttura critica, per progetti su misura.",
    text: [
      "Mi sono diplomato perito in Informatica e Telecomunicazioni nel 2026 e oggi lavoro nella gestione di infrastrutture IT che devono restare accese giorno e notte.",
      "Da lì porto un'abitudine: niente improvvisazione. Documento quello che faccio, prevedo un piano B e lascio tutto in ordine, anche in un negozio con tre PC.",
    ],
    creds: [
      { k: "Diploma", v: "Perito in Informatica e Telecomunicazioni", m: "ITIS E. Torricelli, Milano · 2026" },
      { k: "Cisco", v: "CCNA: Introduction to Networks", m: "Reti, indirizzamento, switching" },
      { k: "Cisco", v: "IT Essentials 7", m: "Hardware, sistemi operativi, assistenza" },
      { k: "Lingue", v: "Cambridge B2 First", m: "Lavoro anche in inglese" },
    ],
  },

  contact: {
    label: "Contatti",
    title: "Raccontami il tuo progetto.",
    lead: "Preventivo gratuito e senza impegno. Scrivimi per email o su LinkedIn.",
    cmd: "contatta --stefano",
    email: "email",
    emailHint: "attiva JavaScript per vedere l'indirizzo, oppure scrivimi su LinkedIn",
    copy: "copia",
    copied: "copiata",
    write: "scrivi",
    linkedin: "linkedin",
    open: "apri",
    zone: "zona",
    zoneValue: "Milano e dintorni · anche da remoto",
    subject: "Richiesta preventivo dal sito",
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
