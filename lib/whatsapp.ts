import { siteConfig } from '@/data/site';

export function getWhatsAppHref(customMessage?: string): string {
  const message = customMessage ?? siteConfig.contact.whatsappMessage;
  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
