import { notFound } from 'next/navigation';

const dictionaries: Record<string, Record<string, string>> = {
  fr: {
    welcome: 'Bienvenue sur IA-PEDAGO'
  },
  en: {
    welcome: 'Welcome to IA-PEDAGO'
  }
};

type Params = {
  locale: string;
};

export async function getRequestConfig({ locale }: Params) {
  const messages = dictionaries[locale];
  if (!messages) {
    notFound();
  }
  return { locale, messages };
}
