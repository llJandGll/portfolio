export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  durationNote?: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details?: string;
  status?: 'completed' | 'in-progress';
}

/**
 * Reverse chronological order.
 */
export const experiences: ExperienceItem[] = [
  {
    id: 'multiservices-360-exp',
    role: 'Desarrollador Web Full-Stack',
    organization: 'MultiServices 360 · Negocio propio en producción',
    period: '2025 – Presente',
    description:
      'Diseño, desarrollo integral y operación diaria de mi propia plataforma SaaS comercial en producción. Implementada en monorepo con Turborepo, NestJS (Arquitectura Limpia), Prisma ORM y PostgreSQL para gestionar ventas de productos digitales, licencias multi-slot, cuentas matrices y conciliación bancaria de caja en vivo con React 19 y TanStack Query.',
    tags: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'TanStack Query',
      'Zustand',
      'Zod',
      'Recharts',
      'Node.js',
      'NestJS',
      'PostgreSQL',
      'Prisma ORM',
      'JWT',
      'Arquitectura Limpia',
      'Turborepo',
      'GitHub Actions',
    ],
  },
  {
    id: 'cybercorp-intern',
    role: 'Practicante de Ingeniería de Sistemas',
    organization: 'CYBERCORP S.R.L.',
    period: 'Jul 2024 – Ago 2024',
    durationNote: '170 hrs',
    description:
      'Prácticas preprofesionales enfocadas en la administración de una base de datos interna y la revisión, ordenamiento y validación de documentos y registros de datos en Google Drive.',
    tags: ['Bases de Datos', 'Google Drive', 'Gestión de Datos'],
  },
  {
    id: 'freelance-tech-support',
    role: 'Asistente de Soporte Técnico de Computadoras y Redes',
    organization: 'Independiente',
    period: 'Ene 2024 – Mar 2024',
    description:
      'Mantenimiento preventivo y correctivo de equipos de cómputo, diagnóstico de hardware/software y configuración básica de redes locales.',
    tags: ['Redes', 'Hardware', 'Diagnóstico'],
  },
];

/**
 * Reverse chronological order (excluding secondary school).
 */
export const education: EducationItem[] = [
  {
    id: 'upds-systems-eng',
    degree: 'Licenciatura en Ingeniería de Sistemas (Título Profesional)',
    institution: 'Universidad Privada Domingo Savio (UPDS)',
    period: '2018 – 2026',
    details:
      'Formación integral en ingeniería de software, arquitectura de sistemas, bases de datos y gestión de proyectos tecnológicos.',
    status: 'completed',
  },
  {
    id: 'itds-pc-networks',
    degree: 'Capacitación Técnica en Mantenimiento y Reparación de PC y Redes',
    institution: 'Instituto Técnico Domingo Savio (ITDS)',
    period: '2023 – 2024',
    details: 'Programa práctico intensivo de 747 horas académicas.',
    status: 'completed',
  },
  {
    id: 'electronics-course',
    degree: 'Curso Técnico de Electrónica',
    institution: 'Formación Técnica Continua',
    period: '2026 – En curso',
    details: 'Fundamentos de circuitos, medición y diagnóstico electrónico.',
    status: 'in-progress',
  },
];
