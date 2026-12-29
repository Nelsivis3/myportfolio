export type Lang = 'es' | 'en';
export type Theme = 'light' | 'dark';
export type SectionId = 'sobre-mi' | 'proyectos' | 'formacion' | 'contacto';
export type ProjectKey = string;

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
  | 'angular'
  | 'vite'
  | 'rest'
  | 'security'
  | 'testing'
  | 'cicd'
  | 'git'
  | 'linux'
  | 'docker'
  | 'actions'
  | 'pytest'
  | 'playwright';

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
  githubUrl: 'https://github.com/Nelsivis3',
  githubHandle: 'github.com/Nelsivis3',
  linkedinUrl: 'https://linkedin.com/in/nelsonsivisstum1',
  linkedinHandle: 'linkedin.com/in/nelsonsivisstum1',
  site: 'nelsonsivisstum.pages.dev',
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
      'Soy Nelson, desarrollador full stack junior con foco en backend. Armo aplicaciones web completas: modelo los datos, desarrollo la API y la interfaz.',
    aboutP2:
      'Entiendo el problema antes de escribir código. Dejo pruebas en las partes importantes para poder cambiar cosas sin romper el resto.',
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
    cvRole: 'Desarrollador Full Stack Junior',
    cvSecProfile: 'Perfil profesional',
    cvProfile:
      'Desarrollador full stack junior con foco en backend. Armo aplicaciones web completas: modelo los datos, desarrollo la API y la interfaz. Entiendo el problema antes de escribir código y dejo pruebas en las partes importantes para poder cambiar cosas sin romper el resto.',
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
      "I'm Nelson, a junior full stack developer focused on backend. I build complete web applications: I model the data, build the API, and develop the interface.",
    aboutP2:
      'I understand the problem before writing code. I write tests for the important parts so I can change things without breaking the rest.',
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
    cvRole: 'Junior Full Stack Developer',
    cvSecProfile: 'Professional summary',
    cvProfile:
      'Junior full stack developer focused on backend. I build complete web applications: I model the data, build the API, and develop the interface. I understand the problem before writing code and write tests for the important parts so I can change things without breaking the rest.',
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
      { name: 'Angular', icon: 'angular' },
      { name: 'Vite', icon: 'vite' },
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
      { name: 'GitHub Actions', icon: 'actions' },
      { name: 'pytest', icon: 'pytest' },
      { name: 'Playwright', icon: 'playwright' },
    ],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    key: 'calflow',
    slug: 'calflow',
    img: '/img/calflow-960.webp',
    imgSmall: '/img/calflow-480.webp',
    fallback: '/img/fallback.svg',
    techs: [
      { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' },
      { name: 'Django REST Framework', icon: 'drf' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'React', icon: 'react' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Docker', icon: 'docker' },
      { name: 'GitHub Actions', icon: 'actions' },
      { name: 'pytest', icon: 'pytest' },
      { name: 'Playwright', icon: 'playwright' },
    ],
    repo: 'https://github.com/Nelsivis3/calflow',
    demo: 'https://calflow-umzo.onrender.com',
    copy: {
      es: {
        cat: 'Proyecto personal · Reservas y agenda',
        title: 'Calflow',
        subtitle: 'Agenda y reservas online para profesionales y equipos',
        cardSummary:
          'Una app para que profesionales publiquen sus servicios y horarios, y sus clientes reserven turnos sin pisarse. Tiene agenda para el equipo, roles, integraciones con calendarios y videollamadas, y una demo para probarla sin crear cuenta.',
        period: 'Dic 2026',
        overview:
          'App de reservas y agenda para profesionales y equipos. El cliente elige un servicio y un horario libre; el profesional maneja sus servicios, disponibilidad, bloqueos y citas desde un solo lugar.',
        problem:
          'Cuando varias personas comparten una agenda, es fácil que se crucen turnos o que los horarios queden desactualizados.',
        solution:
          'Hice una agenda online con horarios calculados en el servidor y reservas que no se superponen. Los profesionales configuran servicios, disponibilidad y bloqueos; los clientes reservan solos, y hay integraciones con Google Calendar, Outlook y Zoom (simuladas en la demo).',
        technicalDetails: [
          'Django 5.2 + DRF + PostgreSQL 16. Las reservas usan select_for_update() y una restricción de exclusión para evitar turnos superpuestos.',
          'JWT en cookies HttpOnly, roles admin/staff/client y aprobación de profesionales desde Django Admin.',
          'React 19 + TypeScript + Vite. Integraciones OAuth con Google Calendar/Meet, Outlook/Teams y Zoom (tokens cifrados con Fernet; simuladas en modo demo).',
          'Docker con Gunicorn y WhiteNoise, tests con pytest y Playwright, CI en GitHub Actions y deploy en Render Free + Neon Free.',
        ],
        cvBullets: [
          'Hice una app de reservas y agenda con Django, PostgreSQL y React, con roles de cliente, profesional y administrador.',
          'Evité turnos superpuestos con select_for_update() y una restricción de exclusión de PostgreSQL, y sumé integraciones OAuth con Google Calendar/Meet, Outlook/Teams y Zoom.',
          'Agregué modo demo, tests con pytest y Playwright, CI con GitHub Actions y deploy con Docker en Render Free + Neon Free.',
        ],
        status:
          'Demo online en Render Free + Neon Free con datos de ejemplo y acceso en un clic (puede tardar hasta 1 minuto si estaba dormida).',
      },
      en: {
        cat: 'Personal project · Booking & scheduling',
        title: 'Calflow',
        subtitle: 'Online booking and scheduling for professionals and teams',
        cardSummary:
          'An app where professionals publish their services and availability, and clients book appointments without overlapping. It has a team calendar, roles, calendar and video-call integrations, and a demo you can try without signing up.',
        period: 'Dec 2026',
        overview:
          'Booking and scheduling app for professionals and teams. Clients pick a service and an open time; professionals manage their services, availability, blocked slots, and appointments in one place.',
        problem:
          'When several people share a calendar, appointments easily overlap or availability goes out of date.',
        solution:
          'I built an online calendar with server-calculated time slots and bookings that cannot overlap. Professionals set up services, availability, and blocked slots; clients book on their own, and there are integrations with Google Calendar, Outlook, and Zoom (simulated in the demo).',
        technicalDetails: [
          'Django 5.2 + DRF + PostgreSQL 16. Bookings use select_for_update() and an exclusion constraint to prevent overlapping appointments.',
          'JWT in HttpOnly cookies, admin/staff/client roles, and professional approval from Django Admin.',
          'React 19 + TypeScript + Vite. OAuth integrations with Google Calendar/Meet, Outlook/Teams, and Zoom (Fernet-encrypted tokens; simulated in demo mode).',
          'Docker with Gunicorn and WhiteNoise, pytest and Playwright tests, GitHub Actions CI, and deployment on Render Free + Neon Free.',
        ],
        cvBullets: [
          'Built a booking and scheduling app with Django, PostgreSQL, and React, with client, professional, and admin roles.',
          'Prevented overlapping appointments with select_for_update() and a PostgreSQL exclusion constraint, and added OAuth integrations with Google Calendar/Meet, Outlook/Teams, and Zoom.',
          'Added demo mode, pytest and Playwright tests, GitHub Actions CI, and Docker deployment on Render Free + Neon Free.',
        ],
        status:
          'Demo online on Render Free + Neon Free with sample data and one-click access (may take up to 1 minute if it was asleep).',
      },
    },
  },
  {
    key: 'evalgate',
    slug: 'evalgate',
    img: '/img/evalgate-960.webp',
    imgSmall: '/img/evalgate-480.webp',
    fallback: '/img/fallback.svg',
    techs: [
      { name: 'Python', icon: 'python' },
      { name: 'pytest', icon: 'pytest' },
      { name: 'Docker', icon: 'docker' },
      { name: 'GitHub Actions', icon: 'actions' },
    ],
    repo: 'https://github.com/Nelsivis3/evalgate',
    copy: {
      es: {
        cat: 'Proyecto personal · Evaluación de IA',
        title: 'EvalGate',
        subtitle: 'Evaluación y compuerta de CI para asistentes de IA',
        cardSummary:
          'Una herramienta para evaluar asistentes de IA antes de publicar cambios: corre una suite de casos, mide pass rate, abstención y latencia, y corta el CI si las métricas caen contra un baseline. Trae un asistente de soporte offline para probarla sin claves.',
        period: 'Dic 2026',
        overview:
          'Herramienta de evaluación y compuerta de CI para asistentes de IA. Corre casos contra un asistente, puntúa las respuestas y decide si el cambio pasa o se frena.',
        problem:
          'Probar un asistente a mano no dice si un cambio mejoró las respuestas o rompió casos que antes funcionaban.',
        solution:
          'Armé una CLI que corre un dataset JSONL contra un asistente, puntúa cada respuesta con assertions declarativas y compara las métricas contra un baseline versionado. Si el pass rate no llega al umbral o cae más de lo permitido, la compuerta falla con código 1 y el CI se corta.',
        technicalDetails: [
          'Python 3.12 sin dependencias en runtime: la configuración TOML, el dataset JSONL, el ranking BM25 y el cliente HTTP usan solo la biblioteca estándar.',
          'Target demo-rag offline con BM25 sobre 19 artículos de soporte y umbral de abstención configurable, más un adaptador opcional openai-compatible para Ollama u otras APIs.',
          'Métricas con IC 95 % por bootstrap y semilla fija, gates absolutos y de regresión por tag, y baseline con SHA-256 del dataset y nombre del target.',
          'Reportes JSON, Markdown para GitHub Actions y HTML autocontenido sin recursos externos; Action compuesta, imagen Docker y CI con ruff y pytest al 99 % de cobertura.',
        ],
        cvBullets: [
          'Armé EvalGate, una CLI en Python sin dependencias en runtime que evalúa asistentes de IA con datasets JSONL, assertions declarativas y métricas con IC 95 % por bootstrap.',
          'Implementé gates absolutos y de regresión contra un baseline versionado, con fallo de CI y reportes HTML autocontenidos, Markdown y JSON.',
          'Incluí un target RAG offline con BM25, un adaptador OpenAI-compatible, una GitHub Action compuesta, imagen Docker y CI con ruff y pytest al 99 % de cobertura.',
        ],
        status:
          'Código terminado y verificado en local con 287 tests y 99 % de cobertura; la suite demo corre sin claves externas.',
      },
      en: {
        cat: 'Personal project · AI evaluation',
        title: 'EvalGate',
        subtitle: 'Evaluation and CI gate for AI assistants',
        cardSummary:
          'A tool to evaluate AI assistants before shipping changes: it runs a set of cases, measures pass rate, abstention, and latency, and fails CI when metrics drop against a baseline. It includes an offline support assistant so you can try it without API keys.',
        period: 'Dec 2026',
        overview:
          'Evaluation and CI gate for AI assistants. It runs cases against an assistant, scores the responses, and decides whether the change ships or stops.',
        problem:
          'Testing an assistant by hand does not tell you whether a change improved answers or broke cases that used to pass.',
        solution:
          'I built a CLI that runs a JSONL dataset against an assistant, scores each response with declarative assertions, and compares metrics against a versioned baseline. If the pass rate misses its threshold or drops more than allowed, the gate fails with exit code 1 and stops CI.',
        technicalDetails: [
          'Python 3.12 with no runtime dependencies: TOML config, JSONL datasets, BM25 ranking, and the HTTP client use only the standard library.',
          'Offline demo-rag target with BM25 over 19 support articles and a configurable abstention threshold, plus an optional openai-compatible adapter for Ollama or other APIs.',
          'Metrics with 95% bootstrap confidence intervals and a fixed seed, absolute and per-tag regression gates, and a baseline keyed by dataset SHA-256 and target name.',
          'JSON reports, Markdown for GitHub Actions, and a self-contained HTML report with no external resources; composite Action, Docker image, and CI with ruff and pytest at 99% coverage.',
        ],
        cvBullets: [
          'Built EvalGate, a zero-dependency Python CLI that evaluates AI assistants with JSONL datasets, declarative assertions, and bootstrap confidence intervals.',
          'Implemented absolute and baseline regression gates with CI failure, plus self-contained HTML, Markdown, and JSON reports.',
          'Added an offline BM25 RAG target, an OpenAI-compatible adapter, a composite GitHub Action, a Docker image, and CI with ruff and pytest at 99% coverage.',
        ],
        status:
          'Code complete and verified locally with 287 tests and 99% coverage; the demo suite runs without external API keys.',
      },
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'utn',
    date: { es: 'DIC 2026', en: 'DEC 2026' },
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
    date: { es: 'MAR 2016 – DIC 2023', en: 'MAR 2016 – DEC 2023' },
    title: {
      es: 'Bachiller en Ciencias Naturales',
      en: 'High School Diploma, Natural Sciences',
    },
    sub: {
      es: 'E.P.E.P. N.º 179, Formosa · Finalizado',
      en: 'E.P.E.P. N.º 179, Formosa · Completed',
    },
  },
];
