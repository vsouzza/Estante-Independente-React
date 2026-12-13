import { Link } from "react-router-dom";
import type { Produto } from "../../types/Produto";
import { urlImagem } from "../../services/api";
import { formatarNota, formatarPreco } from "../../utils/formatadores";
import BotaoFavorito from "../botaoFavorito/BotaoFavorito";
import "./CardLivro.css";

type CardLivroProps = {
  livro: Produto;
  genero: string;
  // Coração de favoritar: aparece para leitores e visitantes, nunca para autores.
  podeFavoritar: boolean;
  favoritado: boolean;
  onFavoritar: (livroId: number) => void;
  // Editar e excluir: só para autores.
  ehAutor: boolean;
  // Excluir: só o autor que cadastrou o livro.
  podeExcluir: boolean;
  onExcluir: (livro: Produto) => void;
};

function CardLivro({ livro, genero, podeFavoritar, favoritado, onFavoritar, ehAutor, podeExcluir, onExcluir }: CardLivroProps) {
  return (
    <article className="card_livro">
      <div className="capa_envoltorio">
        <Link className="capa_livro" to={`/DetProdutos/${livro.id}`}>
          <img
            src={urlImagem(livro.imagem)}
            alt={`Capa do livro ${livro.titulo}`}
            loading="lazy"
          />
        </Link>
        {podeFavoritar && (
          <BotaoFavorito
            titulo={livro.titulo}
            favoritado={favoritado}
            onAlternar={() => onFavoritar(livro.id)}
          />
        )}
      </div>
      <div className="linha_livro">
        <span className="span_livro_genero">{genero}</span>
        <span className="span_livro_nota">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
          </svg>
          {livro.nota > 0 ? formatarNota(livro.nota) : "Novo"}
        </span>
      </div>
      <h3 className="titulo_livro">{livro.titulo}</h3>
      <p className="autor_livro">{livro.autor}</p>
      <div className="preco_livro">
        <span className="span_livro_preco2">
          Compre por {formatarPreco(livro.precoAvulso)}
        </span>
      </div>
      {ehAutor && (
        <div className="acoes_autor_card">
          <Link className="botao_acao_autor" to={`/formulario/${livro.id}`}>
            Editar
          </Link>
          {podeExcluir && (
            <button
              type="button"
              className="botao_acao_autor botao_acao_excluir"
              onClick={() => onExcluir(livro)}
            >
              Excluir
            </button>
          )}
        </div>
      )}
    </article>
  );
}

export default CardLivro;
