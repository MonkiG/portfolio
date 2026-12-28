// Placeholder copy for the services page. Edit this file to change the
// services shown at /servicios and /en/services.

const icons = {
  web: '<rect x="3" y="4" width="18" height="16" rx="1" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="7" y1="6.5" x2="7" y2="6.5" />',
  api: '<path d="M8 6 3 12l5 6" /><path d="m16 6 5 6-5 6" /><line x1="13.5" y1="4" x2="10.5" y2="20" />',
  maintenance:
    '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />',
  automation: '<path d="M13 3 5 14h6l-1 7 8-11h-6z" />',
  consulting:
    '<path d="M4 5h16v10H9l-5 4z" /><line x1="8" y1="9" x2="16" y2="9" /><line x1="8" y1="12" x2="13" y2="12" />',
};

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
      lede: "Construyo y mantengo software confiable, desde sitios web hasta APIs y herramientas internas. Estos son los tipos de proyectos en los que trabajo.",
    },
    servicesLabel: "Lista de servicios",
    includesLabel: "Incluye",
    services: [
      {
        icon: icons.web,
        title: "Desarrollo web",
        summary: "Sitios y aplicaciones web rápidas, accesibles y fáciles de mantener.",
        includes: ["Sitios estáticos y landing pages", "Aplicaciones web a la medida", "Diseño responsivo", "Despliegue y dominio"],
        stack: ["Astro", "Laravel", "Vue", "React"],
      },
      {
        icon: icons.api,
        title: "Backend y APIs",
        summary: "Servicios y APIs REST sólidos, con bases de datos bien diseñadas.",
        includes: ["Diseño de APIs REST", "Modelado de bases de datos", "Autenticación", "Integraciones con terceros"],
        stack: ["Go", "Node.js", "PHP", "PostgreSQL", "MongoDB"],
      },
      {
        icon: icons.maintenance,
        title: "Mantenimiento y optimización",
        summary: "Mejoro el rendimiento y la calidad de proyectos existentes.",
        includes: ["Auditoría de rendimiento", "Refactorización", "Actualización de código legado", "Corrección de errores"],
        stack: ["Laravel", "JavaScript", "TypeScript"],
      },
      {
        icon: icons.automation,
        title: "Automatización y herramientas",
        summary: "Scripts y herramientas internas que te ahorran trabajo repetitivo.",
        includes: ["Scripts y CLIs", "Herramientas internas", "Procesamiento de datos", "Tareas programadas"],
        stack: ["Go", "Python", "Node.js"],
      },
      {
        icon: icons.consulting,
        title: "Consultoría técnica",
        summary: "Una segunda opinión sobre arquitectura, código y decisiones técnicas.",
        includes: ["Revisión de arquitectura", "Code review", "Elección de stack", "Mentoría"],
        stack: ["Arquitectura", "Buenas prácticas"],
      },
    ],
    process: {
      title: "Cómo trabajo",
      steps: [
        { title: "Descubrimiento", text: "Entendemos el problema, los objetivos y el alcance." },
        { title: "Construcción", text: "Desarrollo iterativo con avances que puedes revisar." },
        { title: "Despliegue", text: "Publicamos el proyecto en producción de forma segura." },
        { title: "Soporte", text: "Ajustes, mejoras y mantenimiento después del lanzamiento." },
      ],
    },
    cta: {
      title: "¿Tienes un proyecto en mente?",
      text: "Cuéntame qué necesitas y vemos juntos cómo resolverlo.",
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
      lede: "I build and maintain reliable software, from websites to APIs and internal tools. These are the kinds of projects I work on.",
    },
    servicesLabel: "Services list",
    includesLabel: "Includes",
    services: [
      {
        icon: icons.web,
        title: "Web development",
        summary: "Fast, accessible websites and web apps that are easy to maintain.",
        includes: ["Static sites and landing pages", "Custom web applications", "Responsive design", "Deployment and domain setup"],
        stack: ["Astro", "Laravel", "Vue", "React"],
      },
      {
        icon: icons.api,
        title: "Backend & APIs",
        summary: "Solid REST APIs and services backed by well-designed databases.",
        includes: ["REST API design", "Database modeling", "Authentication", "Third-party integrations"],
        stack: ["Go", "Node.js", "PHP", "PostgreSQL", "MongoDB"],
      },
      {
        icon: icons.maintenance,
        title: "Maintenance & optimization",
        summary: "Improving the performance and quality of existing projects.",
        includes: ["Performance audits", "Refactoring", "Legacy code upgrades", "Bug fixing"],
        stack: ["Laravel", "JavaScript", "TypeScript"],
      },
      {
        icon: icons.automation,
        title: "Automation & tooling",
        summary: "Scripts and internal tools that take repetitive work off your plate.",
        includes: ["Scripts and CLIs", "Internal tools", "Data processing", "Scheduled jobs"],
        stack: ["Go", "Python", "Node.js"],
      },
      {
        icon: icons.consulting,
        title: "Technical consulting",
        summary: "A second opinion on architecture, code and technical decisions.",
        includes: ["Architecture review", "Code review", "Stack selection", "Mentoring"],
        stack: ["Architecture", "Best practices"],
      },
    ],
    process: {
      title: "How I work",
      steps: [
        { title: "Discovery", text: "We map out the problem, the goals and the scope." },
        { title: "Build", text: "Iterative development with progress you can review." },
        { title: "Deploy", text: "We ship the project to production safely." },
        { title: "Support", text: "Tweaks, improvements and maintenance after launch." },
      ],
    },
    cta: {
      title: "Have a project in mind?",
      text: "Tell me what you need and let's figure out how to solve it together.",
      emailLabel: "Copy my email",
      copiedMessage: "Email copied to clipboard!",
      linkedinLabel: "Message me on LinkedIn",
    },
  },
};
