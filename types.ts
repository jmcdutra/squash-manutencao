
export type Language = 'pt' | 'en' | 'es';

export interface Service {
  name: string;
  status: 'operational' | 'maintenance' | 'outage';
}

export interface Translations {
  title: string;
  subtitle: string;
  statusLabel: string;
  description: string;
  support: string;
  operational: string;
  otherServices: string;
}

export type TranslationMap = Record<Language, Translations>;
