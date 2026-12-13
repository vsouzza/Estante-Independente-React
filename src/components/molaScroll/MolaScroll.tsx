import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { animate, motion, useMotionValue } from "framer-motion";

type MolaScrollProps = {
  children: ReactNode;
};

// Deslocamento máximo (px) ao puxar além do fim (ou do começo) da página.
const DESLOCAMENTO_MAXIMO = 80;
// Tempo sem novos gestos para considerar que o usuário soltou e a mola pode voltar.
const PAUSA_ANTES_DE_SOLTAR = 110;

// Efeito de mola: ao rolar até o fim (ou o topo) da página e continuar rolando, o conteúdo cede
// um pouco e, ao parar, volta ao lugar balançando. Funciona com roda do mouse, trackpad e toque.
function MolaScroll({ children }: MolaScrollProps) {
  const y = useMotionValue(0);
  const { pathname } = useLocation();

  useEffect(() => {
    y.set(0);
  }, [pathname, y]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let acumulado = 0;
    let temporizador: number | undefined;
    let animacao: ReturnType<typeof animate> | undefined;
    let inicioToque: number | null = null;

    const noFim = () =>
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    const noTopo = () => window.scrollY <= 0;

    // Quanto mais se puxa, mais resistência: o deslocamento tende ao máximo sem passar dele.
    const comResistencia = (puxado: number) =>
      DESLOCAMENTO_MAXIMO * (1 - Math.exp(-puxado / (DESLOCAMENTO_MAXIMO * 2.2)));

    function soltar() {
      window.clearTimeout(temporizador);
      acumulado = 0;
      if (y.get() === 0) return;
      animacao?.stop();
      animacao = animate(y, 0, { type: "spring", stiffness: 190, damping: 11, mass: 1 });
    }

    function puxar(quantidade: number, sentido: 1 | -1) {
      animacao?.stop();
      acumulado = Math.min(acumulado + quantidade, DESLOCAMENTO_MAXIMO * 8);
      // Fim da página: o conteúdo sobe (y negativo). Topo: o conteúdo desce (y positivo).
      y.set(-sentido * comResistencia(acumulado));
      window.clearTimeout(temporizador);
      temporizador = window.setTimeout(soltar, PAUSA_ANTES_DE_SOLTAR);
    }

    const aoRolar = (evento: WheelEvent) => {
      if (evento.ctrlKey || evento.deltaY === 0) return; // ctrl + roda é zoom
      if (evento.deltaY > 0 && noFim()) {
        if (y.get() > 0) soltar();
        else puxar(Math.abs(evento.deltaY), 1);
      } else if (evento.deltaY < 0 && noTopo()) {
        if (y.get() < 0) soltar();
        else puxar(Math.abs(evento.deltaY), -1);
      } else if (y.get() !== 0) {
        soltar(); // voltou a rolar para o outro lado
      }
    };

    const aoTocar = (evento: TouchEvent) => {
      inicioToque = evento.touches[0]?.clientY ?? null;
      animacao?.stop();
    };

    const aoArrastar = (evento: TouchEvent) => {
      if (inicioToque === null) return;
      const puxado = inicioToque - (evento.touches[0]?.clientY ?? inicioToque);
      if (puxado > 0 && noFim()) y.set(-comResistencia(puxado));
      else if (puxado < 0 && noTopo()) y.set(comResistencia(-puxado));
    };

    const aoSoltarToque = () => {
      inicioToque = null;
      soltar();
    };

    window.addEventListener("wheel", aoRolar, { passive: true });
    window.addEventListener("touchstart", aoTocar, { passive: true });
    window.addEventListener("touchmove", aoArrastar, { passive: true });
    window.addEventListener("touchend", aoSoltarToque, { passive: true });
    window.addEventListener("touchcancel", aoSoltarToque, { passive: true });

    return () => {
      window.removeEventListener("wheel", aoRolar);
      window.removeEventListener("touchstart", aoTocar);
      window.removeEventListener("touchmove", aoArrastar);
      window.removeEventListener("touchend", aoSoltarToque);
      window.removeEventListener("touchcancel", aoSoltarToque);
      window.clearTimeout(temporizador);
      animacao?.stop();
    };
  }, [y]);

  return (
    <motion.div
      className="mola_scroll"
      style={{ y, display: "flex", flexDirection: "column", flex: 1 }}
    >
      {children}
    </motion.div>
  );
}

export default MolaScroll;
