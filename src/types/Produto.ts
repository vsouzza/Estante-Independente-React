export type Produto = {
    id: number;
    titulo: string;
    autor: string;
    generoId: number;
    nota: number;
    precoAvulso: number;
    imagem: string;
    ativo: boolean;
    // Conta (autor) que cadastrou o livro; só ela pode excluí-lo.
    autorId?: number;
    descricaoCurta?: string;
    descricaoLonga?: string;
};

export type ProdutoRequest = Omit<Produto, 'id'>;

// Dados enviados pelo formulário (cadastro e edição). A capa vai como arquivo e a nota
// e o status são definidos pela API.
export type NovoProduto = {
    titulo: string;
    autor: string;
    generoId: number;
    precoAvulso: number;
    descricaoCurta: string;
    descricaoLonga: string;
};
