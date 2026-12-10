import type { Avaliacao } from "../types/Avaliacao";
import { api } from "./api";

const avaliacaoService = {
    async listarPorLivro(livroId: number) {
        const resposta = await api.get<Avaliacao[]>('avaliacoes', { params: { livroId } });
        return resposta.data;
    }
}

export default avaliacaoService;
