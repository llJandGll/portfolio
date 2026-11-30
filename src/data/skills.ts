export type SkillCategoryId =
  | 'frontend'
  | 'backend-db'
  | 'tools-automation';

export type SkillIconKey =
  | 'typescript'
  | 'react'
  | 'tailwindcss'
  | 'tanstack'
  | 'zustand'
  | 'react-hook-form'
  | 'zod'
  | 'recharts'
  | 'nodejs'
  | 'nestjs'
  | 'express'
  | 'postgresql'
  | 'prisma'
  | 'socketio'
  | 'jwt'
  | 'architecture'
  | 'docker'
  | 'turborepo'
  | 'n8n'
  | 'resend'
  | 'oauth'
  | 'google-workspace'
  | 'http-webhooks'
  | 'github-actions';

export interface SkillItem {
  name: string;
  icon: SkillIconKey;
}

export interface SkillGroup {
  id: SkillCategoryId;
  title: string;
  items: SkillItem[];
}

/**
 * Grouped technical skills with 1:1 coherence against projects.ts.
 * Zero subjective ratings, percentages, or IDE entries.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'TanStack Query', icon: 'tanstack' },
      { name: 'Zustand', icon: 'zustand' },
      { name: 'React Hook Form', icon: 'react-hook-form' },
      { name: 'Zod', icon: 'zod' },
      { name: 'Recharts', icon: 'recharts' },
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend & Bases de Datos',
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'Express', icon: 'express' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Prisma ORM', icon: 'prisma' },
      { name: 'Socket.IO', icon: 'socketio' },
      { name: 'JWT', icon: 'jwt' },
      { name: 'Arquitectura Limpia', icon: 'architecture' },
    ],
  },
  {
    id: 'tools-automation',
    title: 'Herramientas & Automatización',
    items: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Turborepo', icon: 'turborepo' },
      { name: 'n8n', icon: 'n8n' },
      { name: 'Resend', icon: 'resend' },
      { name: 'OAuth 2.0', icon: 'oauth' },
      { name: 'Google Workspace APIs', icon: 'google-workspace' },
      { name: 'HTTP / Webhooks', icon: 'http-webhooks' },
      { name: 'GitHub Actions', icon: 'github-actions' },
    ],
  },
];
