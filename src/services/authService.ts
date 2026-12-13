import type { RespostaLogin, Usuario } from "../types/Usuario"
import { api } from "./api"

// Disparado quando alguém entra ou sai, para o Header e as páginas atualizarem na hora.
export const EVENTO_SESSAO = 'sessao-alterada';

function avisarMudanca() {
    window.dispatchEvent(new Event(EVENTO_SESSAO));
}

const authService = {
    async logar(email:string, senha: string) {
        const resposta = await api.post<RespostaLogin>('login', {email, 'password': senha})
        const usuario: Usuario = { ...resposta.data.user, perfil: resposta.data.user.perfil ?? 'leitor' };
        sessionStorage.setItem('token', resposta.data.accessToken);
        sessionStorage.setItem('usuario', JSON.stringify(usuario));
        avisarMudanca();
        return usuario;
    },

    usuarioLogado(): Usuario | null {
        try {
            const token = sessionStorage.getItem('token');
            const usuario = sessionStorage.getItem('usuario');
            return token && usuario ? (JSON.parse(usuario) as Usuario) : null;
        } catch {
            return null;
        }
    },

    sair() {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('usuario');
        avisarMudanca();
    }
}

export default authService;
