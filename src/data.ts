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
  | 'typescript'
  | 'react'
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
  nameEs?: string;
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

export interface CvExperienceItem {
  id: string;
  title: Record<Lang, string>;
  date: Record<Lang, string>;
  description?: Record<Lang, string>;
  bullets?: Record<Lang, string[]>;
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
    cvRole: string;
    cvSecProfile: string;
    cvProfile: string;
    cvLanguages: string;
    cvSecSkills: string;
    cvSecProjects: string;
    cvSecEdu: string;
    cvSecOther: string;
    cvProjectType: string;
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
      'Soy Nelson, desarrollador de software junior con foco en backend. En Calflow, mi proyecto de reservas y agenda, armé la API con Django y Django REST Framework, modelé los datos en PostgreSQL y evité turnos superpuestos con select_for_update() y una restricción de exclusión. También escribí pruebas con pytest y Playwright e hice la interfaz con React y TypeScript.',
    aboutP2:
      'Vengo del soporte técnico, así que antes de tocar código entiendo qué falla y cómo comprobarlo.',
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
    cvRole: 'Desarrollador de Software Junior',
    cvSecProfile: 'Perfil profesional',
    cvProfile:
      'Con foco en backend y desarrollo de aplicaciones web. Experiencia en modelado de datos relacionales, diseño de APIs REST, interfaces frontend y pruebas automatizadas para construir software confiable y fácil de mantener. Perfil práctico con base previa en soporte técnico y resolución de incidencias.',
    cvLanguages: 'Español (nativo), Inglés (intermedio, B1)',
    cvSecSkills: 'Habilidades técnicas',
    cvSecProjects: 'Proyectos destacados',
    cvSecEdu: 'Formación y certificaciones',
    cvSecOther: 'Experiencia',
    cvProjectType: 'Proyecto personal',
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
      "I'm Nelson, a junior software developer focused on backend. In Calflow, my booking and scheduling project, I created the API with Django and Django REST Framework, modeled the data in PostgreSQL, and prevented overlapping appointments with select_for_update() and an exclusion constraint. I also wrote tests with pytest and Playwright and built the interface with React and TypeScript.",
    aboutP2:
      'I come from technical support, so before touching code I first find out what is failing and how to prove the fix.',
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
    cvRole: 'Junior Software Developer',
    cvSecProfile: 'Professional summary',
    cvProfile:
      'Focused on backend and web application development. Hands-on experience in relational data modeling, REST API design, frontend interfaces, and automated testing to build reliable, maintainable software. Practical profile with a background in technical support and issue resolution.',
    cvLanguages: 'Spanish (native), English (intermediate, B1)',
    cvSecSkills: 'Technical skills',
    cvSecProjects: 'Featured projects',
    cvSecEdu: 'Education & certifications',
    cvSecOther: 'Experience',
    cvProjectType: 'Personal project',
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
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'React', icon: 'react' },
      { name: 'Vite', icon: 'vite' },
    ],
  },
  {
    id: 'practices',
    title: { es: 'Prácticas', en: 'Practices' },
    items: [
      { name: 'REST APIs', icon: 'rest' },
      { name: 'RBAC', icon: 'security' },
      { name: 'Web Security', nameEs: 'Seguridad web', icon: 'security' },
      { name: 'Unit Testing', nameEs: 'Pruebas unitarias', icon: 'testing' },
      { name: 'E2E Testing', nameEs: 'Pruebas E2E', icon: 'playwright' },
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
      { name: 'TypeScript', icon: 'typescript' },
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
          'Desarrollo de aplicación web con Django, PostgreSQL y React, incluyendo autenticación, API REST y permisos por rol (cliente, profesional y administrador).',
          'Prevención de turnos superpuestos mediante select_for_update() y restricciones de exclusión en PostgreSQL, junto con integraciones OAuth para Google Calendar/Meet, Outlook/Teams y Zoom.',
          'Implementación de modo demo, pruebas unitarias y E2E con pytest y Playwright, integración continua con GitHub Actions y despliegue con Docker en Render y Neon.',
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
          'Developed a web application with Django, PostgreSQL, and React, including authentication, a REST API, and role-based permissions (client, professional, and administrator).',
          'Prevented overlapping appointments using select_for_update() and PostgreSQL exclusion constraints, along with OAuth integrations for Google Calendar/Meet, Outlook/Teams, and Zoom.',
          'Implemented demo mode, unit and E2E tests with pytest and Playwright, GitHub Actions continuous integration, and Docker deployment on Render and Neon.',
        ],
        status:
          'Demo online on Render Free + Neon Free with sample data and one-click access (may take up to 1 minute if it was asleep).',
      },
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'utn',
    date: { es: 'Dic 2026 – Actualidad', en: 'Dec 2026 – Present' },
    title: {
      es: 'Tecnicatura Universitaria en Programación',
      en: 'Higher Technician in Programming (Tecnicatura Universitaria en Programación)',
    },
    sub: {
      es: 'UTN — Facultad Regional de Resistencia',
      en: 'UTN — Facultad Regional de Resistencia',
    },
  },
  {
    id: 'cs50',
    date: { es: 'Sep 2026 – Dic 2026', en: 'Sep 2026 – Dec 2026' },
    title: {
      es: "CS50's Web Programming with Python and JavaScript",
      en: "CS50's Web Programming with Python and JavaScript",
    },
    sub: {
      es: 'HarvardX / edX',
      en: 'HarvardX / edX',
    },
  },
];

export const CV_EXPERIENCE: CvExperienceItem[] = [
  {
    id: 'support',
    title: {
      es: 'Soporte técnico independiente — Formosa, Argentina',
      en: 'Independent Technical Support — Formosa, Argentina',
    },
    date: { es: 'Sep 2024 – Actualidad', en: 'Sep 2024 – Present' },
    bullets: {
      es: [
        'Diagnóstico, reparación y mantenimiento de hardware y software en PCs, notebooks y dispositivos móviles.',
        'Instalación de sistemas operativos, recuperación de equipos y configuración de software a pedido de clientes.',
      ],
      en: [
        'Diagnosed, repaired, and maintained hardware and software on PCs, laptops, and mobile devices.',
        'Installed operating systems, recovered equipment, and configured software requested by clients.',
      ],
    },
  },
  {
    id: 'brosta',
    title: {
      es: 'Brosta S.R.L. — Limpieza y mantenimiento (Formosa, Argentina)',
      en: 'Brosta S.R.L. — Cleaning and Maintenance (Formosa, Argentina)',
    },
    date: { es: 'Abr 2025 – Ago 2025', en: 'Apr 2025 – Aug 2025' },
    bullets: {
      es: [
        'Capacitación de personal nuevo y documentación de tareas completadas e informes de incidentes del sector asignado.',
      ],
      en: [
        'Trained new staff and documented task completion and incident reports for the assigned area.',
      ],
    },
  },
];
