import { useEffect, useId, useRef, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import "../modal/Modal.css";

type ModalConfirmacaoProps = {
  aberto: boolean;
  mensagem: string;
  detalhe?: string;
  rotuloConfirmar: string;
  rotuloCancelar: string;
  processando?: boolean;
  onConfirmar: () => void;
  onCancelar: () => void;
};

// Pede uma decisão: não fecha com Esc nem clicando fora. Só some quando o usuário escolhe uma opção.
function ModalConfirmacao({
  aberto,
  mensagem,
  detalhe,
  rotuloConfirmar,
  rotuloCancelar,
  processando = false,
  onConfirmar,
  onCancelar,
}: ModalConfirmacaoProps) {
  const idMensagem = useId();
  const cancelar = useRef<HTMLButtonElement>(null);
  const confirmar = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (aberto) cancelar.current?.focus();
  }, [aberto]);

  if (!aberto) return null;

  // Mantém o foco do teclado dentro do modal.
  function aoTeclar(evento: KeyboardEvent<HTMLDivElement>) {
    if (evento.key !== "Tab") return;
    const alvos = [cancelar.current, confirmar.current].filter(
      (botao): botao is HTMLButtonElement => Boolean(botao) && !botao!.disabled,
    );
    if (alvos.length === 0) return;
    const primeiro = alvos[0];
    const ultimo = alvos[alvos.length - 1];
    if (evento.shiftKey && document.activeElement === primeiro) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primeiro.focus();
    }
  }

  return createPortal(
    <div className="modal_fundo" data-lenis-prevent>
      <div
        className="modal_caixa modal_confirmacao"
        role="alertdialog"
        aria-modal="true"
        aria-describedby={idMensagem}
        onKeyDown={aoTeclar}
      >
        <span className="modal_icone" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5" />
          </svg>
        </span>
        <p id={idMensagem} className="modal_mensagem">
          {mensagem}
        </p>
        {detalhe && <p className="modal_detalhe">{detalhe}</p>}
        <div className="modal_acoes">
          <button
            ref={cancelar}
            type="button"
            className="modal_botao modal_botao_secundario"
            onClick={onCancelar}
            disabled={processando}
          >
            {rotuloCancelar}
          </button>
          <button
            ref={confirmar}
            type="button"
            className="modal_botao modal_botao_perigo"
            onClick={onConfirmar}
            disabled={processando}
          >
            {processando ? "Excluindo..." : rotuloConfirmar}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default ModalConfirmacao;
