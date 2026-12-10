
import './Formulario.css';
import Livro from '../../assets/imgs/a-casa-das-mares.jpg';
import { useState } from 'react';
import type { ProdutoRequest } from '../../types/Produto';
import ProdutoService from '../../services/ProdutoService';

export default function Formulario() {
  const [formData, setFormData] = useState<ProdutoRequest>({
    titulo: '',
    autor: '',
    generoId: 1,
    nota: 0,
    incluidoNaAssinatura: false,
    precoAssinatura: null,
    precoAvulso: 0,
    imagem: '',
    ativo: true,
  });

  const [capa, setCapa] = useState<File | null>(null);

  const [enviando, setEnviando] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === 'titulo' || name === 'autor'
        ? value
        : name === 'incluidoNaAssinatura' || name === 'ativo'
          ? value === 'true'
          : name === 'precoAssinatura'
            ? value === '' ? null : Number(value)
            : Number(value),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!capa) return alert('Selecione uma capa.');

    try {
      setEnviando(true);
      await ProdutoService.cadastrar(formData, capa);
      alert('Livro cadastrado com sucesso!');
    } catch (error) {
      console.error(error);
      alert('Erro ao cadastrar livro.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="container_ger container_main">
      <section className="box_form">

        <p className="sobretitulo">Envie seu livro</p>
        <h1>Compartilhe sua história.</h1>

        <form className="form_envio" onSubmit={handleSubmit}>

          <div className="campo_form">
            <label htmlFor="titulo">Título do livro</label>
            <input id="titulo" name="titulo" value={formData.titulo}
              onChange={handleChange} required />
          </div>

          <div className="campo_form">
            <label htmlFor="autor">Autor</label>
            <input id="autor" name="autor" value={formData.autor}
              onChange={handleChange} required />
          </div>

          <div className="campo_form">
            <label htmlFor="generoId">Gênero</label>
            <select id="generoId" name="generoId"
              value={formData.generoId} onChange={handleChange}>
              <option value={1}>Romance</option>
              <option value={2}>Ficção contemporânea</option>
              <option value={3}>Fantasia</option>
              <option value={4}>Mistério</option>
              <option value={5}>Poesia</option>
              <option value={6}>Contos</option>
              <option value={7}>Não ficção</option>
            </select>
          </div>

          <div className="campo_form">
            <label htmlFor="precoAvulso">Preço (R$)</label>
            <input type="text" id="precoAvulso" name="precoAvulso"
              value={formData.precoAvulso} onChange={handleChange}
              required />
          </div>

          <div className="campo_form">
            <label htmlFor="incluidoNaAssinatura">Incluído na assinatura?</label>
            <select id="incluidoNaAssinatura" name="incluidoNaAssinatura"
              value={String(formData.incluidoNaAssinatura)}
              onChange={handleChange}>
              <option value="true">Sim</option>
              <option value="false">Não</option>
            </select>
          </div>

          <div className="campo_form">
            <label htmlFor="capa">Capa do livro</label>
            <input type="file" id="capa" accept="image/*"
              onChange={(e) => setCapa(e.target.files?.[0] || null)}
              required />
          </div>

          <button className="botao_enviar" type="submit" disabled={enviando}>
            {enviando ? 'Enviando...' : 'Cadastrar livro'}
          </button>

        </form>
      </section>

      <aside className="box_painel">
        <p className="sobretitulo">Um bom livro é só o começo</p>
        <h2>Entre. Sua próxima<br />história espera por você.</h2>
        <p className="texto_apoio">
          Reencontre sua biblioteca, descubra novas vozes e siga perto de quem escreve.
        </p>

        <div className="box_circulo">
          <img src={Livro} alt="Capa do livro A casa das marés" />
        </div>

        <div className="painel_rodape">
          <div>
            <p className="painel_frase">Histórias que ficam com a gente.</p>
            <p className="painel_detalhe">Da nossa mesa de leitura para a sua.</p>
          </div>
        </div>
      </aside>
    </main>
  );
}
