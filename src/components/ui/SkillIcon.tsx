import {
  Boxes,
  Braces,
  Cloud,
  Code2,
  Container,
  Database,
  Globe,
  KeyRound,
  Layers,
  Mail,
  Server,
  ShieldCheck,
  Terminal,
  Webhook,
  Workflow,
} from 'lucide-react';
import type { SkillIconKey } from '@/data/skills';

interface SkillIconProps {
  icon: SkillIconKey;
  className?: string;
}

const ICON_MAP = {
  typescript: Code2,
  react: Layers,
  tailwindcss: Boxes,
  zustand: Braces,
  tanstack: Workflow,
  nestjs: ShieldCheck,
  nodejs: Server,
  express: Terminal,
  postgresql: Database,
  prisma: Database,
  architecture: Boxes,
  n8n: Workflow,
  docker: Container,
  turborepo: Cloud,
  infisical: KeyRound,
  resend: Mail,
  oauth: KeyRound,
  'google-workspace': Globe,
  'http-webhooks': Webhook,
} as const;

export function SkillIcon({ icon, className = 'h-4 w-4' }: SkillIconProps) {
  const Icon = ICON_MAP[icon] ?? Code2;
  return <Icon className={className} aria-hidden="true" />;
}
