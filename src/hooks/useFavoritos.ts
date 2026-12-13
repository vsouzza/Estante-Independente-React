import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import type { Favorito } from "../types/Favorito";
import authService from "../services/authService";
import favoritoService from "../services/favoritoService";
import { useUsuario } from "./useUsuario";

// Favoritos do leitor logado. Autores não favoritam (podeFavoritar = false).
// Quem não está logado vê o coração e, ao clicar, é levado ao login e volta para a mesma página.
export function useFavoritos() {
    const usuario = useUsuario();
    const navigate = useNavigate();
    const location = useLocation();
    const ehLeitor = usuario?.perfil === 'leitor';
    const usuarioId = usuario?.id;

    const [carregados, setCarregados] = useState<Favorito[]>([]);
    const [carregado, setCarregado] = useState(false);
    const emAndamento = useRef(new Set<number>());

    useEffect(() => {
        if (!ehLeitor) return;
        let ativo = true;
        favoritoService.listar()
            .then((lista) => { if (ativo) { setCarregados(lista); setCarregado(true); } })
            .catch(() => { if (ativo) setCarregado(true); });
        return () => { ativo = false; };
    }, [ehLeitor, usuarioId]);

    const favoritos = ehLeitor ? carregados : [];
    const ids = new Set(favoritos.map((favorito) => favorito.livroId));

    const alternar = useCallback(async (livroId: number) => {
        if (!usuario) {
            navigate('/login', { state: { from: location.pathname + location.search } });
            return;
        }
        if (!ehLeitor || emAndamento.current.has(livroId)) return;

        emAndamento.current.add(livroId);
        try {
            const existente = carregados.find((favorito) => favorito.livroId === livroId);
            if (existente) {
                await favoritoService.remover(existente.id);
                setCarregados((atual) => atual.filter((favorito) => favorito.id !== existente.id));
            } else {
                const criado = await favoritoService.adicionar(livroId);
                setCarregados((atual) => atual.some((f) => f.id === criado.id) ? atual : [...atual, criado]);
            }
        } catch (erro) {
            if (isAxiosError(erro) && erro.response?.status === 401) {
                authService.sair();
                navigate('/login', { state: { from: location.pathname + location.search } });
            }
        } finally {
            emAndamento.current.delete(livroId);
        }
    }, [usuario, ehLeitor, carregados, navigate, location.pathname, location.search]);

    return {
        ids,
        carregado,
        alternar,
        // Autores não veem o coração; leitores e visitantes veem.
        podeFavoritar: usuario?.perfil !== 'autor',
    };
}
