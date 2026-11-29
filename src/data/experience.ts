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
    organization: 'MultiServices 360',
    period: '2025 – Presente',
    description:
      'Diseño e implementación de plataforma administrativa y catálogo digital para la gestión de suscripciones y licencias, aplicando arquitectura hexagonal en NestJS, monorepo con Turborepo y frontend en React + TypeScript.',
    tags: ['TypeScript', 'React', 'NestJS', 'Prisma DB', 'Turborepo'],
  },
  {
    id: 'cybercorp-intern',
    role: 'Practicante de Ingeniería de Sistemas',
    organization: 'CYBERCORP S.R.L.',
    period: 'Jul 2024 – Ago 2024',
    durationNote: '170 hrs',
    description:
      'Prácticas preprofesionales enfocadas en soporte a sistemas empresariales, diagnóstico técnico, documentación de procesos y apoyo en tareas de desarrollo e infraestructura.',
    tags: ['Ingeniería de Sistemas', 'Soporte', 'Documentación'],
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
