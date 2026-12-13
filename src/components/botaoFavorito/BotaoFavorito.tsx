import "./BotaoFavorito.css";

type BotaoFavoritoProps = {
  titulo: string;
  favoritado: boolean;
  onAlternar: () => void;
  // "capa": coração redondo sobre a capa do card. "detalhe": botão com texto na página do livro.
  variante?: "capa" | "detalhe";
};

function BotaoFavorito({ titulo, favoritado, onAlternar, variante = "capa" }: BotaoFavoritoProps) {
  return (
    <button
      type="button"
      className={`botao_favorito botao_favorito_${variante}${favoritado ? " botao_favorito_ativo" : ""}`}
      aria-pressed={favoritado}
      aria-label={favoritado ? `Remover ${titulo} dos favoritos` : `Favoritar ${titulo}`}
      title={favoritado ? "Remover dos favoritos" : "Favoritar"}
      onClick={onAlternar}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20.5s-7.5-4.6-9.3-9.4C1.6 8 3.3 4.8 6.5 4.5c2-.2 3.7.9 5.5 3 1.8-2.1 3.5-3.2 5.5-3 3.2.3 4.9 3.5 3.8 6.6-1.8 4.8-9.3 9.4-9.3 9.4z" />
      </svg>
      {variante === "detalhe" && <span>{favoritado ? "Favoritado" : "Favoritar"}</span>}
    </button>
  );
}

export default BotaoFavorito;
