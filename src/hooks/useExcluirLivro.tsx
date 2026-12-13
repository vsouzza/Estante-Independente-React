import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import type { Produto } from "../types/Produto";
import authService from "../services/authService";
import produtoService from "../services/produtoService";
import Modal from "../components/modal/Modal";
import ModalConfirmacao from "../components/confirmacao/ModalConfirmacao";

type Opcoes = {
  // Chamado assim que a API confirma a exclusão (para tirar o livro da tela).
  aoExcluir?: (livro: Produto) => void;
  // Chamado quando o aviso de sucesso termina (ex.: voltar ao catálogo).
  aoTerminar?: () => void;
};

// Fluxo de exclusão: confirmação que só fecha com uma escolha → "Livro deletado com sucesso." por 2,5 s.
// A página só precisa chamar pedirExclusao(livro) e renderizar {modais}.
export function useExcluirLivro({ aoExcluir, aoTerminar }: Opcoes = {}) {
  const navigate = useNavigate();
  const location = useLocation();
  const [alvo, setAlvo] = useState<Produto | null>(null);
  const [processando, setProcessando] = useState(false);
  const [excluido, setExcluido] = useState(false);
  const [erro, setErro] = useState("");

  async function confirmar() {
    if (!alvo) return;
    setProcessando(true);
    try {
      await produtoService.excluir(alvo.id);
      aoExcluir?.(alvo);
      setAlvo(null);
      setExcluido(true);
    } catch (falha) {
      setAlvo(null);
      if (isAxiosError(falha) && falha.response?.status === 401) {
        authService.sair();
        navigate("/login", { state: { from: location.pathname + location.search } });
      } else if (isAxiosError(falha) && falha.response?.status === 404) {
        // Já tinha sido excluído por outra pessoa: some da tela do mesmo jeito.
        aoExcluir?.(alvo);
        setErro("Este livro já havia sido excluído.");
      } else if (isAxiosError(falha) && falha.response?.status === 403) {
        setErro("Apenas autores podem excluir livros.");
      } else {
        setErro("Não foi possível excluir o livro. Tente novamente.");
      }
    } finally {
      setProcessando(false);
    }
  }

  const modais = (
    <>
      <ModalConfirmacao
        aberto={alvo !== null}
        mensagem="Deseja realmente excluir este livro?"
        detalhe={alvo ? `“${alvo.titulo}” será removido do catálogo. Essa ação não pode ser desfeita.` : undefined}
        rotuloConfirmar="Excluir"
        rotuloCancelar="Cancelar"
        processando={processando}
        onConfirmar={confirmar}
        onCancelar={() => setAlvo(null)}
      />
      <Modal
        aberto={excluido}
        tipo="sucesso"
        mensagem="Livro deletado com sucesso."
        duracao={2500}
        onFechar={() => {
          setExcluido(false);
          aoTerminar?.();
        }}
      />
      <Modal aberto={Boolean(erro)} mensagem={erro} onFechar={() => setErro("")} />
    </>
  );

  return { pedirExclusao: setAlvo, modais };
}
