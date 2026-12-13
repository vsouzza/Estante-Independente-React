import "./DetProdutos.css";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { isAxiosError } from "axios";
import type { Produto } from "../../types/Produto";
import type { Categoria } from "../../types/Categoria";
import produtoService from "../../services/produtoService";
import categoriaService from "../../services/categoriaService";
import avaliacaoService from "../../services/avaliacaoService";
import { urlImagem } from "../../services/api";
import { formatarNota, formatarPreco } from "../../utils/formatadores";
import BotaoFavorito from "../../components/botaoFavorito/BotaoFavorito";
import { useFavoritos } from "../../hooks/useFavoritos";
import { useUsuario } from "../../hooks/useUsuario";
import { useExcluirLivro } from "../../hooks/useExcluirLivro";

const WHATSAPP_NUMERO = "5511976277500";

function criarLinkCompra(titulo: string) {
  const mensagem = `Olá! Gostaria de adquirir o livro ${titulo}!`;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

type Status = "carregando" | "pronto" | "nao_encontrado" | "erro";

type MensagemProps = {
  titulo: string;
  texto: string;
  mostrarVoltar?: boolean;
};

function Mensagem({ titulo, texto, mostrarVoltar = false }: MensagemProps) {
  return (
    <section className="sobre_livro">
      <div className="container_ger">
        <div className="coluna_texto">
          <h1 className="titulo_secao">{titulo}</h1>
          <p className="texto_secao">{texto}</p>
          {mostrarVoltar && (
            <Link className="link_voltar" to="/Catalogo">
              Voltar ao catálogo
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

function DetProdutos() {
  const { id } = useParams();
  const navigate = useNavigate();
  const usuario = useUsuario();
  const favoritos = useFavoritos();
  const { pedirExclusao, modais } = useExcluirLivro({
    aoTerminar: () => navigate("/Catalogo"),
  });
  const [livro, setLivro] = useState<Produto | null>(null);
  const [genero, setGenero] = useState("");
  const [totalAvaliacoes, setTotalAvaliacoes] = useState(0);
  const [status, setStatus] = useState<Status>("carregando");

  useEffect(() => {
    let ativo = true;
    const livroId = Number(id);

    async function carregar() {
      if (!Number.isInteger(livroId) || livroId <= 0) {
        setStatus("nao_encontrado");
        return;
      }

      try {
        const [dadosLivro, categorias, avaliacoes] = await Promise.all([
          produtoService.buscar(livroId),
          categoriaService.listar(),
          avaliacaoService.listarPorLivro(livroId),
        ]);

        if (!ativo) return;

        if (!dadosLivro.ativo) {
          setStatus("nao_encontrado");
          return;
        }

        const categoria = categorias.find(
          (item: Categoria) => item.id === dadosLivro.generoId,
        );

        setLivro(dadosLivro);
        setGenero(categoria ? categoria.nome : "");
        setTotalAvaliacoes(avaliacoes.length);
        setStatus("pronto");
      } catch (erro) {
        if (!ativo) return;

        if (isAxiosError(erro) && erro.response?.status === 404) {
          setStatus("nao_encontrado");
          return;
        }

        setStatus("erro");
      }
    }

    carregar();

    return () => {
      ativo = false;
    };
  }, [id]);

  if (status === "carregando") {
    return (
      <main>
        <Mensagem titulo="Carregando" texto="Buscando as informações do livro..." />
      </main>
    );
  }

  if (status === "nao_encontrado") {
    return (
      <main>
        <Mensagem
          titulo="Livro não encontrado"
          texto="Este livro não existe ou não está mais disponível no catálogo."
          mostrarVoltar
        />
      </main>
    );
  }

  if (status === "erro" || !livro) {
    return (
      <main>
        <Mensagem
          titulo="Não foi possível carregar o livro"
          texto="Verifique se a API está rodando em http://localhost:3000 e tente novamente."
          mostrarVoltar
        />
      </main>
    );
  }

  const ehAutor = usuario?.perfil === "autor";
  const preco = formatarPreco(livro.precoAvulso);
  const textoAvaliacoes =
    totalAvaliacoes === 0
      ? "sem avaliações ainda"
      : `${totalAvaliacoes} ${totalAvaliacoes === 1 ? "avaliação" : "avaliações"}`;

  return (
    <main>
      <section className="voltar_catalogo">
        <div className="container_ger">
          <div className="barra_detalhe">
            <Link className="link_voltar" to="/Catalogo">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
              Voltar ao catálogo
            </Link>
            <span className="span_detalhe_tipo">
              E-book
            </span>
          </div>
        </div>
      </section>

      <section className="detalhe_livro">
        <div className="container_ger">
          <div className="grade_detalhe">
            <div className="capa_detalhe">
              <img
                src={urlImagem(livro.imagem)}
                alt={`Capa do livro ${livro.titulo}`}
              />
            </div>

            <div className="info_detalhe">
              <h1 className="titulo_detalhe">{livro.titulo}</h1>

              {livro.descricaoCurta && (
                <p className="descricao_detalhe">{livro.descricaoCurta}</p>
              )}

              <div className="lista_meta">
                <div className="item_meta">
                  <span className="span_meta_label">Autoria</span>
                  <span className="span_meta_valor">{livro.autor}</span>
                </div>
                <div className="item_meta">
                  <span className="span_meta_label">Gênero</span>
                  <span className="span_meta_valor">{genero}</span>
                </div>
                <div className="item_meta">
                  <span className="span_meta_label">Formato</span>
                  <span className="span_meta_valor">E-book</span>
                </div>
              </div>

              <div className="nota_detalhe">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                </svg>
                <span className="span_nota_valor">{formatarNota(livro.nota)}</span>
                <span className="span_nota_total">· {textoAvaliacoes}</span>
              </div>

              <div className="acoes_detalhe">
                <a
                  className="botao_comprar"
                  href={criarLinkCompra(livro.titulo)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Comprar por {preco}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                {favoritos.podeFavoritar && (
                  <BotaoFavorito
                    variante="detalhe"
                    titulo={livro.titulo}
                    favoritado={favoritos.ids.has(livro.id)}
                    onAlternar={() => favoritos.alternar(livro.id)}
                  />
                )}
              </div>

              {ehAutor && (
                <div className="acoes_autor_detalhe">
                  <Link className="botao_editar_detalhe" to={`/formulario/${livro.id}`}>
                    Editar livro
                  </Link>
                  {livro.autorId === usuario?.id && (
                    <button
                      type="button"
                      className="botao_excluir_detalhe"
                      onClick={() => pedirExclusao(livro)}
                    >
                      Excluir livro
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="sobre_livro">
        <div className="container_ger">
          <div className="grade_sobre">
            <div className="coluna_texto">
              <h2 className="titulo_secao">O que você vai encontrar</h2>
              {livro.descricaoLonga && (
                <p className="texto_secao">{livro.descricaoLonga}</p>
              )}
              <p className="texto_secao">
                Ao comprar este e-book, você acessa o arquivo digital na sua biblioteca e apoia diretamente quem escreveu a obra.
              </p>
            </div>

            <div className="coluna_info">
              <h2 className="titulo_secao">Informações do livro</h2>
              <div className="grade_info">
                <div className="card_info">
                  <span className="span_info_label">Autoria</span>
                  <span className="span_info_valor">{livro.autor}</span>
                </div>
                <div className="card_info">
                  <span className="span_info_label">Gênero</span>
                  <span className="span_info_valor">{genero}</span>
                </div>
                <div className="card_info">
                  <span className="span_info_label">Formato</span>
                  <span className="span_info_valor">E-book</span>
                </div>
                <div className="card_info">
                  <span className="span_info_label">Avaliação</span>
                  <span className="span_info_valor">{formatarNota(livro.nota)}</span>
                </div>
                <div className="card_info card_info_largo">
                  <span className="span_info_label">Acompanha</span>
                  <span className="span_info_valor">
                    Arquivo digital na sua biblioteca
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {modais}
    </main>
  );
}

export default DetProdutos;
