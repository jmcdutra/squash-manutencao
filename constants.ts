
import { TranslationMap, Service } from './types';

export const LANGUAGES = [
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'Español', flag: '🇪🇸' }
];

export const SERVICES: Service[] = [
  { name: 'API', status: 'operational' },
  { name: 'Proteção (Squash Vulcan)', status: 'operational' },
  { name: 'API Auth Discord', status: 'operational' },
  { name: 'API Whitelist', status: 'operational' },
  { name: 'API Phone System', status: 'operational' },
];

export const TRANSLATIONS: TranslationMap = {
  pt: {
    title: 'Squash Codes',
    subtitle: 'Manutenção em andamento',
    statusLabel: 'STATUS ATUAL:',
    description: 'Estamos realizando uma manutenção em nossa infraestrutura. O site está indisponível, mas todos os outros serviços estão funcionando normalmente. Caso precise de suporte, não hesite em entrar em contato conosco.',
    support: 'Suporte',
    operational: 'Operacional',
    otherServices: 'Outros Serviços'
  },
  en: {
    title: 'Squash Codes',
    subtitle: 'Maintenance in progress',
    statusLabel: 'CURRENT STATUS:',
    description: 'We are performing maintenance on our infrastructure. The website is currently unavailable, but all other services are operating normally. If you need support, please do not hesitate to contact us.',
    support: 'Support',
    operational: 'Operational',
    otherServices: 'Other Services'
  },
  es: {
    title: 'Squash Codes',
    subtitle: 'Mantenimiento en curso',
    statusLabel: 'ESTADO ACTUAL:',
    description: 'Estamos realizando tareas de mantenimiento en nuestra infraestructura. El sitio web no está disponible en este momento, pero todos los demás servicios funcionan con normalidade. Si necesita asistencia, no dude en ponerse en contacto con nosotros.',
    support: 'Soporte',
    operational: 'Operativo',
    otherServices: 'Otros Servicios'
  }
};
