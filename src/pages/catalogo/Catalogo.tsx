import "./Catalogo.css";
import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Produto } from "../../types/Produto";
import type { Categoria } from "../../types/Categoria";
import produtoService from "../../services/produtoService";
import categoriaService from "../../services/categoriaService";
import { normalizarTexto } from "../../utils/formatadores";
import Modal from "../../components/modal/Modal";
import CardLivro from "../../components/cardLivro/CardLivro";
import { useFavoritos } from "../../hooks/useFavoritos";
import { useUsuario } from "../../hooks/useUsuario";
import { useExcluirLivro } from "../../hooks/useExcluirLivro";

type Status = "carregando" | "pronto" | "erro";

function Catalogo() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [status, setStatus] = useState<Status>("carregando");
  const [params, setParams] = useSearchParams();
  const usuario = useUsuario();
  const favoritos = useFavoritos();
  const { pedirExclusao, modais } = useExcluirLivro({
    aoExcluir: (livro) =>
      setProdutos((atual) => atual.filter((item) => item.id !== livro.id)),
  });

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

  // Filtros vindos da URL: /Catalogo?busca=texto ou /Catalogo?genero=romance
  const busca = (params.get("busca") ?? "").trim();
  const generoSelecionado = params.get("genero") ?? "";

  function nomeDoGenero(generoId: number) {
    return categorias.find((categoria) => categoria.id === generoId)?.nome ?? "";
  }

  let filtrados = produtos;
  if (busca) {
    const termos = normalizarTexto(busca).split(/\s+/);
    filtrados = produtos.filter((livro) => {
      const texto = normalizarTexto(
        `${livro.titulo} ${livro.autor} ${nomeDoGenero(livro.generoId)}`,
      );
      return termos.every((termo) => texto.includes(termo));
    });
  } else if (generoSelecionado) {
    const categoria = categorias.find(
      (item) => item.identificador === generoSelecionado,
    );
    filtrados = produtos.filter((livro) => livro.generoId === categoria?.id);
  }

  // Filtro sem nenhum livro: avisa e volta a mostrar todos.
  const semResultado =
    status === "pronto" && Boolean(busca || generoSelecionado) && filtrados.length === 0;
  const livrosExibidos = semResultado ? produtos : filtrados;
  const todosAtivo = semResultado || (!busca && !generoSelecionado);

  function fecharAviso() {
    setParams({}, { replace: true });
  }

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
            <Link
              className={`botao_genero${todosAtivo ? " botao_genero_ativo" : ""}`}
              to="/Catalogo"
              aria-current={todosAtivo ? "true" : undefined}
            >
              Todos
            </Link>
            {categorias.map((categoria) => {
              const ativo =
                !semResultado &&
                !busca &&
                generoSelecionado === categoria.identificador;
              return (
                <Link
                  key={categoria.id}
                  className={`botao_genero${ativo ? " botao_genero_ativo" : ""}`}
                  to={`/Catalogo?genero=${categoria.identificador}`}
                  aria-current={ativo ? "true" : undefined}
                >
                  {categoria.nome}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="acervo_catalogo">
        <div className="container_ger">
          <div className="topo_acervo">
            <div>
              <h2 className="titulo_acervo">
                Sua próxima leitura{" "}
                <span className="comeca_aqui">começa aqui.</span>
              </h2>
              {busca && !semResultado && (
                <p className="resumo_busca" role="status">
                  {filtrados.length === 1
                    ? "1 livro encontrado"
                    : `${filtrados.length} livros encontrados`}{" "}
                  para “{busca}” ·{" "}
                  <Link to="/Catalogo">limpar busca</Link>
                </p>
              )}
            </div>
            <span className="span_acervo2">
              E-books · Curadoria Estante Independente
            </span>
          </div>
          {status === "carregando" && (
            <p className="aviso_catalogo" role="status">Carregando livros...</p>
          )}
          {status === "erro" && (
            <p className="aviso_catalogo" role="alert">
              Não foi possível carregar o catálogo. Verifique se a API está rodando
              em http://localhost:3000 e tente novamente.
            </p>
          )}
          <div className="grade_livros">
            {livrosExibidos.map((livro) => (
              <CardLivro
                key={livro.id}
                livro={livro}
                genero={nomeDoGenero(livro.generoId)}
                podeFavoritar={favoritos.podeFavoritar}
                favoritado={favoritos.ids.has(livro.id)}
                onFavoritar={favoritos.alternar}
                ehAutor={usuario?.perfil === "autor"}
                podeExcluir={usuario?.perfil === "autor" && livro.autorId === usuario.id}
                onExcluir={pedirExclusao}
              />
            ))}
          </div>
        </div>
      </section>
      <Modal
        aberto={semResultado}
        mensagem={
          busca
            ? "Nenhum livro encontrado! :("
            : "Nenhum livro deste gênero foi encontrado."
        }
        onFechar={fecharAviso}
      />
      {modais}
    </main>
  );
}

export default Catalogo;
