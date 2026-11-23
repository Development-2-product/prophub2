export const WHATSAPP_NUMBER = '919014908994';

export function createWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string) {
  window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
}
