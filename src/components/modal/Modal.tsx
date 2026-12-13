import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import "./Modal.css";

type ModalProps = {
  aberto: boolean;
  mensagem: string;
  onFechar: () => void;
  // Se informado (em milissegundos), o modal some sozinho depois desse tempo.
  duracao?: number;
  tipo?: "aviso" | "sucesso";
};

function Modal({ aberto, mensagem, onFechar, duracao, tipo = "aviso" }: ModalProps) {
  const idMensagem = useId();
  const caixa = useRef<HTMLDivElement>(null);
  const fecharRef = useRef(onFechar);

  useEffect(() => {
    fecharRef.current = onFechar;
  }, [onFechar]);

  useEffect(() => {
    if (!aberto) return;

    caixa.current?.focus();

    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") fecharRef.current();
    };
    document.addEventListener("keydown", aoTeclar);

    const temporizador = duracao
      ? window.setTimeout(() => fecharRef.current(), duracao)
      : undefined;

    return () => {
      document.removeEventListener("keydown", aoTeclar);
      if (temporizador) window.clearTimeout(temporizador);
    };
  }, [aberto, duracao]);

  if (!aberto) return null;

  return createPortal(
    <div className="modal_fundo" onClick={onFechar} data-lenis-prevent>
      <div
        ref={caixa}
        className={`modal_caixa modal_${tipo}`}
        role="alertdialog"
        aria-modal="true"
        aria-describedby={idMensagem}
        tabIndex={-1}
        onClick={(evento) => evento.stopPropagation()}
      >
        <span className="modal_icone" aria-hidden="true">
          {tipo === "sucesso" ? (
            <svg viewBox="0 0 24 24">
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24">
              <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" />
            </svg>
          )}
        </span>
        <p id={idMensagem} className="modal_mensagem">
          {mensagem}
        </p>
        {duracao ? (
          <span
            className="modal_progresso"
            style={{ animationDuration: `${duracao}ms` }}
            aria-hidden="true"
          />
        ) : (
          <button type="button" className="modal_botao" onClick={onFechar}>
            Ok
          </button>
        )}
      </div>
    </div>,
    document.body,
  );
}

export default Modal;
