export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectDetailPoint {
  title: string;
  description: string;
}

export interface ProjectLayerStack {
  layer: string;
  items: string;
}

export interface ProjectRepoLink {
  label: string;
  url: string;
}

export interface ProjectWorkflowStep {
  step: string;
  name: string;
  meta: string;
}

export interface ProjectWorkflowPreview {
  label: string;
  status: string;
  steps: ProjectWorkflowStep[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  problemSolved: string;
  techStack: string[];
  demoPosterUrl?: string;
  gallery?: ProjectScreenshot[];
  workflowPreview?: ProjectWorkflowPreview;
  problemDetails: ProjectDetailPoint[];
  architectureDetails: ProjectDetailPoint[];
  layerStack: ProjectLayerStack[];
  repoLinks?: ProjectRepoLink[];
  featured?: boolean;
}

export const projectsSection = {
  title: 'Proyectos',
  subtitle:
    'Sistemas enfocados en resolver necesidades operativas reales, mientras sigo desarrollando nuevos módulos y aplicaciones para ampliar este portafolio.',
} as const;

export const projects: ProjectItem[] = [
  {
    id: 'embutidos-coquito',
    title: 'Embutidos Coquito — Sistema POS y Gestión Comercial (Full-Stack)',
    subtitle:
      'Plataforma web de punto de venta, inventario por lotes y operación en tiempo real',
    problemSolved:
      'Plataforma web full-stack de Punto de Venta (POS), control de inventario y gestión operativa en tiempo real desarrollada para Embutidos Coquito. Digitaliza el flujo completo de ventas en mostrador, control de stock de productos perecederos, arqueo de caja y reportes financieros.',
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'TanStack Query',
      'Zustand',
      'React Hook Form',
      'Zod',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma ORM',
      'Socket.IO',
      'JWT',
      'Arquitectura Limpia',
      'Resend',
      'Docker',
    ],
    demoPosterUrl: '/Proyects/Proyect_1/inicio.webp',
    gallery: [
      {
        src: '/Proyects/Proyect_1/inicio.webp',
        caption: 'Panel principal de ventas, métodos de pago y métricas del día',
      },
      {
        src: '/Proyects/Proyect_1/caja.webp',
        caption: 'Arqueo y cierre de caja por turno con cálculo de diferencias',
      },
      {
        src: '/Proyects/Proyect_1/logs.webp',
        caption: 'Historial de auditoría de actividades y sesiones',
      },
    ],
    problemDetails: [
      {
        title: 'Control real de productos alimenticios y peso variable',
        description:
          'Soporta tanto productos por unidad como de peso variable gestionados mediante lotes (ProductBatch) con peso específico, precio por kilogramo y fecha de vencimiento, manteniendo trazabilidad completa de entradas, salidas, ajustes y mermas (StockMovement).',
      },
      {
        title: 'Pagos por QR sin riesgo de sobreventa',
        description:
          'Integra la pasarela Libélula mediante un flujo transaccional de checkout (QrCheckoutSession) con reserva atómica de stock e idempotencia: cuando un cajero genera un QR, el stock queda reservado para evitar ventas paralelas del mismo producto.',
      },
      {
        title: 'Control diario de caja y auditoría',
        description:
          'Gestiona aperturas y cierres de caja (CashRegister) por turno y vendedor con desglose por método de pago (efectivo, tarjeta y QR), cálculo de monto esperado y diferencias, además de historial detallado de auditoría (ActivityLog).',
      },
      {
        title: 'Sincronización multi-terminal en tiempo real',
        description:
          'Mantiene actualizadas las pantallas de ventas, stock y caja entre múltiples dispositivos conectados simultáneamente mediante WebSockets (Socket.IO) sin necesidad de recargar la página.',
      },
    ],
    architectureDetails: [
      {
        title: 'Backend con Arquitectura Limpia',
        description:
          'API REST y servidor WebSocket estructurados en capas (domain, infrastructure, presentation) con casos de uso, repositorios, DTOs y validación estricta de esquemas con Zod.',
      },
      {
        title: 'Autenticación y seguridad',
        description:
          'Login con JWT y Refresh Tokens, control por roles (Administrador y Vendedor), verificación por correo y recuperación con Resend / Nodemailer, más interceptor de Axios con cola de renovación transparente.',
      },
      {
        title: 'Frontend modular por funcionalidades',
        description:
          'Dashboard administrativo y POS responsivo con actualización reactiva de caché (TanStack Query + debounce sobre eventos Socket.IO para evitar múltiples re-renders) y exportación de reportes en PDF y Excel.',
      },
    ],
    layerStack: [
      {
        layer: 'Frontend',
        items:
          'React 19, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand, React Hook Form, Zod, Axios, Socket.IO Client, React PDF (@react-pdf/renderer), ExcelJS, Vitest',
      },
      {
        layer: 'Backend',
        items:
          'Node.js, TypeScript, Express 5, Prisma ORM (@prisma/adapter-pg), PostgreSQL 17, Socket.IO, JWT, bcryptjs, Resend / Nodemailer',
      },
      {
        layer: 'Integraciones e infraestructura',
        items: 'Pasarela de pagos QR Libélula, Docker / Docker Compose',
      },
    ],
    repoLinks: [
      {
        label: 'Backend',
        url: 'https://github.com/UniversityDegreeProject/Coquito-Backend',
      },
      {
        label: 'Frontend',
        url: 'https://github.com/UniversityDegreeProject/Coquitos-Dashboard',
      },
    ],
    featured: true,
  },
  {
    id: 'multiservices-360',
    title: 'MultiServices360 — Plataforma SaaS Comercial y Conciliación Financiera',
    subtitle: 'Dueño del proyecto · Full-Stack Monorepo',
    badge: 'Aplicación propia en producción',
    problemSolved:
      'Plataforma web SaaS en monorepo creada y operada por mí para mi negocio propio MultiServices360. Centraliza la venta de productos digitales, suscripciones, licencias multi-slot y recargas, junto con el control de cuentas matrices y la conciliación bancaria de caja en vivo.',
    techStack: [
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
    demoPosterUrl: '/Proyects/Proyect_2/inicio.webp',
    gallery: [
      {
        src: '/Proyects/Proyect_2/inicio.webp',
        caption:
          'Panel principal con ocupación de slots, facturación QR y ganancia neta real',
      },
      {
        src: '/Proyects/Proyect_2/finanzas.webp',
        caption:
          'Control de caja mensual, costos de claves (COGS) y conciliación bancaria en vivo',
      },
      {
        src: '/Proyects/Proyect_2/keys_screen.webp',
        caption:
          'Administración de planes, ciclos de renovación y licencias compartidas',
      },
      {
        src: '/Proyects/Proyect_2/login.webp',
        caption:
          'Acceso seguro para personal autorizado con roles y cookies HTTP-only',
      },
      {
        src: '/Proyects/Proyect_2/staff.webp',
        caption:
          'Gestión de operadores, permisos y monitoreo de actividad en línea',
      },
    ],
    problemDetails: [
      {
        title:
          'Control del ciclo de vida de licencias compartidas y prevención de sobreventa',
        description:
          'Administra claves oficiales multi-slot (hasta 3 dispositivos simultáneos por clave) sincronizando accountEndDate en GamingAccount, permitiendo migraciones atómicas de clientes (AssignGamingSlotUseCase, MigratePayersToExistingKeyUseCase) con historial inmutable (GamingDeviceHistory).',
      },
      {
        title:
          'Conciliación bancaria real y resolución de discrepancias de caja',
        description:
          'Gestiona períodos mensuales de caja (CashPeriod) y calcula en tiempo real el saldo proyectado (projectedBankBalance) desde el saldo inicial (startingBalance), sumando ingresos por QR y deduciendo costos de claves en USD (COGS) y gastos por categoría (Expense).',
      },
      {
        title: 'Gestión centralizada de cuentas matrices y compras in-game',
        description:
          'Consolida el catálogo de correos matrices Gmail (GamingMailbox) y órdenes de recarga (TopUpOrder) con soporte para bundles e ítems (TopUpSkuKind), aplicando integridad relacional para impedir el borrado accidental de credenciales activas.',
      },
      {
        title: 'Seguimiento de renovaciones y vencimientos',
        description:
          'Detecta cuentas próximas a vencer mediante un planificador diario (RenewalNotificationScheduler) y mantiene registro histórico (RenewalNotificationLog) para agilizar la gestión comercial.',
      },
    ],
    architectureDetails: [
      {
        title: 'Monorepo con Arquitectura Limpia en NestJS',
        description:
          'Backend desacoplado estructurado en capas concéntricas (domain, application, infrastructure, interface) con casos de uso de responsabilidad única, transacciones serializables en Prisma y contratos tipados compartidos con Zod (@ms360/shared).',
      },
      {
        title: 'Frontend reactivo de alta densidad',
        description:
          'Interfaz administrativa responsiva en React 19 con vistas duales (Grid y Lista compacta mediante usePersistedViewMode), paginación y ordenamiento server-side (useGamingAccounts), búsqueda multi-campo y gráficos con Recharts (CashflowHeroCard).',
      },
      {
        title: 'Seguridad, roles y gestión no destructiva de base de datos',
        description:
          'Autenticación con JWT, control basado en roles (RolesGuard ADMIN y OPERATOR), cookies HTTP-only, flujo de correcciones de precio supervisadas (PriceCorrectionRequest) y protocolo de migraciones seguras en PostgreSQL.',
      },
    ],
    layerStack: [
      {
        layer: 'Frontend',
        items:
          'React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Query (@tanstack/react-query), Zustand, React Router 7, Recharts, Lucide React',
      },
      {
        layer: 'Backend',
        items:
          'Node.js, TypeScript, NestJS 11, Prisma ORM 7, PostgreSQL (@prisma/adapter-pg), Zod, @nestjs/schedule (Cron Jobs), JWT, bcryptjs',
      },
      {
        layer: 'Arquitectura e infraestructura',
        items:
          'Turborepo, pnpm workspaces, ESLint, Git / GitHub Actions, PostgreSQL con connection pooling',
      },
    ],
    repoLinks: [
      {
        label: 'Código',
        url: 'https://github.com/MultiServices360/Multiservices360_software',
      },
    ],
    featured: true,
  },
  {
    id: 'n8n-workflow-automation',
    title: 'Automatización de Flujos de Trabajo',
    subtitle: 'Integraciones con APIs y procesos desatendidos',
    problemSolved:
      'Elimina tareas administrativas repetitivas entre correo, hojas de cálculo y servicios web, sincronizando información de forma automática, confiable y con trazabilidad ante fallos.',
    techStack: ['n8n', 'Google Workspace APIs', 'OAuth 2.0', 'HTTP / Webhooks'],
    workflowPreview: {
      label: 'FLUJO AUTOMATIZADO · N8N',
      status: 'OAuth 2.0 activo',
      steps: [
        { step: '01', name: 'Disparador Webhook', meta: 'Petición HTTP' },
        { step: '02', name: 'Google Workspace', meta: 'OAuth 2.0' },
        { step: '03', name: 'Sincronización', meta: 'Hojas y correo' },
      ],
    },
    problemDetails: [
      {
        title: 'Sincronización automática entre servicios',
        description:
          'Conecta webhooks HTTP, hojas de cálculo y correo corporativo para evitar carga manual de registros y reducir errores operativos.',
      },
    ],
    architectureDetails: [
      {
        title: 'Autenticación delegada segura',
        description:
          'Uso de credenciales OAuth 2.0 sobre Google Workspace APIs y manejo estructurado de errores ante fallos de red.',
      },
    ],
    layerStack: [
      {
        layer: 'Orquestación e integración',
        items: 'n8n, Google Workspace APIs, OAuth 2.0, HTTP / Webhooks',
      },
    ],
    featured: false,
  },
];
