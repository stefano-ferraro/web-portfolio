import { LINKEDIN_URL, GITHUB_URL } from "./shared.js";

export default {
  lang: "en",
  meta: {
    home: {
      title: "Stefano Ferraro — Websites and networks for businesses in Milan",
      description:
        "Fast websites, networks and Wi-Fi that work, backups and IT support for shops, studios and small businesses in Milan. Free quote.",
    },
    blender: {
      title: "Blender — 3D renders and animations · Stefano Ferraro",
      description: "Renders and animations made in Blender: modelling, materials, lighting.",
    },
  },
  a11y: {
    skip: "Skip to content",
    nav: "Main navigation",
    lang: "Language",
    home: "Stefano Ferraro, back to top",
    menu: "Menu",
  },
  nav: { services: "Services", method: "Process", work: "Work", about: "About", contact: "Contact", cta: "Get in touch" },

  hero: {
    prompt: "stefano.ferraro — web & IT · Milan",
    title: ["Websites and networks", "for businesses that", "can't afford to stop."],
    lead:
      "I'm Stefano, an IT technician based in Milan. I build fast websites that help people find your business, and I sort out the network in your shop or office so everything just works.",
    primary: "Ask for a free quote",
    secondary: "See my work",
    status: "available for new projects",
    canvas: "Animation: a small network of connected devices, with signals travelling between the nodes.",
  },
  ticker: ["Business websites", "Landing pages", "Redesigns", "Local SEO", "Google Business", "Wi-Fi", "Office network", "NAS", "Backups", "PC support", "Linux", "Cisco"],

  services: {
    label: "Services",
    title: "Two things, done properly.",
    items: [
      {
        id: "web",
        tag: "01 / web",
        title: "Websites",
        lead: "Your business card online: clear, fast on a phone, easy to find on Google.",
        points: [
          "Custom business website or landing page",
          "Redesign of an old or slow website",
          "Domain, hosting and professional email set up",
          "Basic SEO and Google Business profile",
        ],
        for: "For shops, restaurants, professional studios and craftspeople.",
      },
      {
        id: "it",
        tag: "02 / it",
        title: "IT & networks",
        lead: "The part you don't see but that always has to work: network, devices, data.",
        points: [
          "Office or shop network and Wi-Fi, with no dead zones",
          "PC, printer and NAS installation and setup",
          "Automatic backups: if something breaks, your data stays",
          "Remote or on-site support in Milan",
        ],
        for: "For small offices, shops and people working from home.",
      },
    ],
  },

  method: {
    label: "Process",
    title: "How I work, step by step.",
    steps: [
      { n: "01", title: "We talk", text: "You tell me what you need and how you work today. No commitment." },
      { n: "02", title: "A clear proposal", text: "I send you what I'll do, how long it takes and the price. No surprises." },
      { n: "03", title: "I build it", text: "I work and show you progress, so we can adjust things together before delivery." },
      { n: "04", title: "I stay reachable", text: "After delivery I show you how to use it and stay available for questions and changes." },
    ],
  },

  work: {
    label: "Work",
    title: "Real projects, honest labels.",
    note: "I'm just starting out as a freelancer: here you'll find personal, school and team projects, each clearly labelled.",
    open: "Open",
    external: "opens in a new tab",
  },

  about: {
    photoAlt: "Stefano Ferraro at night in front of the Arc de Triomphe in Paris",
    photoPlace: "Paris",
    label: "About",
    title: "A critical-infrastructure mindset, for projects made to measure.",
    text: [
      "I graduated as an IT and telecommunications technician in 2026, and today I work on IT infrastructure that has to stay on day and night.",
      "That taught me one habit: no improvising. I document what I do, plan a fallback and leave everything tidy, even in a shop with three PCs.",
    ],
    creds: [
      { k: "Diploma", v: "IT & Telecommunications Technician", m: "ITIS E. Torricelli, Milan · 2026" },
      { k: "Cisco", v: "CCNA: Introduction to Networks", m: "Networking, addressing, switching" },
      { k: "Cisco", v: "IT Essentials 7", m: "Hardware, operating systems, support" },
      { k: "Languages", v: "Cambridge B2 First", m: "I work in English too" },
    ],
  },

  contact: {
    label: "Contact",
    title: "Tell me about your project.",
    lead: "Free, no-obligation quote. Email me or message me on LinkedIn.",
    cmd: "contact --stefano",
    email: "email",
    emailHint: "turn on JavaScript to see the address, or message me on LinkedIn",
    copy: "copy",
    copied: "copied",
    write: "write",
    linkedin: "linkedin",
    open: "open",
    zone: "area",
    zoneValue: "Milan and nearby · remote too",
    subject: "Quote request from your website",
    linkedinUrl: LINKEDIN_URL,
    githubUrl: GITHUB_URL,
  },

  footer: { place: "Milan", made: "Handmade with React. No cookies, no tracking." },

  blender: {
    back: "Back to the site",
    eyebrow: "3D · free time",
    title: "Blender",
    lead: "Renders and animations I made in Blender to learn: modelling, materials, lighting and compositing.",
    images: "Renders",
    videos: "Animations",
    open: "Open render",
    alt: "Blender render",
    video: "Animation",
    videoFallback: "Your browser can't play this video.",
    lb: { label: "Image viewer", close: "Close", prev: "Previous", next: "Next" },
  },
};
