export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  dateOrHours: string;
  certificateUrl?: string;
}

export const certifications: CertificationItem[] = [
  {
    id: 'git-upea',
    title: 'Curso Práctico de Git',
    issuer: 'Posgrado — Universidad Pública de El Alto (UPEA)',
    dateOrHours: 'Dic 2024 · 100 hrs',
  },
  {
    id: 'js-es6-udemy',
    title: 'JavaScript ES6 y ES5',
    issuer: 'Udemy',
    dateOrHours: 'Completado',
  },
  {
    id: 'prog-principiantes-devtalles',
    title: 'Programación para Principiantes',
    issuer: 'DevTalles',
    dateOrHours: 'Completado',
  },
  {
    id: 'fullstack-n8n',
    title: 'Especialización Full-Stack y n8n',
    issuer: 'DevTalles / Udemy',
    dateOrHours: 'Completado',
  },
];
