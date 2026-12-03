import './Home.css'

function Home() {
    return(
        <main>
  <section className="banner_home">
    <div className="container_ger ">
      <div className="box_texto_banner">
        <span>
          Grandes histórias. <br />
          Novas Vozes.
        </span>
        <p>
          Descubra livros fora do óbvio. Leia no seu ritmo e apoie autores
          independentes, uma página de cada vez.
        </p>
        <div className="botoes_banner">
          <a className="botao_banner1" href="">
            Explorar o catálogo{" "}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
              <path
                fill="currentColor"
                d="M512 88c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 336c0 13.3 10.7 24 24 24s24-10.7 24-24l0-336zM377 273c9.4-9.4 9.4-24.6 0-33.9L241 103c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l95 95-278.1 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l278.1 0-95 95c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0L377 273z"
              />
            </svg>
          </a>
          <a className="botao_banner2" href="#">
            Publicar meu livro
          </a>
        </div>
      </div>
      <div className="card_banner">
        <span className="span_card_banner1">na nossa mesa de leitura</span>
        <div className="livros_card_banner">
          <img
            className="circulo_card_banner"
            src="../Imgs/circulo EI.png"
            alt=""
          />
          <img
            className="livro1_card_banner"
            src="../Imgs/a-casa-das-mares.png"
            alt="Capa do livro a casa das marés"
          />
          <img
            className="livro2_card_banner"
            src="../Imgs/a-casa-das-mares.png"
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
          <svg
            className="botao_card_banner"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            {/*! Font Awesome Pro 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2026 Fonticons, Inc. */}
            <path
              fill="currentColor"
              d="M256 32a224 224 0 1 1 0 448 224 224 0 1 1 0-448zm0 480a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm91.3-244.7c6.2-6.2 6.2-16.4 0-22.6l-72-72c-6.2-6.2-16.4-6.2-22.6 0s-6.2 16.4 0 22.6L297.4 240 176 240c-8.8 0-16 7.2-16 16s7.2 16 16 16l121.4 0-44.7 44.7c-6.2 6.2-6.2 16.4 0 22.6s16.4 6.2 22.6 0l72-72z"
            />
          </svg>
        </div>
      </div>
    </div>
  </section>
</main>

    )
}

export default Home
