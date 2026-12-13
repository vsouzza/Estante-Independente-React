import type { Perfil } from "../types/Usuario";

// Páginas que só um tipo de usuário pode abrir.
const PERFIL_POR_PAGINA: Record<string, Perfil> = {
    '/formulario': 'autor',
    '/biblioteca': 'leitor',
};

export function perfilExigidoPara(caminho: string): Perfil | undefined {
    const pagina = '/' + (caminho.split(/[/?#]/)[1] ?? '').toLowerCase();
    return PERFIL_POR_PAGINA[pagina];
}

export function mensagemPerfilErrado(exigido: Perfil) {
    return exigido === 'autor' ? 'Você não é autor.' : 'Você não é leitor.';
}
