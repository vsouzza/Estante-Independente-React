import type { NovoProduto, Produto } from "../types/Produto";
import { api } from "./api";

function montarFormulario(dados: NovoProduto, capa: File | null) {
    const formulario = new FormData();

    formulario.append('titulo', dados.titulo);
    formulario.append('autor', dados.autor);
    formulario.append('generoId', String(dados.generoId));
    formulario.append('precoAvulso', String(dados.precoAvulso));
    formulario.append('descricaoCurta', dados.descricaoCurta);
    formulario.append('descricaoLonga', dados.descricaoLonga);
    if (capa) formulario.append('imagem', capa);

    return formulario;
}

const produtoService = {
    async listar() {
        const resposta = await api.get<Produto[]>('produtos');
        return resposta.data;
    },
    async buscar(id: number) {
        const resposta = await api.get<Produto>(`produtos/${id}`)
        return resposta.data;
    },

    async cadastrar(dados: NovoProduto, capa: File) {
        const resposta = await api.post<Produto>('produtos', montarFormulario(dados, capa));
        return resposta.data;
    },

    // A capa só é enviada quando o autor escolhe uma nova; sem ela, a atual é mantida.
    async editar(id: number, dados: NovoProduto, capa: File | null) {
        const resposta = await api.patch<Produto>(`produtos/${id}`, montarFormulario(dados, capa));
        return resposta.data;
    },

    async excluir(id: number) {
        await api.delete(`produtos/${id}`)
    }
}

export default produtoService;
