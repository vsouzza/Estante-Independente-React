
export type Produto = {
    id: number;
    titulo: string;
    autor: string;
    generoId: number;
    nota: number;
    incluidoNaAssinatura: boolean;
    precoAssinatura: number | null;
    precoAvulso: number;
    imagem: string;
    ativo: boolean;
};

export type ProdutoRequest = Omit<Produto, 'id'>;
