import { useMemo, useSyncExternalStore } from "react";
import type { Usuario } from "../types/Usuario";
import { EVENTO_SESSAO } from "../services/authService";

function assinar(aoMudar: () => void) {
    window.addEventListener(EVENTO_SESSAO, aoMudar);
    window.addEventListener('storage', aoMudar);
    return () => {
        window.removeEventListener(EVENTO_SESSAO, aoMudar);
        window.removeEventListener('storage', aoMudar);
    };
}

function lerSessao() {
    try {
        return sessionStorage.getItem('token') ? sessionStorage.getItem('usuario') : null;
    } catch {
        return null;
    }
}

// Usuário logado (ou null). Atualiza sozinho quando alguém entra ou sai.
export function useUsuario(): Usuario | null {
    const bruto = useSyncExternalStore(assinar, lerSessao, () => null);
    return useMemo(() => {
        try {
            return bruto ? (JSON.parse(bruto) as Usuario) : null;
        } catch {
            return null;
        }
    }, [bruto]);
}
