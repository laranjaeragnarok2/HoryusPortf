export const WHATSAPP_NUMBER = "5573981704442";

export const DEFAULT_WHATSAPP_MESSAGE =
    "Olá, Arthur! Vim pelo seu portfólio e quero conversar sobre um projeto.";

export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
