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

export interface RichTextSegment {
  text: string;
  highlight?: boolean;
}

export interface AboutContent {
  title: string;
  profileHeading: string;
  languagesHeading: string;
  paragraphs: RichTextSegment[][];
}

export interface ContactContent {
  title: string;
  subtitle: string;
  channelsTitle: string;
  channelsDescription: string;
  cvLabel: string;
  responseTimeNote: string;
}

export interface ProfileData {
  firstName: string;
  lastName: string;
  fullName: string;
  shortName: string;
  initials: string;
  role: string;
  location: string;
  workMode: string;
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
   */
  emailParts: EmailParts;
  languages: LanguageItem[];
  navigation: NavItem[];
  about: AboutContent;
  contact: ContactContent;
}

export const profile: ProfileData = {
  firstName: 'Jesús Gabriel',
  lastName: 'Zeballos Baldiviezo',
  fullName: 'Jesús Gabriel Zeballos Baldiviezo',
  shortName: 'Jesús Zeballos',
  initials: 'JZ',
  role: 'Ingeniero de Sistemas | Desarrollador Web Full-Stack',
  location: 'Tarija, Bolivia',
  workMode: 'Remoto / Presencial',
  summary:
    'Ingeniero de Sistemas enfocado en construir aplicaciones web con TypeScript, React, NestJS y PostgreSQL, combinando arquitectura limpia y automatización de procesos.',
  availabilityLabel: 'Disponible',
  avatarPath: '/photo/graduación.webp',
  cvUrl: '/cv/CV_Jesus_Zeballos.pdf',
  cvFileName: 'CV_Jesus_Zeballos.pdf',
  linkedinUrl: 'https://www.linkedin.com/in/jesus-zeballos-3b7484288/',
  githubUrl: 'https://github.com/llJandGll',
  emailParts: {
    user: 'jesus.zeballos',
    domain: 'gmail',
    tld: 'com',
  },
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
    { id: 'contacto', label: 'Contacto', href: '#contacto' },
  ],
  about: {
    title: 'Sobre mí',
    profileHeading: 'Perfil profesional y enfoque',
    languagesHeading: 'Idiomas',
    paragraphs: [
      [
        { text: 'Soy Ingeniero de Sistemas titulado de la ' },
        { text: 'Universidad Privada Domingo Savio (UPDS)', highlight: true },
        { text: ', especializado en el desarrollo web Full-Stack con ' },
        { text: 'TypeScript, React, NestJS y PostgreSQL', highlight: true },
        {
          text: '. Me motiva transformar procesos complejos del día a día en herramientas digitales claras, rápidas y fáciles de operar.',
        },
      ],
      [
        {
          text: 'Además de construir sistemas comerciales y SaaS desde cero hasta producción, complemento mi trabajo con ',
        },
        { text: 'automatización de flujos en n8n', highlight: true },
        {
          text: ' para conectar servicios, eliminar tareas repetitivas y dar trazabilidad real a cada operación del negocio.',
        },
      ],
    ],
  },
  contact: {
    title: 'Contacto',
    subtitle:
      'Disponible para entrevistas técnicas, posiciones Full-Stack y proyectos de automatización.',
    channelsTitle: 'Canales directos',
    channelsDescription:
      'Puedes copiar mi correo con un clic, conectar por redes o enviarme un mensaje directo desde el formulario.',
    cvLabel: 'Descargar currículum en PDF (2026)',
    responseTimeNote: 'Respuesta habitual en menos de 24 h',
  },
};
