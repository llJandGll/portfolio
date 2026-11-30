import {
  BarChart3,
  Boxes,
  Braces,
  CheckSquare,
  KeyRound,
  Webhook,
} from 'lucide-react';
import type { SkillIconKey } from '@/data/skills';

import dockerSvg from '@/assets/icons/docker.svg';
import expressDarkSvg from '@/assets/icons/expressjs-dark.svg';
import expressLightSvg from '@/assets/icons/expressjs-light.svg';
import githubDarkSvg from '@/assets/icons/github-dark.svg';
import githubLightSvg from '@/assets/icons/github-light.svg';
import googleSvg from '@/assets/icons/google.svg';
import jwtSvg from '@/assets/icons/jwt.svg';
import n8nSvg from '@/assets/icons/n8n.svg';
import nestjsSvg from '@/assets/icons/nestjs.svg';
import nodejsSvg from '@/assets/icons/nodejs.svg';
import postgresqlSvg from '@/assets/icons/postgresql.svg';
import prismaDarkSvg from '@/assets/icons/prisma-dark.svg';
import prismaLightSvg from '@/assets/icons/prisma-light.svg';
import reactDarkSvg from '@/assets/icons/react-dark.svg';
import reactLightSvg from '@/assets/icons/react-light.svg';
import reactQuerySvg from '@/assets/icons/reactquery.svg';
import resendDarkSvg from '@/assets/icons/resend-dark.svg';
import resendLightSvg from '@/assets/icons/resend-light.svg';
import socketioDarkSvg from '@/assets/icons/socketio-dark.svg';
import socketioLightSvg from '@/assets/icons/socketio-light.svg';
import tailwindcssSvg from '@/assets/icons/tailwindcss.svg';
import turborepoDarkSvg from '@/assets/icons/turborepo-dark.svg';
import turborepoLightSvg from '@/assets/icons/turborepo-light.svg';
import typescriptSvg from '@/assets/icons/typescript.svg';
import zodSvg from '@/assets/icons/zod.svg';

interface SkillIconProps {
  icon: SkillIconKey;
  className?: string;
}

const SINGLE_SVG_MAP: Partial<Record<SkillIconKey, string>> = {
  typescript: typescriptSvg,
  tailwindcss: tailwindcssSvg,
  tanstack: reactQuerySvg,
  zod: zodSvg,
  nodejs: nodejsSvg,
  nestjs: nestjsSvg,
  postgresql: postgresqlSvg,
  jwt: jwtSvg,
  docker: dockerSvg,
  n8n: n8nSvg,
  'google-workspace': googleSvg,
};

const THEMED_SVG_MAP: Partial<
  Record<SkillIconKey, { light: string; dark: string }>
> = {
  react: { light: reactLightSvg, dark: reactDarkSvg },
  express: { light: expressLightSvg, dark: expressDarkSvg },
  prisma: { light: prismaLightSvg, dark: prismaDarkSvg },
  socketio: { light: socketioLightSvg, dark: socketioDarkSvg },
  turborepo: { light: turborepoLightSvg, dark: turborepoDarkSvg },
  resend: { light: resendLightSvg, dark: resendDarkSvg },
  'github-actions': { light: githubLightSvg, dark: githubDarkSvg },
};

const FALLBACK_ICON_MAP = {
  zustand: Braces,
  'react-hook-form': CheckSquare,
  recharts: BarChart3,
  architecture: Boxes,
  oauth: KeyRound,
  'http-webhooks': Webhook,
} as const;

export function SkillIcon({ icon, className = 'h-4 w-4' }: SkillIconProps) {
  const themed = THEMED_SVG_MAP[icon];
  if (themed) {
    return (
      <>
        <img
          src={themed.light}
          alt=""
          aria-hidden="true"
          className={`${className} object-contain dark:hidden`}
        />
        <img
          src={themed.dark}
          alt=""
          aria-hidden="true"
          className={`${className} hidden object-contain dark:block`}
        />
      </>
    );
  }

  const single = SINGLE_SVG_MAP[icon];
  if (single) {
    return (
      <img
        src={single}
        alt=""
        aria-hidden="true"
        className={`${className} object-contain`}
      />
    );
  }

  const FallbackIcon =
    FALLBACK_ICON_MAP[icon as keyof typeof FALLBACK_ICON_MAP] ?? Boxes;
  return <FallbackIcon className={className} aria-hidden="true" />;
}
