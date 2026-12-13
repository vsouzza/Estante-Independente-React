import { useState, type FormEvent } from 'react';
import { Link, NavLink, createSearchParams, useNavigate, useSearchParams } from 'react-router-dom';
import authService from '../../services/authService';
import { useUsuario } from '../../hooks/useUsuario';
import logo from '../../assets/imgs/ESTANTE INDEPENDENTE SVG.svg';
import './Header.css';


function Header() {
  const navigate = useNavigate();
  const usuario = useUsuario();
  const [params] = useSearchParams();

  // O campo acompanha a busca que está na URL (e limpa quando ela sai de lá).
  const buscaNaUrl = params.get('busca') ?? '';
  const [termo, setTermo] = useState(buscaNaUrl);
  const [buscaAnterior, setBuscaAnterior] = useState(buscaNaUrl);
  if (buscaNaUrl !== buscaAnterior) {
    setBuscaAnterior(buscaNaUrl);
    setTermo(buscaNaUrl);
  }

  function sair() {
    authService.sair();
    navigate('/');
  }

  const classeLink = ({ isActive }: { isActive: boolean }) => (isActive ? 'link_ativo' : undefined);

  function buscar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const texto = termo.trim();
    navigate({
      pathname: '/Catalogo',
      search: texto ? `?${createSearchParams({ busca: texto })}` : '',
    });
  }

return (
<header>
  <div className="container_ger container_header">
   <Link to="/"><img src={logo} alt="Estante Independente" /></Link>
    
    <nav className="nav_header">
      <NavLink to="/biblioteca" className={classeLink}>Biblioteca</NavLink>
      <NavLink to="/sobre-nos" className={classeLink}>Sobre nós</NavLink>
    </nav>
    <form className="box_busca" role="search" onSubmit={buscar}>
      <input
        name="busca"
        aria-label="Buscar livros, autores ou histórias"
        placeholder="Busque por livros, autores ou histórias..."
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        value={termo}
        onChange={(evento) => setTermo(evento.target.value)}
      />
      <button type="submit" className="botao_busca" aria-label="Buscar">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="M456.1 112.7C465.7 102.1 479.3 96 493.6 96C521.4 96 544 118.6 544 146.4C544 160.7 537.9 174.3 527.3 183.9L324.8 366.2L273.8 315.2L456.1 112.7zM249.6 336.2L303.7 390.3L279.9 467.6C276.9 477.5 269.2 485.3 259.4 488.5L131.2 531.4L198.7 464C199.1 464 199.6 464 200 464C213.3 464 224 453.3 224 440C224 426.7 213.3 416 200 416C186.7 416 176 426.7 176 440C176 440.4 176 440.9 176 441.3L108.6 508.8L151.4 380.5C154.7 370.7 162.5 363.1 172.3 360L249.6 336.2zM493.6 64C470.2 64 448 73.9 432.3 91.3L239.1 306L162.9 329.4C143.1 335.5 127.5 350.7 121 370.3L66.9 532.6C58.6 557.6 82.4 581.4 107.4 573.1L269.6 519C289.2 512.5 304.5 496.9 310.5 477.1L334 400.9L548.7 207.7C566.1 192.1 576 169.8 576 146.4C576 100.9 539.1 64 493.6 64z"/></svg>
      </button>
    </form>
    {usuario ? (
      <div className="sessao_header">
        <span className="saudacao_header">
          Olá, {usuario.nome.split(' ')[0]}
          <small>{usuario.perfil === 'autor' ? 'Autor' : 'Leitor'}</small>
        </span>
        <button type="button" className="botao_entrar" onClick={sair}>
          Sair
        </button>
      </div>
    ) : (
      <Link className="botao_entrar" to="/login" >
        Entrar
      </Link>
    )}
  </div>
</header>
);}

export default Header
