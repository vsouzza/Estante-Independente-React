import type { Produto, ProdutoRequest } from "../types/Produto";
import { api } from "./api";

const produtoService = {
    async listar() {
        const resposta = await api.get<Produto[]>('produtos');
        return resposta.data;
    },
    async buscar(id: number) {
        const resposta = await api.get<Produto>(`produtos/${id}`)
        return resposta.data;
    },

    async cadastrar(dados: ProdutoRequest, arquivo: File) {
        const formulario = new FormData();

        formulario.append('titulo', dados.titulo);
        formulario.append('autor', dados.autor);
        formulario.append('generoId', String(dados.generoId));
        formulario.append('nota', String(dados.nota));
        formulario.append('incluidoNaAssinatura', String(dados.incluidoNaAssinatura));
        formulario.append(
            'precoAssinatura',
            dados.precoAssinatura === null ? '' : String(dados.precoAssinatura)
        );
        formulario.append('precoAvulso', String(dados.precoAvulso));
        formulario.append('ativo', String(dados.ativo));
        formulario.append('imagem', arquivo);

        const resposta = await api.post<Produto>('produtos', formulario);

        return resposta.data;
    },

    async atualizar(id: number, dados: ProdutoRequest) {
        const resposta = await api.put<Produto>(`produtos/${id}`, dados);
        return resposta.data;
    },
    async excluir(id: number) {
        await api.delete(`produtos/${id}`)
    }
}

export default produtoService;