import './Login.css';
import Livro from '../../assets/imgs/a-casa-das-mares.jpg';
import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { isAxiosError } from 'axios';
import authService from '../../services/authService';
import Modal from '../../components/modal/Modal';
import { mensagemPerfilErrado, perfilExigidoPara } from '../../utils/acesso';


export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [senhaVisivel, setSenhaVisivel] = useState(false)
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [avisoPerfil, setAvisoPerfil] = useState('')

  const navigate = useNavigate();
  const location = useLocation();
  // Página que o usuário queria abrir antes de ser mandado para o login (início, se entrou direto).
  const destino = (location.state as { from?: string } | null)?.from ?? '/';

  const logar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    setEnviando(true);
    setErro('');

    try {
      const usuario = await authService.logar(email, senha);
      // O perfil (autor ou leitor) vem da conta. Páginas restritas só abrem para o perfil certo.
      const exigido = perfilExigidoPara(destino);
      if (!exigido || usuario.perfil === exigido) {
        navigate(destino, { replace: true });
      } else {
        setSenha('');
        setAvisoPerfil(mensagemPerfilErrado(exigido));
      }
    } catch (error) {
      // A API responde 400 quando o e-mail não existe ou a senha não confere.
      if (isAxiosError(error) && error.response?.status === 400) {
        setErro('E-mail ou senha incorretos.');
      } else {
        setErro('Não foi possível conectar ao servidor. Tente novamente em instantes.');
      }
    } finally {
      setEnviando(false);
    }
  }
  return (
    <>
      <main className="container_ger container_main">
        <section className="box_form">
          <p className="sobretitulo">Seu lugar entre histórias</p>
          <h1>Que bom ter você aqui.</h1>
          <p className="texto_apoio">
            Entre na sua conta para continuar onde parou.
          </p>
          <form className="form_envio" action="#" method="post" onSubmit={logar}>
            {erro && (
              <p className="erro_login" role="alert">
                {erro}
              </p>
            )}
            <div className="campo_form">
              <label htmlFor="email">E-mail</label>
              <div className="box_email">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="seuemail@exemplo.com"
                  value={email}
                  required
                  autoComplete="email"
                  aria-invalid={Boolean(erro)}
                  onChange={e => { setEmail(e.target.value); setErro('') }}
                />
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width={20} height={16} x={2} y={4} rx={2} />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
            </div>
            <div className="campo_form">
              <label htmlFor="senha">Senha</label>
              <div className="box_senha">
                <input
                  type={senhaVisivel ? 'text' : 'password'}
                  id="senha"
                  name="senha"
                  placeholder="Senha"
                  value={senha}
                  required
                  autoComplete="current-password"
                  aria-invalid={Boolean(erro)}
                  onChange={e => { setSenha(e.target.value); setErro('') }}
                />
                <button
                  type="button"
                  className="botao_olho"
                  aria-label={senhaVisivel ? 'Ocultar senha' : 'Mostrar senha'}
                  aria-pressed={senhaVisivel}
                  onClick={() => setSenhaVisivel(visivel => !visivel)}
                >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 504 540" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M82.2 165.4c41-47.9 100.9-75.4 164-75.4l11.5 0c63.1 0 123 27.6 164 75.4l64.9 75.7c23.1 27 23.1 66.8 0 93.7l-64.9 75.7c-41 47.9-100.9 75.4-164 75.4l-11.5 0c-63.1 0-123-27.6-164-75.4L17.3 334.9c-23.1-27-23.1-66.8 0-93.7l64.9-75.7zm164-39.4c-52.5 0-102.5 23-136.7 62.9L44.7 264.6c-11.6 13.5-11.6 33.4 0 46.9l64.9 75.7C143.8 427 193.7 450 246.2 450l11.5 0c52.5 0 102.5-23 136.7-62.9l64.9-75.7c11.6-13.5 11.6-33.4 0-46.9l-64.9-75.7C360.2 149 310.3 126 257.8 126l-11.5 0zM252 234a54 54 0 1 0 0 108 54 54 0 1 0 0-108zm90 54a90 90 0 1 1 -180 0 90 90 0 1 1 180 0z"
                  />
                  {senhaVisivel && (
                    <path stroke="currentColor" strokeWidth="36" strokeLinecap="round" d="M70 470L440 70" />
                  )}
                </svg>
                </button>
              </div>
            </div>
            <div className="acoes">
              <div className="esqueci_senha">
                <a href="#">Esqueci minha senha</a>
              </div>
            </div>
            <button className="botao_enviar" type="submit" disabled={enviando}>
              {enviando ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        </section>
        <aside className="box_painel">
          <p className="sobretitulo">Um bom livro é só o começo</p>
          <h2>
            Entre. Sua próxima
            <br />
            história espera por você.
          </h2>
          <p className="texto_apoio">
            Reencontre sua biblioteca, descubra novas vozes e siga perto de quem
            escreve.
          </p>
          <div className="box_circulo">
            <img
              src={Livro}
              alt="Capa do livro A casa das marés, de Helena Duarte"
            />
          </div>
          <div className="painel_rodape">
            <div>
              <p className="painel_frase">Histórias que ficam com a gente.</p>
              <p className="painel_detalhe">Da nossa mesa de leitura para a sua.</p>
            </div>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>
        </aside>
      </main>

      <Modal
        aberto={avisoPerfil !== ''}
        mensagem={avisoPerfil}
        duracao={2500}
        onFechar={() => {
          setAvisoPerfil('')
          // A conta já está logada (leitor ou autor): segue para o início.
          navigate('/', { replace: true })
        }}
      />
    </>

  );
}
