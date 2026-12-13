export type Perfil = 'leitor' | 'autor';

export type Usuario = {
    id: number;
    nome: string;
    email: string;
    perfil: Perfil;
};

export type RespostaLogin = {
    accessToken: string;
    user: Usuario;
}
