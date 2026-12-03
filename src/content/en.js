import { LINKEDIN_URL, GITHUB_URL } from "./shared.js";

export default {
  lang: "en",
  meta: {
    home: {
      title: "Stefano Ferraro — Web, networks and 3D · Milan",
      description:
        "Portfolio of Stefano Ferraro, IT technician in Milan: websites, Shopify e-commerce, networks and systems, 3D modelling with Blender and Three.js.",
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
  },
  nav: { work: "Work", skills: "Skills", method: "Process", about: "About", cta: "Contact" },

  hero: {
    prompt: "stefano.ferraro — web · networks · 3D · Milan",
    title: ["I build websites,", "networks and 3D scenes", "that actually work."],
    lead:
      "I'm Stefano, an IT technician in Milan. I work on IT infrastructure, and in my free time I design websites, set up networks and model in 3D. Below is what I've built.",
    primary: "See my work",
    secondary: "Get in touch",
    status: "online from Milan · IT / EN",
    canvas: "Animation: a small network of connected devices, with signals travelling between the nodes.",
  },
  ticker: ["React", "JavaScript", "HTML / CSS", "Shopify", "Three.js", "Blender", "Java", "SQL", "Git", "Linux", "SSH", "Cisco", "Networking", "Unity"],

  skills: {
    label: "Skills",
    title: "What I can do.",
    proof: "Seen in",
    items: [
      {
        id: "web",
        tag: "01 / web",
        title: "Web",
        lead: "Fast, polished websites, from hand-written code to online stores.",
        points: [
          "HTML, CSS, JavaScript and React",
          "Online store on Shopify",
          "Bilingual sites, accessible and fast on a phone",
          "Git, GitHub and automated publishing",
        ],
        proof: "Concrete Dreams, ALACER, this site",
      },
      {
        id: "net",
        tag: "02 / networks",
        title: "Networks & systems",
        lead: "The part you don't see: networks, servers and systems that have to stay on.",
        points: [
          "Cisco networking: addressing and switching",
          "Linux, SSH and the command line",
          "Hardware and operating systems",
          "Monitoring 24/7 IT infrastructure",
        ],
        proof: "CCNA, IT Essentials, data center work",
      },
      {
        id: "3d",
        tag: "03 / 3d",
        title: "3D & visuals",
        lead: "Modelling and animation to explain an idea better than a slide.",
        points: [
          "Blender: modelling, materials, lighting and rendering",
          "Animations, like the Concrete Dreams logo",
          "Interactive 3D scenes in the browser with Three.js",
          "Unity basics",
        ],
        proof: "Blender renders, 3D presentation, the top of this page",
      },
    ],
  },

  method: {
    label: "Process",
    title: "How I work, step by step.",
    steps: [
      { n: "01", title: "Understand", text: "Before writing code I ask what it's really for and who will use it." },
      { n: "02", title: "Plan", text: "I sketch the structure and pick simple tools that are easy to maintain." },
      { n: "03", title: "Build", text: "I work in small steps, test often and show progress." },
      { n: "04", title: "Document", text: "I leave clear notes and everything tidy, so anyone can pick the work up." },
    ],
  },

  work: {
    label: "Work",
    title: "What I've built.",
    note: "Real, school and personal projects: each one is labelled.",
    external: "opens in a new tab",
  },

  about: {
    photoAlt: "Stefano Ferraro at night in front of the Arc de Triomphe in Paris",
    photoPlace: "Paris",
    label: "About",
    title: "Curious about how things work behind the scenes.",
    text: [
      "I graduated as an IT and telecommunications technician in 2026, and today I work as a Data Center Trainee, on IT infrastructure that has to stay on day and night.",
      "That taught me one habit: no improvising. I document what I do, plan a fallback and leave everything tidy. In my free time I build websites, experiment with 3D and learn new things.",
    ],
    rack: "6U · online",
    units: [
      { k: "Work", v: "Data Center Trainee (apprenticeship)", m: "Critical IT infrastructure · Milan · since 2026" },
      { k: "Work", v: "Waiter / Chef de rang", m: "Hospitality · 2025–2026 · fast pace, teamwork" },
      { k: "Diploma", v: "IT & Telecommunications Technician", m: "ITIS E. Torricelli, Milan · 2026" },
      { k: "Cisco", v: "CCNA: Introduction to Networks", m: "Networking, addressing, switching" },
      { k: "Cisco", v: "IT Essentials 7", m: "Hardware, operating systems, support" },
      { k: "Languages", v: "Cambridge B2 First", m: "Italian and English" },
    ],
  },

  contact: {
    label: "Contact",
    title: "Let's talk.",
    lead: "About a project, a collaboration or just to swap ideas: drop me a line.",
    cmd: "contact --stefano",
    email: "email",
    emailHint: "turn on JavaScript to see the address, or message me on LinkedIn",
    copy: "copy",
    copied: "copied",
    write: "write",
    linkedin: "linkedin",
    open: "open",
    zone: "based",
    zoneValue: "Milan · Italian and English",
    subject: "Hi Stefano",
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
