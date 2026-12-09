import './Catalogo.css'
import oqueFicaDepoisDaChuva from '../../assets/imgs/oque-fica-depois-da-chuva.jpg'
import pequenoAtlasDoSilencio from '../../assets/imgs/o-pequeno-atlas-do-silencio.jpg'
import aCasaDasMares from '../../assets/./imgs/a-casa-das-mares.jpg'
import aCidadeQueDormeEmMim from '../../assets/imgs/a-cidade-que-dorme-em-mim.jpg'
import ondeOTempoCriaRaizes from '../../assets/imgs/onde-o-tempo-cria-raizes.jpg'
import { Link } from 'react-router-dom'


function Catalogo(){
    return(
        <main>
  <section className="generos_catalogo">
    <div className="container_ger">
      <div className="topo_generos">
        <h1 className="titulo_generos">
          Qual história combina com o seu momento?
        </h1>
      </div>
      <div className="lista_generos">
        <Link className="botao_genero botao_genero_ativo" to="">
          Todos
        </Link>
        <Link className="botao_genero" to="">
          Romance
        </Link>
        <Link className="botao_genero" to="">
          Ficção contemporânea
        </Link>
        <Link className="botao_genero" to="">
          Fantasia
        </Link>
        <Link className="botao_genero" to="">
          Mistério
        </Link>
        <Link className="botao_genero" to="">
          Poesia
        </Link>
        <Link className="botao_genero" to="">
          Suspense
        </Link>
        <Link className="botao_genero" to="">
          Não ficção
        </Link>
      </div>
    </div>
  </section>
  <section className="acervo_catalogo">
    <div className="container_ger">
      <div className="topo_acervo">
        <div> 
          <h2 className="titulo_acervo">Sua próxima leitura <span className='comeca_aqui'>começa aqui.</span></h2>
        </div>
      </div>
      <div className="barra_abas">
        <div className="lista_abas">
          <Link className="botao_aba botao_aba_ativo" to="">
            Todos os livros
          </Link>
          <Link className="botao_aba" to="">
            Incluídos na assinatura
          </Link>
          <Link className="botao_aba" to="">
            Compra avulsa
          </Link>
        </div>
        <span className="span_acervo2">E-books · Curadoria Estante Independente</span>
      </div>
      <div className="grade_livros">
        <article className="card_livro">
          <Link className="capa_livro" to="/detProdutos">
            <img
              src={oqueFicaDepoisDaChuva}
              alt="Capa do livro O que fica depois da chuva"
              loading="lazy"
            />
          </Link>
          <div className="linha_livro">
            <span className="span_livro_genero">Romance</span>
            <span className="span_livro_nota">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
              4,9
            </span>
          </div>
          <h3 className="titulo_livro">O que fica depois da chuva</h3>
          <p className="autor_livro">Clara Azevedo</p>
          <span className="selo_livro">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" />
            </svg>
            Incluído na assinatura
          </span>
          <div className="preco_livro">
            <span className="span_livro_preco1">Ler com assinatura</span>
            <span className="span_livro_preco2">Ou compre por R$ 24,90</span>
          </div>
        </article>
        <article className="card_livro">
          <Link className="capa_livro" to="/detProdutos">
            <img
              src={aCasaDasMares}
              alt="Capa do livro A casa das marés"
              loading="lazy"
            />
          </Link>
          <div className="linha_livro">
            <span className="span_livro_genero">Ficção contemporânea</span>
            <span className="span_livro_nota">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
              4,9
            </span>
          </div>
          <h3 className="titulo_livro">A casa das marés</h3>
          <p className="autor_livro">Helena Duarte</p>
          <span className="selo_livro">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />
            </svg>
            Compra avulsa
          </span>
          <div className="preco_livro">
            <span className="span_livro_preco1">Comprar por R$ 32,90</span>
            <span className="span_livro_preco2">
              Sem assinatura · Não incluído no plano
            </span>
          </div>
        </article>
        <article className="card_livro">
          <Link className="capa_livro" to="/detProdutos">
            <img
              src={pequenoAtlasDoSilencio}
              alt="Capa do livro Pequeno atlas do silêncio"
              loading="lazy"
            />
          </Link>
          <div className="linha_livro">
            <span className="span_livro_genero">Poesia</span>
            <span className="span_livro_nota">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
              4,9
            </span>
          </div>
          <h3 className="titulo_livro">Pequeno atlas do silêncio</h3>
          <p className="autor_livro">Rafael Nascimento</p>
          <span className="selo_livro">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" />
            </svg>
            Incluído na assinatura
          </span>
          <div className="preco_livro">
            <span className="span_livro_preco1">Ler com assinatura</span>
            <span className="span_livro_preco2">Ou compre por R$ 19,90</span>
          </div>
        </article>
        <article className="card_livro">
          <Link className="capa_livro" to="/detProdutos">
            <img
              src={aCidadeQueDormeEmMim}
              alt="Capa do livro A cidade que dorme em mim"
              loading="lazy"
            />
          </Link>
          <div className="linha_livro">
            <span className="span_livro_genero">Contos</span>
            <span className="span_livro_nota">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
              4,7
            </span>
          </div>
          <h3 className="titulo_livro">A cidade que dorme em mim</h3>
          <p className="autor_livro">Beatriz Monteiro</p>
          <span className="selo_livro">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" />
            </svg>
            Incluído na assinatura
          </span>
          <div className="preco_livro">
            <span className="span_livro_preco1">Ler com assinatura</span>
            <span className="span_livro_preco2">Ou compre por R$ 22,90</span>
          </div>
        </article>
        <article className="card_livro">
          <Link className="capa_livro" to="/detProdutos">
            <img
              src={ondeOTempoCriaRaizes}
              alt="Capa do livro Onde o tempo cria raízes"
              loading="lazy"
            />
          </Link>
          <div className="linha_livro">
            <span className="span_livro_genero">Fantasia</span>
            <span className="span_livro_nota">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
              4,8
            </span>
          </div>
          <h3 className="titulo_livro">Onde o tempo cria raízes</h3>
          <p className="autor_livro">Lucas Moreira</p>
          <span className="selo_livro">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />
            </svg>
            Compra avulsa
          </span>
          <div className="preco_livro">
            <span className="span_livro_preco1">Comprar por R$ 29,90</span>
            <span className="span_livro_preco2">
              Sem assinatura · Não incluído no plano
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</main>

    )
}

export default Catalogo