export type Lang = 'es' | 'en';
export type Theme = 'light' | 'dark';
export type SectionId = 'sobre-mi' | 'proyectos' | 'formacion' | 'contacto';
export type ProjectKey = 'whodesk' | 'ragnar';

export type TechIconId =
  | 'python'
  | 'django'
  | 'drf'
  | 'postgresql'
  | 'mysql'
  | 'sqlite'
  | 'html'
  | 'css'
  | 'javascript'
  | 'react'
  | 'nextjs'
  | 'rest'
  | 'security'
  | 'testing'
  | 'cicd'
  | 'git'
  | 'linux'
  | 'docker'
  | 'actions'
  | 'pytest'
  | 'playwright'
  | 'nginx';

export interface StackItem {
  name: string;
  icon: TechIconId;
}

export interface StackGroup {
  id: string;
  title: Record<Lang, string>;
  items: StackItem[];
}

export interface ProjectEntry {
  key: ProjectKey;
  slug: string;
  img: string;
  imgSmall: string;
  fallback: string;
  techs: StackItem[];
  repo: string;
  demo?: string;
  copy: Record<
    Lang,
    {
      cat: string;
      title: string;
      subtitle?: string;
      cardSummary: string;
      period: string;
      overview: string;
      problem: string;
      solution: string;
      technicalDetails: string[];
      cvBullets: string[];
      status: string;
    }
  >;
}

export interface EducationItem {
  id: string;
  date: Record<Lang, string>;
  title: Record<Lang, string>;
  sub: Record<Lang, string>;
}

export const PROFILE = {
  nameLines: ['NELSON', 'SIVISSTUM.'] as const,
  inlineName: 'NELSON SIVISSTUM.',
  fullName: 'Nelson Sivisstum',
  email: 'nelsonsivisstum3@gmail.com',
  phone: '+54 11 7062-5896',
  location: 'Formosa, Argentina',
  githubUrl: 'https://github.com/nelsonvis3',
  githubHandle: 'github.com/nelsonvis3',
  linkedinUrl: 'https://linkedin.com/in/nelsonsivisstum1',
  linkedinHandle: 'linkedin.com/in/nelsonsivisstum1',
  site: 'nelsonsivisstum.vercel.app',
  cvUrl: {
    es: '/cv.pdf',
    en: '/cv-en.pdf',
  },
};

export const NAV_ITEMS: { id: SectionId; label: Record<Lang, string> }[] = [
  { id: 'sobre-mi', label: { es: 'Sobre mí', en: 'About' } },
  { id: 'proyectos', label: { es: 'Proyectos', en: 'Projects' } },
  { id: 'formacion', label: { es: 'Formación', en: 'Education' } },
  { id: 'contacto', label: { es: 'Contacto', en: 'Contact' } },
];

export const UI_COPY: Record<
  Lang,
  {
    skipLink: string;
    navAria: string;
    langAria: string;
    themeToDark: string;
    themeToLight: string;
    themeToDarkAria: string;
    themeToLightAria: string;
    aboutP1: string;
    aboutP2: string;
    ctaProjects: string;
    ctaCv: string;
    ctaCvPreview: string;
    stackTitle: string;
    projectsEyebrow: string;
    projectsTitle: string;
    projectsIntro: string;
    projectsView: string;
    backToProjects: string;
    detailOverview: string;
    detailProblem: string;
    detailSolution: string;
    detailTechnical: string;
    detailStatus: string;
    detailTechs: string;
    detailViewRepo: string;
    detailViewDemo: string;
    eduTitle: string;
    langTitle: string;
    langEs: string;
    langEsLvl: string;
    langEn: string;
    langEnLvl: string;
    contactTitle: string;
    contactCopy: string;
    contactCopied: string;
    contactSend: string;
    toastCopied: string;
    toastCopyError: string;
    closeAria: string;
    cvModalTitle: string;
    cvPrint: string;
    cvDownloadPdf: string;
    cvBrosta: string;
    cvRole: string;
    cvSecProfile: string;
    cvProfile: string;
    cvSecSkills: string;
    cvSecProjects: string;
    cvSecEdu: string;
    cvSecOther: string;
  }
