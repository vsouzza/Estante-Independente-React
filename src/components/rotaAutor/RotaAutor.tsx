import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Modal from "../modal/Modal";
import authService from "../../services/authService";

type RotaAutorProps = {
  children: ReactNode;
};


function RotaAutor({ children }: RotaAutorProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const usuario = authService.usuarioLogado();

  const [origem] = useState(location.pathname);
  const redirecionado = useRef(false);

  useEffect(() => {
    if (usuario || redirecionado.current) return;
    redirecionado.current = true;
    navigate("/login", { replace: true, state: { from: origem } });
  }, [usuario, navigate, origem]);

  if (!usuario) return null;

  if (usuario.perfil !== "autor") {
    return (
      <main>
        <Modal
          aberto
          mensagem="Você não é autor."
          duracao={2500}
          onFechar={() => navigate("/", { replace: true })}
        />
      </main>
    );
  }

  return <>{children}</>;
}

export default RotaAutor;
