import type { Favorito } from "../types/Favorito";
import { api } from "./api";

const favoritoService = {
    async listar() {
        const resposta = await api.get<Favorito[]>('favoritos');
        return resposta.data;
    },
    async adicionar(livroId: number) {
        const resposta = await api.post<Favorito>('favoritos', { livroId });
        return resposta.data;
    },
    async remover(id: number) {
        await api.delete(`favoritos/${id}`);
    }
}

export default favoritoService;
