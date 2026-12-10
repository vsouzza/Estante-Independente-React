import './Catalogo.css'
import oqueFicaDepoisDaChuva from '../../assets/imgs/oque-fica-depois-da-chuva.jpg'
import pequenoAtlasDoSilencio from '../../assets/imgs/o-pequeno-atlas-do-silencio.jpg'
import aCasaDasMares from '../../assets/./imgs/a-casa-das-mares.jpg'
import aCidadeQueDormeEmMim from '../../assets/imgs/a-cidade-que-dorme-em-mim.jpg'
import ondeOTempoCriaRaizes from '../../assets/imgs/onde-o-tempo-cria-raizes.jpg'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { Produto } from '../../types/Produto'
import produtoService from '../../services/ProdutoService'


function Catalogo() {

  const [produtos, setProdutos] = useState<Produto[]>([]);

  function listarProdutos() {
    try {
   produtoService.listar() .then(lista => {setProdutos(lista), console.log(lista)})
    } catch (error) {

    }
  }
  useEffect(() => {
    listarProdutos()
  },[])
  return (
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
            {produtos.map( livro => (
            <article className="card_livro">
              <Link className="capa_livro" to="/detProdutos">
                <img
                  src={`http://localhost:3000${livro.imagem}`}
                  alt="Capa do livro O que fica depois da chuva"
                  loading="lazy"
                />
              </Link>
              <div className="linha_livro">
                <span className="span_livro_genero">{livro.generoId}</span>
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
              <h3 className="titulo_livro">{livro.titulo}</h3>
              <p className="autor_livro">{livro.autor}</p>
              <span className="selo_livro">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" />
                </svg>
                {livro.incluidoNaAssinatura}
              </span>
              <div className="preco_livro">
                <span className="span_livro_preco1">Ler com assinatura</span>
                <span className="span_livro_preco2">Ou compre por R$ 24,90</span>
              </div>
            </article>

            ))}
          </div>
        </div>
      </section>
    </main>

  )
}

export default Catalogo