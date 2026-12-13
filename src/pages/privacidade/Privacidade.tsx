import "../institucional/Institucional.css";

type Secao = {
  id: string;
  titulo: string;
  paragrafos: string[];
  itens?: string[];
  paragrafosFinais?: string[];
};

const secoes: Secao[] = [
  {
    id: "compromisso",
    titulo: "1. Nosso compromisso",
    paragrafos: [
      "A Estante Independente respeita a sua privacidade. Esta política explica quais dados coletamos, por que os usamos e quais são os seus direitos, em conformidade com a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).",
    ],
  },
  {
    id: "dados-coletados",
    titulo: "2. Quais dados coletamos",
    paragrafos: ["Coletamos apenas o necessário para o funcionamento do site:"],
    itens: [
      "Dados de cadastro: nome, e-mail e senha;",
      "Dados de uso: livros consultados e avaliações que você publica;",
      "Dados de atendimento: informações que você nos envia pelo WhatsApp ao comprar ou pedir ajuda;",
      "Dados técnicos: informações básicas do navegador e do dispositivo, necessárias para o site funcionar corretamente.",
    ],
  },
  {
    id: "uso-dos-dados",
    titulo: "3. Como usamos seus dados",
    paragrafos: ["Utilizamos suas informações para:"],
    itens: [
      "Criar e manter a sua conta;",
      "Processar compras e assinaturas;",
      "Oferecer atendimento e responder às suas dúvidas;",
      "Melhorar o catálogo e a experiência de navegação;",
      "Cumprir obrigações legais.",
    ],
  },
  {
    id: "compartilhamento",
    titulo: "4. Compartilhamento",
    paragrafos: [
      "Não vendemos os seus dados pessoais. Podemos compartilhá-los apenas quando necessário para:",
    ],
    itens: [
      "Concluir compras e atendimentos, como o contato por WhatsApp, que segue os termos do próprio serviço;",
      "Contar com prestadores de hospedagem e infraestrutura, sob dever de confidencialidade;",
      "Cumprir obrigações legais ou ordens de autoridades.",
    ],
  },
  {
    id: "seguranca",
    titulo: "5. Segurança e armazenamento",
    paragrafos: [
      "Suas senhas são armazenadas de forma criptografada e nunca em texto aberto. O site também guarda, de forma temporária no seu navegador, um código de acesso que mantém você conectado enquanto navega.",
      "Adotamos medidas técnicas para proteger as suas informações, mas nenhum sistema é totalmente livre de riscos.",
    ],
  },
  {
    id: "retencao",
    titulo: "6. Por quanto tempo guardamos",
    paragrafos: [
      "Mantemos os dados pelo tempo necessário para cumprir as finalidades descritas aqui ou exigências legais. Depois disso, eles são excluídos ou anonimizados.",
    ],
  },
  {
    id: "direitos",
    titulo: "7. Seus direitos",
    paragrafos: ["A LGPD garante a você, entre outros, o direito de:"],
    itens: [
      "Confirmar se tratamos seus dados e acessá-los;",
      "Corrigir dados incompletos, inexatos ou desatualizados;",
      "Pedir a anonimização, o bloqueio ou a eliminação de dados desnecessários;",
      "Solicitar a portabilidade dos seus dados;",
      "Saber com quem os dados foram compartilhados;",
      "Revogar o consentimento a qualquer momento.",
    ],
    paragrafosFinais: [
      "Para exercer qualquer um desses direitos, fale com a gente pela página de Ajuda.",
    ],
  },
  {
    id: "alteracoes",
    titulo: "8. Alterações nesta política",
    paragrafos: [
      "Podemos atualizar esta política. Quando houver mudanças relevantes, avisaremos no site. A data da última atualização aparece no topo desta página.",
    ],
  },
];

function Privacidade() {
  return (
    <main>
      <section className="cabecalho_institucional">
        <div className="container_ger">
          <span className="span_institucional">Privacidade</span>
          <h1 className="titulo_institucional">
            Seus dados, tratados com cuidado
          </h1>
          <p className="descricao_institucional">
            Explicamos de forma simples quais informações coletamos, como
            usamos e o que você pode fazer para ter controle sobre elas.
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
                  {secao.paragrafosFinais?.map((paragrafo) => (
                    <p className="texto_bloco" key={paragrafo}>
                      {paragrafo}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Privacidade;
