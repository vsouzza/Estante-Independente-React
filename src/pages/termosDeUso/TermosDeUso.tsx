import "../institucional/Institucional.css";

type Secao = {
  id: string;
  titulo: string;
  paragrafos: string[];
  itens?: string[];
};

const secoes: Secao[] = [
  {
    id: "aceitacao",
    titulo: "1. Aceitação dos termos",
    paragrafos: [
      "Ao acessar ou usar a Estante Independente, você concorda com estes Termos de uso. Se não concordar com alguma parte, recomendamos que não utilize a plataforma.",
      "Podemos atualizar estes termos de tempos em tempos. A data da última atualização aparece no topo desta página.",
    ],
  },
  {
    id: "servico",
    titulo: "2. O que oferecemos",
    paragrafos: [
      "A Estante Independente é uma plataforma de e-books com curadoria, voltada a autores e autoras independentes. Os livros podem estar disponíveis de duas formas:",
    ],
    itens: [
      "Incluídos na assinatura: podem ser lidos enquanto você tiver uma assinatura mensal ativa.",
      "Compra avulsa: comprados individualmente, sem relação com a assinatura.",
    ],
  },
  {
    id: "conta",
    titulo: "3. Conta e acesso",
    paragrafos: [
      "Para acessar as áreas restritas, você precisa de uma conta com e-mail e senha. Você é responsável por manter seus dados de acesso em sigilo e por toda atividade realizada na sua conta.",
      "Informe dados verdadeiros e mantenha-os atualizados.",
    ],
  },
  {
    id: "compras",
    titulo: "4. Compras e assinatura",
    paragrafos: [
      "Os valores são exibidos em reais (R$) na página de cada livro. As compras avulsas são concluídas com o nosso atendimento, pelo WhatsApp, e a assinatura segue as condições informadas no momento da contratação.",
      "Por se tratarem de produtos digitais, as regras de cancelamento e reembolso observam o Código de Defesa do Consumidor.",
    ],
  },
  {
    id: "direitos-autorais",
    titulo: "5. Direitos autorais e uso do conteúdo",
    paragrafos: [
      "Os livros pertencem aos seus autores e autoras. Ao adquirir um e-book, você recebe uma licença pessoal, intransferível e não exclusiva de leitura. Não é permitido:",
    ],
    itens: [
      "Compartilhar, vender ou publicar o arquivo digital;",
      "Reproduzir o conteúdo, total ou parcialmente, sem autorização;",
      "Remover identificações de autoria ou proteções do arquivo.",
    ],
  },
  {
    id: "uso-adequado",
    titulo: "6. Uso adequado da plataforma",
    paragrafos: [
      "Ao avaliar livros ou interagir na plataforma, respeite as outras pessoas. Não é permitido publicar conteúdo ofensivo, discriminatório, ilegal ou que viole direitos de terceiros, nem tentar acessar áreas ou dados sem autorização.",
    ],
  },
  {
    id: "responsabilidade",
    titulo: "7. Limitação de responsabilidade",
    paragrafos: [
      "Trabalhamos para manter a plataforma disponível e segura, mas não garantimos funcionamento ininterrupto. Podem ocorrer instabilidades, manutenções ou falhas fora do nosso controle.",
      "Os textos e as opiniões presentes nos livros são de responsabilidade de seus autores e autoras.",
    ],
  },
  {
    id: "dados-pessoais",
    titulo: "8. Dados pessoais",
    paragrafos: [
      "O tratamento dos seus dados pessoais está descrito na página de Privacidade, disponível no rodapé do site.",
    ],
  },
  {
    id: "contato",
    titulo: "9. Contato",
    paragrafos: [
      "Ficou com alguma dúvida sobre estes termos? Fale com a gente pela página de Ajuda.",
    ],
  },
];

function TermosDeUso() {
  return (
    <main>
      <section className="cabecalho_institucional">
        <div className="container_ger">
          <span className="span_institucional">Termos de uso</span>
          <h1 className="titulo_institucional">
            Regras claras para uma boa leitura
          </h1>
          <p className="descricao_institucional">
            Estes termos explicam como a Estante Independente funciona e o que
            esperamos de quem usa a plataforma. Leia com calma: eles valem para
            todas as pessoas que acessam o site.
          </p>
          <span className="span_atualizacao">
            Última atualização: 13 de dezembro de 2026
          </span>
        </div>
      </section>

      <section className="conteudo_institucional">
        <div className="container_ger">
          <div className="grade_institucional">
            <nav className="indice_institucional" aria-label="Nesta página">
              <span className="titulo_indice">Nesta página</span>
              {secoes.map((secao) => (
                <a className="link_indice" href={`#${secao.id}`} key={secao.id}>
                  {secao.titulo}
                </a>
              ))}
            </nav>

            <div className="lista_blocos">
              {secoes.map((secao) => (
                <section
                  className="bloco_institucional"
                  id={secao.id}
                  key={secao.id}
                >
                  <h2 className="titulo_bloco">{secao.titulo}</h2>
                  {secao.paragrafos.map((paragrafo) => (
                    <p className="texto_bloco" key={paragrafo}>
                      {paragrafo}
                    </p>
                  ))}
                  {secao.itens && (
                    <ul className="lista_bloco">
                      {secao.itens.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default TermosDeUso;
