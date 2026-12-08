import './DetProdutos.css'
import aCasaDasMares from '../../assets/imgs/a-casa-das-mares.jpg'

function DetProdutos(){
    return(
        <main className="container-main">
  <div className="link_pg_inicial">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path d="M566.6 342.6C579.1 330.1 579.1 309.8 566.6 297.3L406.6 137.3C394.1 124.8 373.8 124.8 361.3 137.3C348.8 149.8 348.8 170.1 361.3 182.6L466.7 288L96 288C78.3 288 64 302.3 64 320C64 337.7 78.3 352 96 352L466.7 352L361.3 457.4C348.8 469.9 348.8 490.2 361.3 502.7C373.8 515.2 394.1 515.2 406.6 502.7L566.6 342.7z" />
    </svg>
    <a href="">Voltar ao catálogo</a>
  </div>
  <div className="spans_main">
    <span>
      E-book - compra avulsa <br />
      <br />
      <br />
      <br />
      Não incluído na assinatura mensal
    </span>
  </div>
  <div className='img_livro'> 
  <img src={aCasaDasMares} alt="Livro" />
  </div>
  <button className="button_main">
    <a href="">Compra avulsa</a>
  </button>
  <div className="texts_main">
    <h1>A casa das marés</h1>
    <span>
      Uma história sobre pertencimento, memória e o silêncio que resta entre as
      paredes. Helena Duarte constrói
      <br />
      um romance contemporâneo que acompanha a busca por um lugar próprio e a
      forma como o passado <br /> continua presente nas pequenas rotinas do
      cotidiano.
    </span>
    <br />
    <br />
    <div className="generos_etc">
      <span>AUTORA</span>
      <span>GÊNERO</span>
      <span>FORMATO</span>
      <br />
    </div>
    <div className="nome_etc">
      <br />
      <span className="span_1">Helena Duarte</span>{" "}
      <span className="span_2">Ficção contemporânea</span>{" "}
      <span className="span_3">E-book</span>
    </div>
  </div>
  <div className="avaliacoes">
    <svg
      className="avaliacoes_svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 640"
    >
      <path d="M320.1 32C329.1 32 337.4 37.1 341.5 45.1L415 189.3L574.9 214.7C583.8 216.1 591.2 222.4 594 231C596.8 239.6 594.5 249 588.2 255.4L473.7 369.9L499 529.8C500.4 538.7 496.7 547.7 489.4 553C482.1 558.3 472.4 559.1 464.4 555L320.1 481.6L175.8 555C167.8 559.1 158.1 558.3 150.8 553C143.5 547.7 139.8 538.8 141.2 529.8L166.4 369.9L52 255.4C45.6 249 43.4 239.6 46.2 231C49 222.4 56.3 216.1 65.3 214.7L225.2 189.3L298.8 45.1C302.9 37.1 311.2 32 320.2 32zM320.1 108.8L262.3 222C258.8 228.8 252.3 233.6 244.7 234.8L119.2 254.8L209 344.7C214.4 350.1 216.9 357.8 215.7 365.4L195.9 490.9L309.2 433.3C316 429.8 324.1 429.8 331 433.3L444.3 490.9L424.5 365.4C423.3 357.8 425.8 350.1 431.2 344.7L521 254.8L395.5 234.8C387.9 233.6 381.4 228.8 377.9 222L320.1 108.8z" />
    </svg>
    <span className="numero_av">4,8</span>
    <span>- 124 avaliações</span>
  </div>
  <div className="container_botao">
    <a href="">comprar por R$32,90</a>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path d="M566.6 342.6C579.1 330.1 579.1 309.8 566.6 297.3L406.6 137.3C394.1 124.8 373.8 124.8 361.3 137.3C348.8 149.8 348.8 170.1 361.3 182.6L466.7 288L96 288C78.3 288 64 302.3 64 320C64 337.7 78.3 352 96 352L466.7 352L361.3 457.4C348.8 469.9 348.8 490.2 361.3 502.7C373.8 515.2 394.1 515.2 406.6 502.7L566.6 342.7z" />
    </svg>
  </div>
  <div className="container_botao2">
    <a href="">adicionar a biblioteca</a>
  </div>
  <div className="textos_spans">
    <div className="conteudo-livro">
      <section className="textos_spans">
        <h2>O que você vai encontrar</h2>
        <p>
          A casa das marés é uma narrativa que acompanha a busca por um lugar
          próprio, a reconstrução de memórias e a forma como o silêncio pode se
          tornar um personagem central da história. O livro explora a relação
          entre o mar, a cidade e a intimidade, criando um clima contemporâneo e
          reflexivo.
        </p>
        <p>
          Ao comprar este e-book, você acessa o arquivo digital na sua
          biblioteca e apoia diretamente a autora. O livro não está incluído na
          assinatura mensal, então é uma compra individual para quem quer ter o
          título como seu.
        </p>
      </section>
      <section className="Informacoes_livro">
        <h2>Informações do livro</h2>
        <div className="info-grid">
          <div className="info-card">
            <h6>AUTORA</h6>
            <span>Helena Duarte</span>
          </div>
          <div className="info-card">
            <h6>GÊNERO</h6>
            <span>Ficção contemporânea</span>
          </div>
          <div className="info-card">
            <h6>FORMATO</h6>
            <span>E-book</span>
          </div>
          <div className="info-card">
            <h6>AVALIAÇÃO</h6>
            <span>4,8</span>
          </div>
          <div className="info-card info-card--full">
            <h6>ACOMPANHA</h6>
            <span>Arquivo digital na sua biblioteca</span>
          </div>
        </div>
      </section>
    </div>
    <main className="container_ger container_avaliacoes">
      <section className="box_avaliacoes">
        <div className="topo_avaliacoes">
          <div>
            <h2>Avaliações dos leitores</h2>
            <p className="texto_apoio">
              Veja como os leitores estão recebendo o livro e deixe sua própria
              nota.
            </p>
          </div>
          <div className="box_resumo">
            <p className="sobretitulo">Resumo das notas</p>
            <p className="resumo_nota">4,8</p>
            <p className="resumo_total">124 avaliações</p>
          </div>
        </div>
        <div className="colunas_avaliacoes">
          <div className="box_comentarios">
            <h3>Comentários dos leitores</h3>
            <article className="card_comentario">
              <div className="topo_comentario">
                <div className="box_leitor">
                  <div className="avatar_leitor">LM</div>
                  <div>
                    <p className="nome_leitor">Luana Martins</p>
                    <p className="perfil_leitor">Leitora assinante</p>
                  </div>
                </div>
                <div className="box_nota_leitor">
                  <p className="sobretitulo">Nota</p>
                  <p className="nota_leitor">5,0</p>
                </div>
              </div>
              <p className="texto_comentario">
                A narrativa é envolvente desde o início. A forma como Helena
                Duarte mistura memória, silêncio e paisagem me fez querer ler em
                uma única sessão.
              </p>
            </article>
            <article className="card_comentario">
              <div className="topo_comentario">
                <div className="box_leitor">
                  <div className="avatar_leitor">GP</div>
                  <div>
                    <p className="nome_leitor">Gabriel Pereira</p>
                    <p className="perfil_leitor">
                      Leitor de ficção contemporânea
                    </p>
                  </div>
                </div>
                <div className="box_nota_leitor">
                  <p className="sobretitulo">Nota</p>
                  <p className="nota_leitor">4,5</p>
                </div>
              </div>
              <p className="texto_comentario">
                O ritmo é reflexivo, mas nunca lento. A autora constrói um clima
                que faz sentido com a história e deixa o leitor pensando no
                final.
              </p>
            </article>
            <article className="card_comentario">
              <div className="topo_comentario">
                <div className="box_leitor">
                  <div className="avatar_leitor">MC</div>
                  <div>
                    <p className="nome_leitor">Marina Costa</p>
                    <p className="perfil_leitor">Leitora de clube de leitura</p>
                  </div>
                </div>
                <div className="box_nota_leitor">
                  <p className="sobretitulo">Nota</p>
                  <p className="nota_leitor">4,8</p>
                </div>
              </div>
              <p className="texto_comentario">
                A casa das marés é um daqueles livros que ficam guardados na
                biblioteca para serem relidos. A escrita é sensível e a trama é
                muito bem costurada.
              </p>
            </article>
          </div>
          <form className="box_avaliar" action="#" method="post">
            <h3>Avaliar o livro</h3>
            <div className="card_formulario">
              <p className="sobretitulo">Nota do usuário</p>
              <div
                className="box_estrelas"
                role="radiogroup"
                aria-label="Nota do usuário"
              >
                <input
                  type="radio"
                  name="nota"
                  id="estrela5"
                  defaultValue={5}
                />
                <label htmlFor="estrela5" title="5 estrelas">
                  <svg
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </label>
                <input
                  type="radio"
                  name="nota"
                  id="estrela4"
                  defaultValue={4}
                />
                <label htmlFor="estrela4" title="4 estrelas">
                  <svg
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </label>
                <input
                  type="radio"
                  name="nota"
                  id="estrela3"
                  defaultValue={3}
                />
                <label htmlFor="estrela3" title="3 estrelas">
                  <svg
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </label>
                <input
                  type="radio"
                  name="nota"
                  id="estrela2"
                  defaultValue={2}
                />
                <label htmlFor="estrela2" title="2 estrelas">
                  <svg
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </label>
                <input
                  type="radio"
                  name="nota"
                  id="estrela1"
                  defaultValue={1}
                />
                <label htmlFor="estrela1" title="1 estrela">
                  <svg
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </label>
              </div>
              <p className="texto_pequeno">
                Selecione as estrelas para registrar sua nota.
              </p>
            </div>
            <div className="card_formulario card_comentario_usuario">
              <label className="sobretitulo" htmlFor="comentario">
                Seu comentário
              </label>
              <textarea
                id="comentario"
                name="comentario"
                placeholder="Conte o que mais gostou do livro e por que você o recomendaria para outros leitores."
                defaultValue={""}
              />
            </div>
            <button className="botao_avaliar" type="submit">
              Enviar avaliação
            </button>
            <p className="texto_pequeno">
              Sua avaliação será revisada antes de ser publicada na página do
              livro.
            </p>
          </form>
        </div>
      </section>
    </main>
  </div>
 </main>

    )

}

export default DetProdutos