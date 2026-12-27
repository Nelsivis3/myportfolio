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
      'Soy Nelson, desarrollador Fullstack Junior con foco en backend. Desarrollo aplicaciones web de principio a fin: modelado de datos, APIs REST con Django, interfaces en React y Angular con Vite, y despliegue con Docker.',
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
      'I am Nelson, a Junior Full Stack Developer focused on backend engineering. I build web applications end-to-end: data modeling, REST APIs with Django, React and Angular interfaces with Vite, and Docker deployments.',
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

export const PROJECTS: ProjectEntry[] = [];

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
