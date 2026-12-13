import "../institucional/Institucional.css";
import { criarLinkWhatsapp } from "../../utils/contato";

type Pergunta = {
  pergunta: string;
  resposta: string;
};

type Grupo = {
  id: string;
  titulo: string;
  perguntas: Pergunta[];
};

const grupos: Grupo[] = [
  {
    id: "compras-e-assinatura",
    titulo: "Compras e assinatura",
    perguntas: [
      {
        pergunta: "Qual a diferença entre assinatura e compra avulsa?",
        resposta:
          "Os livros marcados como “Incluído na assinatura” podem ser lidos com a assinatura mensal. Os livros de compra avulsa não fazem parte do plano: são comprados individualmente e ficam com você.",
      },
      {
        pergunta: "Como compro um livro?",
        resposta:
          "Abra a página do livro e clique no botão de compra. Você será levado ao WhatsApp, com uma mensagem pronta citando o título escolhido, para conversar com a nossa equipe e concluir a compra.",
      },
      {
        pergunta: "Posso comprar um livro que já está na assinatura?",
        resposta:
          "Pode. Nos livros incluídos na assinatura, o valor para compra avulsa aparece logo abaixo do botão de leitura, para quem prefere ter o título como seu.",
      },
    ],
  },
  {
    id: "sua-conta",
    titulo: "Sua conta",
    perguntas: [
      {
        pergunta: "Como entro na minha conta?",
        resposta:
          "Clique em “Entrar”, no topo do site, e informe o e-mail e a senha que você cadastrou.",
      },
      {
        pergunta: "Esqueci minha senha. E agora?",
        resposta:
          "Fale com o nosso atendimento pelo botão no fim desta página. Vamos ajudar você a recuperar o acesso.",
      },
    ],
  },
  {
    id: "leitura",
    titulo: "Leitura e catálogo",
    perguntas: [
      {
        pergunta: "Onde ficam os e-books que eu adquiri?",
        resposta:
          "Os e-books ficam disponíveis como arquivo digital na sua biblioteca, prontos para ler quando você quiser.",
      },
      {
        pergunta: "Como funcionam as notas e avaliações?",
        resposta:
          "Cada livro mostra a nota média e o número de avaliações deixadas por quem já leu, para ajudar você a escolher a próxima história.",
      },
    ],
  },
];

function Ajuda() {
  return (
    <main>
      <section className="cabecalho_institucional">
        <div className="container_ger">
          <span className="span_institucional">Central de ajuda</span>
          <h1 className="titulo_institucional">Como podemos ajudar?</h1>
          <p className="descricao_institucional">
            Reunimos aqui as respostas para as dúvidas mais comuns sobre
            compras, assinatura, conta e leitura. Se não encontrar o que
            procura, é só chamar a gente.
          </p>
        </div>
      </section>

      <section className="conteudo_institucional">
        <div className="container_ger">
          <div className="grade_institucional">
            <nav className="indice_institucional" aria-label="Nesta página">
              <span className="titulo_indice">Nesta página</span>
              {grupos.map((grupo) => (
                <a className="link_indice" href={`#${grupo.id}`} key={grupo.id}>
                  {grupo.titulo}
                </a>
              ))}
            </nav>

            <div className="lista_blocos">
              {grupos.map((grupo) => (
                <section
                  className="bloco_institucional"
                  id={grupo.id}
                  key={grupo.id}
                >
                  <h2 className="titulo_bloco">{grupo.titulo}</h2>
                  <div className="lista_faq">
                    {grupo.perguntas.map((item) => (
                      <details className="item_faq" key={item.pergunta}>
                        <summary className="pergunta_faq">
                          {item.pergunta}
                        </summary>
                        <p className="resposta_faq">{item.resposta}</p>
                      </details>
                    ))}
                  </div>
                </section>
              ))}

              <div className="card_contato">
                <div className="texto_contato">
                  <h2 className="titulo_contato">Ainda precisa de ajuda?</h2>
                  <p className="descricao_contato">
                    Nossa equipe responde pelo WhatsApp e terá prazer em ajudar
                    você.
                  </p>
                </div>
                <a
                  className="botao_contato"
                  href={criarLinkWhatsapp(
                    "Olá! Preciso de ajuda na Estante Independente.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Falar no WhatsApp
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Ajuda;
