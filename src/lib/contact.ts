import settings from '../content/settings.json';
import { t, type Lang } from './i18n';

/** Link de WhatsApp con mensaje ya escrito. */
export function waLink(lang: Lang, text?: string) {
  const msg = text ?? t(settings.messages.whatsapp, lang);
  return `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
}

/** Link de correo con asunto y cuerpo ya escritos. */
export function mailLink(lang: Lang, subject?: string, body?: string) {
  const s = subject ?? t(settings.messages.emailSubject, lang);
  const b = body ?? t(settings.messages.emailBody, lang);
  return `mailto:${settings.email}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`;
}
