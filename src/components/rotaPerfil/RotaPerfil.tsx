import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Modal from "../modal/Modal";
import { useUsuario } from "../../hooks/useUsuario";
import { mensagemPerfilErrado } from "../../utils/acesso";
import type { Perfil } from "../../types/Usuario";

type RotaPerfilProps = {
  perfil: Perfil;
  children: ReactNode;
};

// Só deixa passar quem está logado com o perfil pedido (autor ou leitor).
// Sem login → vai para a página de login. Perfil errado → aviso por alguns segundos e volta para o início.
function RotaPerfil({ perfil, children }: RotaPerfilProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const usuario = useUsuario();

  // Página que o usuário tentou abrir; o login usa isso para devolvê-lo ao lugar certo.
  const [origem] = useState(location.pathname + location.search);
  const redirecionado = useRef(false);

  // O redirecionamento é feito uma única vez. Com a animação de saída entre páginas, esta rota
  // continua montada por alguns instantes depois da navegação e não pode redirecionar de novo.
  useEffect(() => {
    if (usuario || redirecionado.current) return;
    redirecionado.current = true;
    navigate("/login", { replace: true, state: { from: origem } });
  }, [usuario, navigate, origem]);

  if (!usuario) return null;

  if (usuario.perfil !== perfil) {
    return (
      <main>
        <Modal
          aberto
          mensagem={mensagemPerfilErrado(perfil)}
          duracao={2500}
          onFechar={() => navigate("/", { replace: true })}
        />
      </main>
    );
  }

  return <>{children}</>;
}

export default RotaPerfil;
