import './Home.css'
import circulo from '../../assets/imgs/circulo EI.png'
import aCidadeQueDormeEmMim from '../../assets/imgs/a-cidade-que-dorme-em-mim.jpg'
import aCasaDasMares from '../../assets/imgs/a-casa-das-mares.jpg'
import { Link } from 'react-router-dom'

function Home() {
    return(
        <main>
  <section className="banner_home">
    <div className="container_ger ">
      <div className="box_texto_banner">
        <span className='box_texto_span'>
          Grandes Histórias. <br />
          Novas Vozes.
        </span>
        <p>
          Descubra livros <span className='fora_do_obvio'>fora do óbvio.</span> Leia no seu ritmo e apoie autores
          independentes, uma página de cada vez.
        </p>
        <div className="botoes_banner">
          <Link className="botao_banner1" to="/catalogo" viewTransition>
            Explorar o catálogo
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
              <path
                fill="currentColor"
                d="M512 88c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 336c0 13.3 10.7 24 24 24s24-10.7 24-24l0-336zM377 273c9.4-9.4 9.4-24.6 0-33.9L241 103c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l95 95-278.1 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l278.1 0-95 95c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0L377 273z"
              />
            </svg>
          </Link>
          <Link className="botao_banner2" to="/PubLivro">
            Publicar meu livro
          </Link>
        </div>
      </div>
      <div className="card_banner">
        <span className="span_card_banner1">na nossa mesa de leitura</span>
        <div className="livros_card_banner">
          <img
            className="circulo_card_banner"
            src={circulo}
            alt=""
          />
          <img
            className="livro1_card_banner"
            src={aCasaDasMares}
            alt="Capa do livro a casa das marés"
          />
          <img
            className="livro2_card_banner"
            src={aCidadeQueDormeEmMim}
            alt="capa do livro o que fica depois da chuva"
          />
        </div>
        <div className="rodape_card_banner">
          <div>
            <span className="span_card_banner2">
              Histórias que ficam com a gente.
            </span>
            <span className="span_card_banner3">
              Duas estrelas, duas formas de sentir
            </span>
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M256 16a240 240 0 1 1 0 480 240 240 0 1 1 0-480zm0 496a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm93.7-250.3l5.7-5.7-5.7-5.7-72-72-5.7-5.7-11.3 11.3 5.7 5.7 58.3 58.3-164.7 0 0 16 164.7 0-64 64 11.3 11.3 77.7-77.7z"/></svg>
        </div>
      </div>
    </div>
  </section>
</main>

    )
}

export default Home
