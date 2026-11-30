import { profile } from '@/data/profile';
import type { SkillIconKey } from '@/data/skills';
import type { TypewriterPhrase } from '@/components/ui/TypewriterText';

export type ArchitectureTabId = 'hexagonal' | 'frontend' | 'automation';

export type CodeTokenTone = 'keyword' | 'type' | 'string' | 'comment';

export interface ArchitectureSnippetLine {
  num: string;
  tokens: Array<{
    text: string;
    tone?: CodeTokenTone;
  }>;
}

export interface ArchitectureSnippet {
  id: ArchitectureTabId;
  fileName: string;
  label: string;
  lines: ArchitectureSnippetLine[];
}

export interface CoreStackTile {
  name: string;
  icon: SkillIconKey;
}

export const heroCopy = {
  downloadCvLabel: 'Descargar CV',
  viewProjectsLabel: 'Ver proyectos',
  socialHeading: 'Redes y contacto',
  emailChannelLabel: 'Correo electrónico',
  stackHeading: 'Tecnologías clave',
  viewAllStackLabel: 'Ver todas →',
  codeTabsAriaLabel: 'Ejemplos de arquitectura',
} as const;

export const heroHeadlinePhrases: readonly TypewriterPhrase[] = [
  { text: profile.lastName, pauseMs: 1400 },
  { text: 'Desarrollador Full-Stack', pauseMs: 1100 },
  { text: 'Ingeniero de Sistemas', pauseMs: 1100 },
];

export const heroCoreStack: readonly CoreStackTile[] = [
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'React', icon: 'react' },
  { name: 'NestJS', icon: 'nestjs' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'n8n / APIs', icon: 'n8n' },
  { name: 'Docker', icon: 'docker' },
];

export const architectureSnippets: readonly ArchitectureSnippet[] = [
  {
    id: 'hexagonal',
    fileName: 'license.usecase.ts',
    label: 'NestJS',
    lines: [
      {
        num: '01',
        tokens: [
          {
            text: '// Dominio desacoplado de infraestructura',
            tone: 'comment',
          },
        ],
      },
      {
        num: '02',
        tokens: [
          { text: 'export class ', tone: 'keyword' },
          { text: 'RenewLicenseUseCase', tone: 'type' },
          { text: ' {' },
        ],
      },
      {
        num: '03',
        tokens: [
          { text: '  constructor(', tone: 'keyword' },
          { text: 'private repo: ' },
          { text: 'LicensePort', tone: 'type' },
          { text: ') {}' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '  async ', tone: 'keyword' },
          { text: 'execute(id: ' },
          { text: 'string', tone: 'type' },
          { text: ') {' },
        ],
      },
      {
        num: '05',
        tokens: [
          { text: '    return ', tone: 'keyword' },
          { text: 'this.repo.activate(id);' },
        ],
      },
      {
        num: '06',
        tokens: [{ text: '  }' }],
      },
      {
        num: '07',
        tokens: [{ text: '}' }],
      },
    ],
  },
  {
    id: 'frontend',
    fileName: 'useSubscriptions.ts',
    label: 'React',
    lines: [
      {
        num: '01',
        tokens: [
          { text: '// Caché tipada y sincronización en UI', tone: 'comment' },
        ],
      },
      {
        num: '02',
        tokens: [
          { text: 'export function ', tone: 'keyword' },
          { text: 'useSubscriptions', tone: 'type' },
          { text: '(id: ' },
          { text: 'string', tone: 'type' },
          { text: ') {' },
        ],
      },
      {
        num: '03',
        tokens: [
          { text: '  return ', tone: 'keyword' },
          { text: 'useQuery({' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '    queryKey: [' },
          { text: "'subscriptions'", tone: 'string' },
          { text: ', id],' },
        ],
      },
      {
        num: '05',
        tokens: [
          { text: '    queryFn: () => ' },
          { text: 'api.listByTenant(id),' },
        ],
      },
      {
        num: '06',
        tokens: [{ text: '  });' }],
      },
      {
        num: '07',
        tokens: [{ text: '}' }],
      },
    ],
  },
  {
    id: 'automation',
    fileName: 'workspace-sync.json',
    label: 'n8n',
    lines: [
      {
        num: '01',
        tokens: [
          { text: '// Orquestación sin tareas manuales', tone: 'comment' },
        ],
      },
      {
        num: '02',
        tokens: [{ text: '{' }],
      },
      {
        num: '03',
        tokens: [
          { text: '  "trigger"', tone: 'keyword' },
          { text: ': ' },
          { text: '"webhook.verified"', tone: 'string' },
          { text: ',' },
        ],
      },
      {
        num: '04',
        tokens: [
          { text: '  "auth"', tone: 'keyword' },
          { text: ': ' },
          { text: '"OAuth 2.0 · Workspace"', tone: 'string' },
          { text: ',' },
        ],
      },
      {
        num: '05',
        tokens: [
          { text: '  "pipeline"', tone: 'keyword' },
          { text: ': [' },
          { text: '"Sheets"', tone: 'string' },
          { text: ', ' },
          { text: '"Gmail"', tone: 'string' },
          { text: ', ' },
          { text: '"DB"', tone: 'string' },
          { text: ']' },
        ],
      },
      {
        num: '06',
        tokens: [{ text: '}' }],
      },
    ],
  },
];
