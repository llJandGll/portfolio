export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface LanguageItem {
  name: string;
  level: string;
  certification?: string;
}

export interface EmailParts {
  user: string;
  domain: string;
  tld: string;
}

export interface ProfileData {
  firstName: string;
  lastName: string;
  fullName: string;
  initials: string;
  role: string;
  location: string;
  summary: string;
  availabilityLabel: string;
  avatarPath: string;
  cvUrl: string;
  cvFileName: string;
  linkedinUrl: string;
  githubUrl?: string;
  /**
   * Email parts are joined only in memory on user interaction
   * so no plain-text address is ever rendered into the HTML DOM.
   * TODO: Replace with your real email parts before deploying.
   */
  emailParts: EmailParts;
  coreFocus: string[];
  languages: LanguageItem[];
  navigation: NavItem[];
}

export const profile: ProfileData = {
  firstName: 'Jesús Gabriel',
  lastName: 'Zeballos Baldiviezo',
  fullName: 'Jesús Gabriel Zeballos Baldiviezo',
  initials: 'JZ',
  role: 'Ingeniero de Sistemas | Desarrollador Web Full-Stack',
  location: 'Tarija, Bolivia',
  summary:
    'Ingeniero de Sistemas enfocado en construir aplicaciones web escalables, seguras y mantenibles con TypeScript, React, NestJS y PostgreSQL, combinando arquitectura limpia/hexagonal y automatización de procesos.',
  availabilityLabel: 'Disponible para proyectos y oportunidades Full-Stack',
  avatarPath: '/photo/graduación.JPG',
  cvUrl: '/cv/Jesus-Zeballos-CV-2026.pdf',
  cvFileName: 'Jesus-Zeballos-CV-2026.pdf',
  linkedinUrl: 'https://www.linkedin.com/in/jesus-zeballos-3b7484288/',
  githubUrl: 'https://github.com/jesus-zeballos',
  emailParts: {
    user: 'jesus.zeballos',
    domain: 'gmail',
    tld: 'com',
  },
  coreFocus: [
    'Arquitectura Limpia / Hexagonal',
    'Automatización de Flujos (n8n)',
    'Full-Stack TypeScript',
  ],
  languages: [
    {
      name: 'Español',
      level: 'Nativo',
    },
    {
      name: 'Inglés',
      level: 'Intermedio-Avanzado',
      certification:
        'Certificado Advanced Level — University Language Institute (ULI) - Universidad Autónoma Juan Misael Saracho (UAJMS)',
    },
  ],
  navigation: [
    { id: 'sobre-mi', label: 'Sobre mí', href: '#sobre-mi' },
    { id: 'habilidades', label: 'Habilidades', href: '#habilidades' },
    { id: 'proyectos', label: 'Proyectos', href: '#proyectos' },
    { id: 'experiencia', label: 'Experiencia', href: '#experiencia' },
    { id: 'certificaciones', label: 'Certificaciones', href: '#certificaciones' },
    { id: 'contacto', label: 'Contacto', href: '#contacto' },
  ],
};
