import "../catalogo/Catalogo.css";
import "./Biblioteca.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Produto } from "../../types/Produto";
import type { Categoria } from "../../types/Categoria";
import produtoService from "../../services/produtoService";
import categoriaService from "../../services/categoriaService";
import CardLivro from "../../components/cardLivro/CardLivro";
import { useFavoritos } from "../../hooks/useFavoritos";

type Status = "carregando" | "pronto" | "erro";

// Biblioteca do leitor: os livros que ele favoritou.
function Biblioteca() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [status, setStatus] = useState<Status>("carregando");
  const favoritos = useFavoritos();

  useEffect(() => {
    let ativo = true;

    Promise.all([produtoService.listar(), categoriaService.listar()])
      .then(([listaProdutos, listaCategorias]) => {
        if (!ativo) return;
        setProdutos(listaProdutos.filter((livro) => livro.ativo));
        setCategorias(listaCategorias);
        setStatus("pronto");
      })
      .catch(() => {
        if (ativo) setStatus("erro");
      });

    return () => {
      ativo = false;
    };
  }, []);

  const carregando = status === "carregando" || !favoritos.carregado;
  const livros = produtos.filter((livro) => favoritos.ids.has(livro.id));
  const nomeDoGenero = (generoId: number) =>
    categorias.find((categoria) => categoria.id === generoId)?.nome ?? "";

  return (
    <main>
      <section className="acervo_catalogo">
        <div className="container_ger">
          <div className="topo_acervo">
            <div>
              <span className="span_acervo1">Seus favoritos</span>
              <h1 className="titulo_acervo">
                Sua <span className="comeca_aqui">biblioteca.</span>
              </h1>
              {status === "pronto" && favoritos.carregado && livros.length > 0 && (
                <p className="resumo_busca" role="status">
                  {livros.length === 1
                    ? "1 livro guardado"
                    : `${livros.length} livros guardados`}
                </p>
              )}
            </div>
          </div>

          {carregando && status !== "erro" && (
            <p className="aviso_catalogo" role="status">Carregando sua biblioteca...</p>
          )}
          {status === "erro" && (
            <p className="aviso_catalogo" role="alert">
              Não foi possível carregar a biblioteca. Verifique se a API está rodando
              em http://localhost:3000 e tente novamente.
            </p>
          )}

          {!carregando && status === "pronto" && livros.length === 0 && (
            <div className="biblioteca_vazia">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20.5s-7.5-4.6-9.3-9.4C1.6 8 3.3 4.8 6.5 4.5c2-.2 3.7.9 5.5 3 1.8-2.1 3.5-3.2 5.5-3 3.2.3 4.9 3.5 3.8 6.6-1.8 4.8-9.3 9.4-9.3 9.4z" />
              </svg>
              <h2>Sua biblioteca ainda está vazia</h2>
              <p>
                Toque no coração de um livro para guardá-lo aqui e voltar a ele
                quando quiser.
              </p>
              <Link className="botao_biblioteca_vazia" to="/Catalogo">
                Explorar o catálogo
              </Link>
            </div>
          )}

          <div className="grade_livros">
            {livros.map((livro) => (
              <CardLivro
                key={livro.id}
                livro={livro}
                genero={nomeDoGenero(livro.generoId)}
                podeFavoritar
                favoritado
                onFavoritar={favoritos.alternar}
                ehAutor={false}
                podeExcluir={false}
                onExcluir={() => undefined}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Biblioteca;
