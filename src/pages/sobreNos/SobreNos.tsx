import "../institucional/Institucional.css";
import { Link } from "react-router-dom";
import { criarLinkWhatsapp } from "../../utils/contato";

const blocos = [
  {
    id: "quem-somos",
    titulo: "Quem somos",
    texto: [
      "A Estante Independente é uma livraria digital feita para quem escreve por conta própria e para quem gosta de descobrir histórias fora do circuito das grandes editoras.",
      "Reunimos e-books de autoras e autores independentes em um só lugar, com uma curadoria cuidadosa, para que cada obra encontre os leitores que ela merece.",
    ],
  },
  {
    id: "nossa-missao",
    titulo: "Nossa missão",
    texto: [
      "Dar visibilidade a vozes independentes e aproximar quem escreve de quem lê. Acreditamos que boas histórias não dependem do tamanho de uma editora, e sim de encontrar o leitor certo no momento certo.",
    ],
  },
];

const passos = [
  "Autores entram com a sua conta e publicam o livro pelo formulário: título, gênero, descrição, preço e capa. Depois de publicado, é possível editar ou excluir a obra quando quiserem.",
  "Leitores exploram o catálogo, buscam por título, autor ou gênero e filtram por categoria.",
  "Cada leitor pode favoritar os livros de que gostou. Eles ficam guardados na sua Biblioteca, para voltar a eles quando quiser.",
  "Para comprar, a página do livro leva a uma conversa com a nossa equipe pelo WhatsApp, que conclui a compra com você.",
];

const valores = [
  { titulo: "Valorizar quem escreve", texto: "Cada obra é apresentada com cuidado, com o nome de quem a criou em destaque." },
  { titulo: "Transparência", texto: "O preço, o gênero e a descrição de cada livro aparecem de forma clara antes da compra." },
  { titulo: "Descoberta", texto: "Mais do que vender livros, queremos ajudar você a encontrar a próxima leitura." },
  { titulo: "Comunidade", texto: "Leitores e autores fazem parte da mesma estante, e o contato direto é sempre bem-vindo." },
];

const indice = [
  { id: "quem-somos", titulo: "Quem somos" },
  { id: "nossa-missao", titulo: "Nossa missão" },
  { id: "como-funciona", titulo: "Como funciona" },
  { id: "nossos-valores", titulo: "Nossos valores" },
];

function SobreNos() {
  return (
    <main>
      <section className="cabecalho_institucional">
        <div className="container_ger">
          <span className="span_institucional">Sobre nós</span>
          <h1 className="titulo_institucional">Histórias independentes, lidas por todos.</h1>
          <p className="descricao_institucional">
            Conheça a Estante Independente: uma estante digital que une autores
            independentes e leitores curiosos.
          </p>
        </div>
      </section>

      <section className="conteudo_institucional">
        <div className="container_ger">
          <div className="grade_institucional">
            <nav className="indice_institucional" aria-label="Nesta página">
              <span className="titulo_indice">Nesta página</span>
              {indice.map((item) => (
                <a className="link_indice" href={`#${item.id}`} key={item.id}>
                  {item.titulo}
                </a>
              ))}
            </nav>

            <div className="lista_blocos">
              {blocos.map((bloco) => (
                <section className="bloco_institucional" id={bloco.id} key={bloco.id}>
                  <h2 className="titulo_bloco">{bloco.titulo}</h2>
                  {bloco.texto.map((paragrafo) => (
                    <p className="texto_bloco" key={paragrafo}>{paragrafo}</p>
                  ))}
                </section>
              ))}

              <section className="bloco_institucional" id="como-funciona">
                <h2 className="titulo_bloco">Como funciona</h2>
                <ul className="lista_bloco">
                  {passos.map((passo) => (
                    <li key={passo}>{passo}</li>
                  ))}
                </ul>
              </section>

              <section className="bloco_institucional" id="nossos-valores">
                <h2 className="titulo_bloco">Nossos valores</h2>
                <ul className="lista_bloco">
                  {valores.map((valor) => (
                    <li key={valor.titulo}>
                      <strong>{valor.titulo}.</strong> {valor.texto}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="card_contato">
                <div className="texto_contato">
                  <h2 className="titulo_contato">Quer publicar o seu livro?</h2>
                  <p className="descricao_contato">
                    Fale com a nossa equipe pelo WhatsApp ou explore o catálogo e
                    descubra quem já faz parte da estante.
                  </p>
                </div>
                <a
                  className="botao_contato"
                  href={criarLinkWhatsapp("Olá! Gostaria de saber mais sobre a Estante Independente.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Falar no WhatsApp
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
              <Link className="link_acervo" to="/Catalogo">
                Ver o catálogo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default SobreNos;
