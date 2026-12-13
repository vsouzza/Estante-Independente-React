export const WHATSAPP_NUMERO = "5511976277500";

export function criarLinkWhatsapp(mensagem: string) {
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}
