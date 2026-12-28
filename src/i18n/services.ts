// Placeholder (lorem ipsum) copy for the services page. Edit this file to
// change the services shown at /servicios and /en/services.

const icons = {
  web: '<rect x="3" y="4" width="18" height="16" rx="1" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="7" y1="6.5" x2="7" y2="6.5" />',
  api: '<path d="M8 6 3 12l5 6" /><path d="m16 6 5 6-5 6" /><line x1="13.5" y1="4" x2="10.5" y2="20" />',
  maintenance:
    '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />',
  automation: '<path d="M13 3 5 14h6l-1 7 8-11h-6z" />',
  consulting:
    '<path d="M4 5h16v10H9l-5 4z" /><line x1="8" y1="9" x2="16" y2="9" /><line x1="8" y1="12" x2="13" y2="12" />',
};

// Lorem ipsum placeholders, shared by both locales until the real services exist.
const loremServices = [
  {
    icon: icons.web,
    title: "Lorem ipsum",
    summary: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.",
    includes: ["Lorem ipsum dolor", "Sit amet consectetur", "Adipiscing elit", "Sed do eiusmod"],
    stack: ["Lorem", "Ipsum", "Dolor"],
  },
  {
    icon: icons.api,
    title: "Dolor sit amet",
    summary: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    includes: ["Ut enim ad minim", "Quis nostrud", "Exercitation ullamco", "Laboris nisi"],
    stack: ["Sit", "Amet", "Consectetur"],
  },
  {
    icon: icons.maintenance,
    title: "Consectetur adipiscing",
    summary: "Duis aute irure dolor in reprehenderit in voluptate velit esse.",
    includes: ["Duis aute irure", "In reprehenderit", "Voluptate velit", "Esse cillum"],
    stack: ["Adipiscing", "Elit"],
  },
  {
    icon: icons.automation,
    title: "Sed do eiusmod",
    summary: "Excepteur sint occaecat cupidatat non proident, sunt in culpa.",
    includes: ["Excepteur sint", "Occaecat cupidatat", "Non proident", "Sunt in culpa"],
    stack: ["Tempor", "Incididunt", "Labore"],
  },
  {
    icon: icons.consulting,
    title: "Tempor incididunt",
    summary: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit.",
    includes: ["Nemo enim ipsam", "Voluptatem quia", "Voluptas sit", "Aspernatur aut"],
    stack: ["Magna", "Aliqua"],
  },
];

const loremSteps = [
  { title: "Lorem", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { title: "Ipsum", text: "Sed do eiusmod tempor incididunt ut labore et dolore." },
  { title: "Dolor", text: "Ut enim ad minim veniam, quis nostrud exercitation." },
  { title: "Amet", text: "Duis aute irure dolor in reprehenderit in voluptate." },
];

const loremLede =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
const loremCtaText = "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.";

export const servicesContent = {
  es: {
    lang: "es",
    metaTitle: "Servicios | Ramón Hernández",
    metaDescription:
      "Servicios de desarrollo web, backend, mantenimiento, automatización y consultoría técnica por Ramón Hernández.",
    ogUrl: "https://monkig.dev/servicios",
    nav: { homeHref: "/", homeLabel: "Inicio" },
    toggle: {
      href: "/en/services",
      label: "English",
      ariaLabel: "Switch language to English",
    },
    intro: {
      eyebrow: "Servicios",
      title: "Cómo puedo ayudarte",
      lede: loremLede,
    },
    servicesLabel: "Lista de servicios",
    includesLabel: "Incluye",
    services: loremServices,
    process: {
      title: "Cómo trabajo",
      steps: loremSteps,
    },
    cta: {
      title: "¿Tienes un proyecto en mente?",
      text: loremCtaText,
      emailLabel: "Copiar mi correo",
      copiedMessage: "¡Correo copiado al portapapeles!",
      linkedinLabel: "Escríbeme en LinkedIn",
    },
  },
  en: {
    lang: "en",
    metaTitle: "Services | Ramón Hernández",
    metaDescription:
      "Web development, backend, maintenance, automation and technical consulting services by Ramón Hernández.",
    ogUrl: "https://monkig.dev/en/services",
    nav: { homeHref: "/en/", homeLabel: "Home" },
    toggle: {
      href: "/servicios",
      label: "Español",
      ariaLabel: "Cambiar idioma a español",
    },
    intro: {
      eyebrow: "Services",
      title: "How I can help",
      lede: loremLede,
    },
    servicesLabel: "Services list",
    includesLabel: "Includes",
    services: loremServices,
    process: {
      title: "How I work",
      steps: loremSteps,
    },
    cta: {
      title: "Have a project in mind?",
      text: loremCtaText,
      emailLabel: "Copy my email",
      copiedMessage: "Email copied to clipboard!",
      linkedinLabel: "Message me on LinkedIn",
    },
  },
};
