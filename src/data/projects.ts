export type ProjectPreviewVariant = 'saas-admin' | 'erp-inventory' | 'n8n-flow';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  problemSolved: string;
  techStack: string[];
  highlights: string[];
  previewVariant: ProjectPreviewVariant;
  demoVideoUrl?: string;
  demoPosterUrl?: string;
  demoNotes: string;
  repoUrl?: string;
  isPrivateRepo?: boolean;
  liveUrl?: string;
  featured?: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: 'multiservices-360',
    title: 'MultiServices 360',
    subtitle: 'Plataforma administrativa y catálogo digital',
    problemSolved:
      'Centraliza el control operativo de suscripciones, licencias digitales y clientes en un solo panel administrativo, eliminando planillas manuales y reduciendo errores de renovación y cobro.',
    techStack: [
      'NestJS',
      'Arquitectura Hexagonal',
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Zustand',
      'TanStack Query',
      'Turborepo',
      'Prisma ORM',
      'Resend',
      'Infisical',
    ],
    highlights: [
      'Monorepo con Turborepo y separación de dominio bajo Arquitectura Hexagonal.',
      'Notificaciones transaccionales con Resend y gestión segura de secretos con Infisical.',
    ],
    previewVariant: 'saas-admin',
    demoNotes:
      'Vista previa interactiva de demostración. Cuando agregues tu video en /public/media/multiservices-360-demo.mp4, asígnalo en demoVideoUrl dentro de src/data/projects.ts.',
    isPrivateRepo: true,
    featured: true,
  },
  {
    id: 'embutidos-coquito',
    title: 'Sistema de Gestión Empresarial — Embutidos Coquito',
    subtitle: 'Sistema de gestión comercial, producción e inventario · Scrum',
    problemSolved:
      'Digitaliza el registro de producción, inventario y ventas de una empresa de alimentos, brindando trazabilidad en tiempo real para tomar decisiones operativas sin depender de registros en papel.',
    techStack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'Prisma ORM',
      'PostgreSQL',
      'Docker',
    ],
    highlights: [
      'Planificado y ejecutado bajo marco ágil Scrum con entregas incrementales.',
      'Entorno reproducible en contenedores Docker con base de datos relacional PostgreSQL.',
    ],
    previewVariant: 'erp-inventory',
    demoNotes:
      'Vista previa ilustrativa del módulo operativo. Cuando agregues tu video en /public/media/coquito-demo.mp4, asígnalo en demoVideoUrl dentro de src/data/projects.ts.',
    isPrivateRepo: true,
    featured: true,
  },
  {
    id: 'n8n-workflow-automation',
    title: 'Automatización de Flujos de Trabajo',
    subtitle: 'Integraciones con APIs y procesos desatendidos',
    problemSolved:
      'Elimina tareas administrativas repetitivas entre correo, hojas de cálculo y servicios web, sincronizando información de forma automática, confiable y con trazabilidad ante fallos.',
    techStack: ['n8n', 'Google Workspace APIs', 'OAuth 2.0', 'HTTP / Webhooks'],
    highlights: [
      'Autenticación segura mediante OAuth 2.0 con Google Workspace APIs.',
      'Orquestación de webhooks y peticiones HTTP para reducir carga operativa manual.',
    ],
    previewVariant: 'n8n-flow',
    demoNotes:
      'Esquema ilustrativo de flujo automatizado. Cuando agregues tu video en /public/media/n8n-demo.mp4, asígnalo en demoVideoUrl dentro de src/data/projects.ts.',
    isPrivateRepo: true,
    featured: false,
  },
];
