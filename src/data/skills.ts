export type SkillCategoryId =
  | 'frontend'
  | 'backend-db'
  | 'tools-automation';

export type SkillIconKey =
  | 'typescript'
  | 'react'
  | 'tailwindcss'
  | 'zustand'
  | 'tanstack'
  | 'nestjs'
  | 'nodejs'
  | 'express'
  | 'postgresql'
  | 'prisma'
  | 'architecture'
  | 'n8n'
  | 'docker'
  | 'turborepo'
  | 'infisical'
  | 'resend'
  | 'oauth'
  | 'google-workspace'
  | 'http-webhooks';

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
      { name: 'Zustand', icon: 'zustand' },
      { name: 'TanStack Query', icon: 'tanstack' },
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend & Bases de Datos',
    items: [
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express', icon: 'express' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Prisma ORM', icon: 'prisma' },
      { name: 'Arquitectura Hexagonal', icon: 'architecture' },
    ],
  },
  {
    id: 'tools-automation',
    title: 'Herramientas & Automatización',
    items: [
      { name: 'n8n', icon: 'n8n' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Turborepo', icon: 'turborepo' },
      { name: 'Infisical', icon: 'infisical' },
      { name: 'Resend', icon: 'resend' },
      { name: 'OAuth 2.0', icon: 'oauth' },
      { name: 'Google Workspace APIs', icon: 'google-workspace' },
      { name: 'HTTP / Webhooks', icon: 'http-webhooks' },
    ],
  },
];
