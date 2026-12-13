export const WHATSAPP_NUMERO = "NUMERO_DO_WHATSAPP";

export function criarLinkWhatsapp(mensagem: string) {
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}
