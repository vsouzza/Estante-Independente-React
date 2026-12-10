import './Login.css';
import Livro from '../../assets/imgs/a-casa-das-mares.jpg';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';


export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  const navigate = useNavigate();

  const logar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    setEnviando(true);
    setErro('');

    try {
      await authService.logar(email, senha);
      navigate('/formulario')
    } catch {
      setErro('Não foi possível entrar. Email ou senha incorretos!!!');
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
            <div className="campo_form">
              <label htmlFor="email">E-mail</label>
              <div className="box_email">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="seuemail@exemplo.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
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
              <label htmlFor="telefone">Senha</label>
              <div className="box_senha">
                <input
                  type="password"
                  id="senha"
                  name="senha"
                  placeholder="Senha"
                  value={senha}
                  onChange={e => setSenha(e.target.value)}
                />
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 504 540">
                  <path
                    fill="currentColor"
                    d="M82.2 165.4c41-47.9 100.9-75.4 164-75.4l11.5 0c63.1 0 123 27.6 164 75.4l64.9 75.7c23.1 27 23.1 66.8 0 93.7l-64.9 75.7c-41 47.9-100.9 75.4-164 75.4l-11.5 0c-63.1 0-123-27.6-164-75.4L17.3 334.9c-23.1-27-23.1-66.8 0-93.7l64.9-75.7zm164-39.4c-52.5 0-102.5 23-136.7 62.9L44.7 264.6c-11.6 13.5-11.6 33.4 0 46.9l64.9 75.7C143.8 427 193.7 450 246.2 450l11.5 0c52.5 0 102.5-23 136.7-62.9l64.9-75.7c11.6-13.5 11.6-33.4 0-46.9l-64.9-75.7C360.2 149 310.3 126 257.8 126l-11.5 0zM252 234a54 54 0 1 0 0 108 54 54 0 1 0 0-108zm90 54a90 90 0 1 1 -180 0 90 90 0 1 1 180 0z"
                  />
                </svg>
              </div>
            </div>
            <div className="acoes">
              <div className="botao_conectado">
                <input type="checkbox" />
                <p>Manter conectado</p>
              </div>
              <div className="esqueci_senha">
                <a href="#">Esqueci minha senha</a>
              </div>
            </div>
            <button className="botao_enviar" type="submit">
              Entrar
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


    </>

  );
}