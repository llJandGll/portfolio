export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  durationNote?: string;
  description: string;
  tags: string[];
}

export const experienceSection = {
  title: 'Experiencia',
  subtitle:
    'Trayectoria laboral en desarrollo de software y soporte técnico en orden cronológico inverso.',
} as const;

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