> = {
  es: {
    skipLink: 'Saltar al contenido',
    navAria: 'Navegación principal',
    langAria: 'Cambiar idioma / Switch language',
    themeToDark: 'Oscuro',
    themeToLight: 'Claro',
    themeToDarkAria: 'Activar modo oscuro',
    themeToLightAria: 'Activar modo claro',
    aboutP1:
      'Soy Nelson, desarrollador Fullstack Junior con foco en backend. Desarrollo aplicaciones web de principio a fin: modelado de datos, APIs REST con Django, interfaces en React/Next.js y despliegue con Docker.',
    aboutP2:
      'Me importa la seguridad y la integridad de los datos: permisos, concurrencia y pruebas automatizadas. También automatizo tareas repetitivas para simplificar el desarrollo y el mantenimiento.',
    ctaProjects: 'Ver proyectos',
    ctaCv: 'Descargar CV',
    ctaCvPreview: 'Vista previa',
    stackTitle: 'Stack técnico',
    projectsEyebrow: '02',
    projectsTitle: 'Proyectos',
    projectsIntro: 'Qué desarrollé, qué problema resolví y cómo lo hice.',
    projectsView: 'Ver proyecto',
    backToProjects: 'Volver a proyectos',
    detailOverview: 'Desarrollo',
    detailProblem: 'Problema',
    detailSolution: 'Solución',
    detailTechnical: 'Detalles técnicos',
    detailStatus: 'Estado',
    detailTechs: 'Tecnologías',
    detailViewRepo: 'Ver código en GitHub',
    detailViewDemo: 'Ver demo',
    eduTitle: 'Formación',
    langTitle: 'Idiomas',
    langEs: 'Español:',
    langEsLvl: 'Nativo',
    langEn: 'Inglés:',
    langEnLvl: 'Intermedio (B1)',
    contactTitle: 'Contacto',
    contactCopy: 'Copiar correo',
    contactCopied: '¡Copiado!',
    contactSend: 'Enviar mensaje',
    toastCopied: 'Correo copiado: nelsonsivisstum3@gmail.com',
    toastCopyError: 'No se pudo copiar el correo. Seleccionalo manualmente.',
    closeAria: 'Cerrar',
    cvModalTitle: 'Vista previa del CV',
    cvPrint: 'Imprimir / Guardar PDF',
    cvDownloadPdf: 'Descargar PDF',
    cvBrosta:
      'Brosta S.R.L. (Abr – Ago 2025): Limpieza y mantenimiento. Capacitación de personal nuevo e informes escritos de tareas y fallas del sector asignado.',
    cvRole: 'Desarrollador Junior',
    cvSecProfile: 'Perfil profesional',
    cvProfile:
      'Desarrollador full stack junior con foco en backend. Me interesa la seguridad de los datos y encontrar soluciones simples a problemas complejos. Me gusta trabajar en la lógica que el usuario no ve, pero de la que depende que una aplicación funcione correctamente.',
    cvSecSkills: 'Habilidades técnicas',
    cvSecProjects: 'Proyectos destacados',
    cvSecEdu: 'Formación y certificaciones',
    cvSecOther: 'Otra experiencia e idiomas',
  },
  en: {
    skipLink: 'Skip to content',
    navAria: 'Primary navigation',
    langAria: 'Switch language / Cambiar idioma',
    themeToDark: 'Dark',
    themeToLight: 'Light',
    themeToDarkAria: 'Switch to dark mode',
    themeToLightAria: 'Switch to light mode',
    aboutP1:
      'I am Nelson, a Junior Full Stack Developer focused on backend engineering. I build web applications end-to-end: data modeling, REST APIs with Django, React/Next.js interfaces, and Docker deployments.',
    aboutP2:
      'I care about data security and integrity: permissions, concurrency, and automated tests. I also automate repetitive tasks to simplify development and maintenance.',
    ctaProjects: 'View projects',
    ctaCv: 'Download CV',
    ctaCvPreview: 'Preview',
    stackTitle: 'Technical stack',
    projectsEyebrow: '02',
    projectsTitle: 'Projects',
    projectsIntro: 'What I built, the problem it addressed, and how I did it.',
    projectsView: 'View project',
    backToProjects: 'Back to projects',
    detailOverview: 'Overview',
    detailProblem: 'Problem',
    detailSolution: 'Solution',
    detailTechnical: 'Technical details',
    detailStatus: 'Status',
    detailTechs: 'Technologies',
    detailViewRepo: 'View code on GitHub',
    detailViewDemo: 'View demo',
    eduTitle: 'Education',
    langTitle: 'Languages',
    langEs: 'Spanish:',
    langEsLvl: 'Native',
    langEn: 'English:',
    langEnLvl: 'Intermediate (B1)',
    contactTitle: 'Contact',
    contactCopy: 'Copy email',
    contactCopied: 'Copied!',
    contactSend: 'Send message',
    toastCopied: 'Email copied: nelsonsivisstum3@gmail.com',
    toastCopyError: 'Could not copy the email. Please select it manually.',
    closeAria: 'Close',
    cvModalTitle: 'CV Preview',
    cvPrint: 'Print / Save PDF',
    cvDownloadPdf: 'Download PDF',
    cvBrosta:
      'Brosta S.R.L. (Apr – Aug 2025): Cleaning and maintenance. Trained new staff and wrote task and issue reports for the assigned area.',
    cvRole: 'Junior Full Stack Developer (Python / Django)',
    cvSecProfile: 'Professional summary',
    cvProfile:
      'Junior full stack developer focused on backend. I care about data security and about finding simple solutions to complex problems. I enjoy working on the logic users never see, but that every application depends on to work correctly.',
    cvSecSkills: 'Technical skills',
    cvSecProjects: 'Featured projects',
    cvSecEdu: 'Education & certifications',
    cvSecOther: 'Other experience & languages',
  },
};

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'backend',
    title: { es: 'Backend y datos', en: 'Backend & Data' },
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' },
      { name: 'Django REST Framework', icon: 'drf' },
      { name: 'SQL', icon: 'postgresql' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'SQLite', icon: 'sqlite' },
    ],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend', en: 'Frontend' },
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
    ],
  },
  {
    id: 'practices',
    title: { es: 'Prácticas', en: 'Practices' },
    items: [
      { name: 'REST APIs', icon: 'rest' },
      { name: 'RBAC', icon: 'security' },
      { name: 'Web Security', icon: 'security' },
      { name: 'Unit Testing', icon: 'testing' },
      { name: 'E2E Testing', icon: 'playwright' },
      { name: 'CI/CD', icon: 'cicd' },
    ],
  },
  {
    id: 'tools',
    title: { es: 'Herramientas', en: 'Tools' },
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Docker Compose', icon: 'docker' },
      { name: 'Nginx', icon: 'nginx' },
      { name: 'GitHub Actions', icon: 'actions' },
      { name: 'pytest', icon: 'pytest' },
      { name: 'Playwright', icon: 'playwright' },
    ],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    key: 'whodesk',
    slug: 'whodesk',
    img: '/img/whodesk-960.webp',
    imgSmall: '/img/whodesk-480.webp',
    fallback: '/img/fallback.svg',
    techs: [
      { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' },
      { name: 'Django REST Framework', icon: 'drf' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Docker', icon: 'docker' },
      { name: 'GitHub Actions', icon: 'actions' },
      { name: 'pytest', icon: 'pytest' },
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
    demo: 'https://helpdesk-ea50.onrender.com',
    repo: 'https://github.com/nelsonvis3/Whodesk',
    copy: {
      es: {
        cat: 'Proyecto personal · Help desk',
        title: 'Whodesk',
        subtitle: 'Sistema de tickets de soporte con asistente de IA',
        cardSummary:
          'Plataforma de soporte estilo Freshdesk con feed público de tickets, comunidad, consultas frecuentes y un asistente que responde con fuentes. Un único servicio Django sirve la API y el frontend.',
        period: 'Nov 2026',
        overview:
          'Plataforma de soporte estilo Freshdesk con feed público de tickets, comunidad, consultas frecuentes y un asistente que responde con fuentes. Un único servicio Django sirve la API y el frontend.',
        problem:
          'Las consultas de soporte llegan dispersas y se pierde quién las atiende, en qué estado están y qué se respondió. Además, la comunidad no tenía un espacio público para explorar casos y ayudar.',
        solution:
          'API REST en Django con tres roles (cliente, agente y administrador), máquina de estados, notas privadas e historial inmutable de cada cambio. Cualquier visitante explora tickets públicos y consultas frecuentes; al iniciar sesión puede abrir tickets, responder en la comunidad, seguir usuarios y organizar grupos. Un asistente busca en las consultas frecuentes y responde con fuentes, o se abstiene si no tiene información.',
        technicalDetails: [
          'Tres roles con permisos por objeto, máquina de estados y notas privadas; cada cambio y su auditoría se guardan juntos.',
          'Un servicio Django con reglas atómicas, SQLite efímero en la demo gratuita de Render y PostgreSQL opcional, más frontend HTML/CSS/ES modules.',
          'El asistente responde con fuentes a clientes y sugiere respuestas a agentes. Solo consulta consultas frecuentes públicas y notas de resolución; el código arma las fuentes y el LLM por API es opcional.',
          'Sesión con CSRF para el frontend y JWT para clientes externos. BM25 evita descargar modelos, pero no entiende paráfrasis.',
          'El umbral de abstención se calibró tras un criterio inicial con 64 % de falsas abstenciones.',
        ],
        cvBullets: [
          'API REST con roles (cliente, agente y administrador), permisos por objeto y máquina de estados con historial de auditoría de cada cambio.',
          'Asistente de IA que responde con fuentes y se abstiene cuando no tiene información, con búsqueda propia y un LLM por API opcional.',
          'Tests con pytest, CI en GitHub Actions y despliegue con Docker en un único servicio.',
        ],
        status:
          'Demo pública en Render; pruebas con pytest y CI en GitHub Actions. En una evaluación propia de 30 preguntas (22 con respuesta y 8 sin respuesta), la búsqueda acertó en el primer resultado en el 95 % de las preguntas con respuesta.',
      },
      en: {
        cat: 'Personal project · Help desk',
        title: 'Whodesk',
        subtitle: 'Support ticketing system with an AI assistant',
        cardSummary:
          'A Freshdesk-style support platform with a public ticket feed, community, FAQs, and a source-citing assistant. A single Django service serves both the API and the frontend.',
        period: 'Nov 2026',
        overview:
          'A Freshdesk-style support platform with a public ticket feed, community, FAQs, and a source-citing assistant. A single Django service serves both the API and the frontend.',
        problem:
          'Support inquiries arrive scattered, making it easy to lose track of ownership, ticket status, and previous replies. The community also lacked a public space to browse cases and help.',
        solution:
          'Django REST API with three roles (customer, agent, admin), a state machine, private notes, and an immutable audit log for every change. Any visitor can browse public tickets and FAQs; signing in unlocks opening tickets, replying in the community, following users, and organizing groups. An assistant searches the FAQs and cites its sources, or abstains when it lacks information.',
        technicalDetails: [
          'Three roles with object-level permissions, a state machine, and private notes; every change and its audit record are saved together.',
          'Single Django service with atomic rules, ephemeral SQLite on the free Render demo and optional PostgreSQL, plus an HTML/CSS/ES modules frontend.',
          'The assistant answers customers with sources and suggests drafts to agents. It only queries public FAQs and resolution notes; the backend builds the citations and an LLM API is optional.',
          'CSRF session auth for the frontend and JWT for external clients. BM25 avoids downloading models, though it does not handle paraphrasing.',
          'The abstention threshold was calibrated after an initial heuristic produced 64% false abstentions.',
        ],
        cvBullets: [
          'Built a REST API with roles (customer, agent, admin), object-level permissions, and a state machine with an audit log of every change.',
          'Implemented an AI assistant that answers with sources and declines when it lacks information, using built-in search and an optional LLM API.',
          'Wrote tests with pytest, set up CI/CD with GitHub Actions, and deployed the app with Docker as a single service.',
        ],
        status:
          'Public demo on Render; tested with pytest and CI via GitHub Actions. In an internal evaluation of 30 questions (22 answerable, 8 unanswerable), search ranked the right result first in 95% of answerable questions.',
      },
    },
  },
  {
    key: 'ragnar',
    slug: 'ragnar-suplementos',
    img: '/img/ragnar-960.webp',
    imgSmall: '/img/ragnar-480.webp',
    fallback: '/img/fallback.svg',
    techs: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Django REST Framework', icon: 'drf' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Docker Compose', icon: 'docker' },
      { name: 'Nginx', icon: 'nginx' },
      { name: 'Ubuntu Server', icon: 'linux' },
    ],
    repo: 'https://github.com/nelsonvis3/ragnarsuplementosfsa',
    copy: {
      es: {
        cat: 'Cliente · E-commerce',
        title: 'Ragnar Suplementos',
        subtitle: 'Tienda online con catálogo, combos y panel de administración',
        cardSummary:
          'Desarrollé una tienda online con catálogo, combos, carrito, pedidos y un panel para gestionar productos, imágenes, precios y stock.',
        period: 'Ago 2026 – Sep 2026',
        overview:
          'Tienda online con catálogo, combos, carrito, pedidos y un panel para gestionar productos, imágenes, precios y stock.',
        problem:
          'La gestión del catálogo, los combos, el stock y los pedidos necesitaba centralizarse para evitar sobreventas y pedidos duplicados en el canal online.',
        solution:
          'Frontend en Next.js integrado con una API REST desarrollada en Django REST Framework, con panel de administración unificado y checkout por WhatsApp y transferencia bancaria.',
        technicalDetails: [
          'Frontend en Next.js integrado con API REST desarrollada en Django REST Framework.',
          'Bloqueo de stock para evitar sobreventas de productos y combos.',
          'Controles de idempotencia para evitar pedidos duplicados.',
          'Panel de administración para gestionar productos, imágenes, precios y stock.',
          'Checkout por WhatsApp y transferencia bancaria.',
        ],
        cvBullets: [
          'Desarrollé la tienda y el panel de administración de catálogo, combos, stock y pedidos con Next.js y una API en Django REST Framework.',
          'Implementé bloqueo de stock para evitar sobreventas de productos y combos, y controles para que una solicitud repetida no duplique el pedido.',
          'Implementé el checkout por WhatsApp y transferencia bancaria. Preparé una demo con Docker Compose y Nginx en Ubuntu Server.',
        ],
        status:
          'Pre-lanzamiento. Entorno demo desplegado con Docker Compose y Nginx en Ubuntu Server.',
      },
      en: {
        cat: 'Client · E-commerce',
        title: 'Ragnar Suplementos',
        subtitle: 'Online store with catalog, bundles, and admin panel',
        cardSummary:
          'Built an online store with catalog, bundles, cart, orders, and an admin panel to manage products, images, pricing, and stock.',
        period: 'Aug 2026 – Sep 2026',
        overview:
          'Online storefront with catalog, bundles, cart, orders, and an admin panel to manage products, images, pricing, and stock.',
        problem:
          'Catalog, bundles, inventory, and orders needed to be centralized to prevent overselling and duplicate orders online.',
        solution:
          'Next.js frontend integrated with a Django REST Framework API, paired with an admin dashboard and checkout via WhatsApp and bank transfer.',
        technicalDetails: [
          'Next.js frontend integrated with a REST API built in Django REST Framework.',
          'Stock locking to prevent overselling individual products and bundles.',
          'Idempotency safeguards to prevent duplicate orders.',
          'Admin panel to manage products, images, pricing, and inventory.',
          'Checkout via WhatsApp and bank transfer.',
        ],
        cvBullets: [
          'Built the storefront and the admin panel for catalog, bundles, stock, and orders with Next.js and a Django REST Framework API.',
          'Implemented stock locking to prevent overselling of products and bundles, plus safeguards so repeated requests do not create duplicate orders.',
          'Implemented checkout via WhatsApp and bank transfer. Prepared a demo with Docker Compose and Nginx on Ubuntu Server.',
        ],
        status:
          'Pre-launch. Demo environment deployed with Docker Compose and Nginx on Ubuntu Server.',
      },
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'utn',
    date: { es: '2026 — ACT.', en: '2026 — PRESENT' },
    title: {
      es: 'Tecnicatura Universitaria en Programación',
      en: 'Higher Technician in Software Development',
    },
    sub: {
      es: 'UTN - Facultad Regional Resistencia · En curso',
      en: 'UTN - Facultad Regional Resistencia · In progress',
    },
  },
  {
    id: 'cs50',
    date: { es: 'SEP — DIC 2026', en: 'SEP — DEC 2026' },
    title: {
      es: "CS50's Web Programming with Python and JavaScript",
      en: "CS50's Web Programming with Python and JavaScript",
    },
    sub: {
      es: 'HarvardX / edX · Finalizado',
      en: 'HarvardX / edX · Completed',
    },
  },
  {
    id: 'hs',
    date: { es: '2023', en: '2023' },
    title: {
      es: 'Bachiller en Ciencias Naturales',
      en: 'High School Diploma, Natural Sciences',
    },
    sub: {
      es: 'E.P.E.P. N.º 179, Formosa',
      en: 'E.P.E.P. N.º 179, Formosa',
    },
  },
];
