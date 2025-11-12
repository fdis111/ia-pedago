import { getRequestConfig } from './request';

export async function getMessages() {
  const config = await getRequestConfig({ locale: 'fr' });
  return config.messages;
}
