import './Formulario.css';
import CapaPadrao from '../../assets/imgs/a-casa-das-mares.jpg';
import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent, FormEvent, KeyboardEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { isAxiosError } from 'axios';
import produtoService from '../../services/produtoService';
import { urlImagem } from '../../services/api';
import categoriaService from '../../services/categoriaService';
import authService from '../../services/authService';
import type { Categoria } from '../../types/Categoria';
import Modal from '../../components/modal/Modal';

const TIPOS_ACEITOS = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
const TAMANHO_MAXIMO = 5 * 1024 * 1024;

type Campos = {
  titulo: string;
  autor: string;
  generoId: string;
  precoAvulso: string;
  descricaoCurta: string;
  descricaoLonga: string;
};

type Erros = Partial<Record<keyof Campos | 'capa', string>>;

const CAMPOS_INICIAIS: Campos = {
  titulo: '',
  autor: '',
  generoId: '',
  precoAvulso: '',
  descricaoCurta: '',
  descricaoLonga: '',
};

const ORDEM: (keyof Campos | 'capa')[] = [
  'titulo', 'autor', 'generoId', 'precoAvulso',
  'descricaoCurta', 'descricaoLonga', 'capa',
];

function lerPreco(texto: string) {
  const limpo = texto.trim().replace(',', '.');
  return /^\d+(\.\d{1,2})?$/.test(limpo) ? Number(limpo) : NaN;
}

function formatarTamanho(bytes: number) {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}

function validarArquivo(arquivo: File) {
  if (!TIPOS_ACEITOS.includes(arquivo.type)) return 'Envie uma imagem PNG, JPEG, WebP ou GIF.';
  if (arquivo.size > TAMANHO_MAXIMO) return 'A imagem deve ter no máximo 5 MB.';
  return '';
}

// Ao editar, a capa já existe: só é obrigatório escolher uma se o livro ainda não tem nenhuma.
function validar(campos: Campos, capa: File | null, erroCapa: string, temCapaAtual: boolean): Erros {
  const erros: Erros = {};
  if (!campos.titulo.trim()) erros.titulo = 'Informe o título do livro.';
  if (!campos.autor.trim()) erros.autor = 'Informe o nome do autor.';
  if (!campos.generoId) erros.generoId = 'Selecione um gênero.';

  if (!campos.precoAvulso.trim()) {
    erros.precoAvulso = 'Informe o preço.';
  } else {
    const preco = lerPreco(campos.precoAvulso);
    if (Number.isNaN(preco)) erros.precoAvulso = 'Use um valor como 29,90.';
    else if (preco <= 0) erros.precoAvulso = 'O preço deve ser maior que zero.';
  }

  if (!campos.descricaoCurta.trim()) erros.descricaoCurta = 'Escreva uma descrição curta.';
  if (!campos.descricaoLonga.trim()) erros.descricaoLonga = 'Escreva a descrição completa.';

  if (erroCapa) erros.capa = erroCapa;
  else if (!capa && !temCapaAtual) erros.capa = 'Selecione a capa do livro.';
  return erros;
}

export default function Formulario() {
  const navigate = useNavigate();
  // /formulario cadastra um livro novo; /formulario/:id edita um livro existente.
  const { id } = useParams();
  const livroId = id ? Number(id) : null;
  const editando = livroId !== null;

  const [campos, setCampos] = useState<Campos>(CAMPOS_INICIAIS);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [capa, setCapa] = useState<File | null>(null);
  const [previa, setPrevia] = useState<string | null>(null);
  const [erroCapa, setErroCapa] = useState('');
  const [arrastando, setArrastando] = useState(false);
  const [tentouEnviar, setTentouEnviar] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState('');
  const [cadastrado, setCadastrado] = useState(false);
  const [capaAtual, setCapaAtual] = useState('');
  const [carga, setCarga] = useState<'carregando' | 'pronta' | 'nao_encontrado' | 'erro'>(
    !editando ? 'pronta' : Number.isInteger(livroId) && livroId > 0 ? 'carregando' : 'nao_encontrado',
  );

  const inputArquivo = useRef<HTMLInputElement>(null);
  const urlPrevia = useRef<string | null>(null);

  const erros = validar(campos, capa, erroCapa, Boolean(capaAtual));
  const mostrar = (campo: keyof Erros) =>
    tentouEnviar || (campo === 'capa' && erroCapa) ? erros[campo] : undefined;

  useEffect(() => {
    let ativo = true;
    categoriaService
      .listar()
      .then((lista) => ativo && setCategorias(lista))
      .catch(() => ativo && setErroEnvio('Não foi possível carregar os gêneros. Verifique se a API está rodando.'));
    return () => {
      ativo = false;
    };
  }, []);

  // Na edição, carrega o livro e preenche os campos.
  useEffect(() => {
    if (livroId === null || !Number.isInteger(livroId) || livroId <= 0) return;
    let ativo = true;
    produtoService
      .buscar(livroId)
      .then((livro) => {
        if (!ativo) return;
        setCampos({
          titulo: livro.titulo,
          autor: livro.autor,
          generoId: String(livro.generoId),
          precoAvulso: String(livro.precoAvulso).replace('.', ','),
          descricaoCurta: livro.descricaoCurta ?? '',
          descricaoLonga: livro.descricaoLonga ?? '',
        });
        setCapaAtual(livro.imagem);
        setCarga('pronta');
      })
      .catch((erro) => {
        if (ativo) setCarga(isAxiosError(erro) && erro.response?.status === 404 ? 'nao_encontrado' : 'erro');
      });
    return () => {
      ativo = false;
    };
  }, [livroId]);

  useEffect(() => {
    return () => {
      if (urlPrevia.current) URL.revokeObjectURL(urlPrevia.current);
    };
  }, []);

  useEffect(() => {
    const bloquear = (evento: Event) => evento.preventDefault();
    window.addEventListener('dragover', bloquear);
    window.addEventListener('drop', bloquear);
    return () => {
      window.removeEventListener('dragover', bloquear);
      window.removeEventListener('drop', bloquear);
    };
  }, []);

  function alterar(evento: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = evento.target;
    setCampos((anterior) => ({ ...anterior, [name]: value }));
    setErroEnvio('');
  }

  function definirCapa(arquivo: File | null) {
    if (urlPrevia.current) URL.revokeObjectURL(urlPrevia.current);
    urlPrevia.current = arquivo ? URL.createObjectURL(arquivo) : null;
    setPrevia(urlPrevia.current);
    setCapa(arquivo);
  }

  function escolherArquivo(arquivo: File | undefined) {
    if (!arquivo) return;
    const problema = validarArquivo(arquivo);
    setErroCapa(problema);
    setErroEnvio('');
    if (!problema) definirCapa(arquivo);
  }

  function aoSelecionar(evento: ChangeEvent<HTMLInputElement>) {
    escolherArquivo(evento.target.files?.[0]);
    evento.target.value = '';
  }

  function aoSoltar(evento: DragEvent<HTMLDivElement>) {
    evento.preventDefault();
    setArrastando(false);
    escolherArquivo(evento.dataTransfer.files[0]);
  }

  function aoSairDoArraste(evento: DragEvent<HTMLDivElement>) {
    if (!evento.currentTarget.contains(evento.relatedTarget as Node | null)) setArrastando(false);
  }

  function aoTeclarNaArea(evento: KeyboardEvent<HTMLDivElement>) {
    if (evento.target !== evento.currentTarget) return;
    if (evento.key === 'Enter' || evento.key === ' ') {
      evento.preventDefault();
      inputArquivo.current?.click();
    }
  }

  function removerCapa() {
    definirCapa(null);
    setErroCapa('');
  }

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setTentouEnviar(true);
    setErroEnvio('');

    const primeiroErro = ORDEM.find((campo) => erros[campo]);
    if (primeiroErro) {
      document.getElementById(`campo_${primeiroErro}`)?.focus();
      return;
    }

    setEnviando(true);
    try {
      const dados = {
        titulo: campos.titulo.trim(),
        autor: campos.autor.trim(),
        generoId: Number(campos.generoId),
        precoAvulso: lerPreco(campos.precoAvulso),
        descricaoCurta: campos.descricaoCurta.trim(),
        descricaoLonga: campos.descricaoLonga.trim(),
      };
      if (editando) await produtoService.editar(livroId, dados, capa);
      else if (capa) await produtoService.cadastrar(dados, capa);
      setCadastrado(true);
    } catch (erro) {
      if (isAxiosError(erro) && erro.response?.status === 401) {
        authService.sair();
        navigate('/login', { replace: true, state: { from: editando ? `/formulario/${livroId}` : '/formulario' } });
        return;
      }
      if (isAxiosError(erro) && erro.response?.status === 403) {
        setErroEnvio('Apenas autores podem cadastrar ou editar livros.');
      } else if (isAxiosError(erro) && typeof erro.response?.data?.erro === 'string') {
        setErroEnvio(erro.response.data.erro);
      } else {
        setErroEnvio('Não foi possível salvar o livro. Verifique se a API está rodando e tente de novo.');
      }
    } finally {
      setEnviando(false);
    }
  }

  const classeCampo = (campo: keyof Erros) => (mostrar(campo) ? ' cad_invalido' : '');
  const propsCampo = (campo: keyof Campos) => ({
    id: `campo_${campo}`,
    name: campo,
    value: campos[campo],
    onChange: alterar,
    'aria-invalid': Boolean(mostrar(campo)),
    'aria-describedby': mostrar(campo) ? `erro_${campo}` : undefined,
  });
  const mensagemErro = (campo: keyof Erros) =>
    mostrar(campo) ? (
      <p className="cad_erro" id={`erro_${campo}`} role="alert">
        {erros[campo]}
      </p>
    ) : null;

  if (carga !== 'pronta') {
    return (
      <main className="container_ger pagina_cadastro cad_mensagem_pagina">
        <section className="cad_formulario">
          <h1>
            {carga === 'carregando' && 'Carregando...'}
            {carga === 'nao_encontrado' && 'Livro não encontrado'}
            {carga === 'erro' && 'Não foi possível carregar o livro'}
          </h1>
          {carga !== 'carregando' && (
            <p className="cad_apoio">
              {carga === 'erro'
                ? 'Verifique se a API está rodando e tente novamente. '
                : 'Este livro não existe mais. '}
              <Link to="/Catalogo">Voltar ao catálogo</Link>
            </p>
          )}
        </section>
      </main>
    );
  }

  // Capa mostrada na área de envio e no painel: a recém-escolhida ou, na edição, a atual.
  const urlCapaAtual = capaAtual ? urlImagem(capaAtual) : null;

  return (
    <main className="container_ger pagina_cadastro">
      <section className="cad_formulario">
        <p className="cad_sobretitulo">{editando ? 'Editar livro' : 'Envie seu livro'}</p>
        <h1>{editando ? 'Ajuste os detalhes do livro.' : 'Compartilhe sua história.'}</h1>
        <p className="cad_apoio">
          {editando
            ? 'Altere o que precisar. Todos os campos continuam obrigatórios; a capa só muda se você escolher outra imagem.'
            : 'Preencha todos os campos e envie a capa. Assim que o cadastro for concluído, o livro aparece no catálogo.'}
        </p>

        <form className="cad_form" onSubmit={enviar} noValidate>
          {erroEnvio && (
            <p className="cad_erro_envio" role="alert">
              {erroEnvio}
            </p>
          )}

          <div className="cad_campo">
            <label htmlFor="campo_titulo">Título do livro</label>
            <input
              {...propsCampo('titulo')}
              className={`cad_entrada${classeCampo('titulo')}`}
              maxLength={150}
              autoComplete="off"
            />
            {mensagemErro('titulo')}
          </div>

          <div className="cad_campo">
            <label htmlFor="campo_autor">Autor</label>
            <input
              {...propsCampo('autor')}
              className={`cad_entrada${classeCampo('autor')}`}
              maxLength={100}
              autoComplete="off"
            />
            {mensagemErro('autor')}
          </div>

          <div className="cad_linha">
            <div className="cad_campo">
              <label htmlFor="campo_generoId">Gênero</label>
              <select
                {...propsCampo('generoId')}
                className={`cad_entrada cad_select${classeCampo('generoId')}`}
              >
                <option value="">Selecione</option>
                {categorias.map((categoria) => (
                  <option key={categoria.id} value={categoria.id}>
                    {categoria.nome}
                  </option>
                ))}
              </select>
              {mensagemErro('generoId')}
            </div>

            <div className="cad_campo">
              <label htmlFor="campo_precoAvulso">Preço</label>
              <div className="cad_preco">
                <span aria-hidden="true">R$</span>
                <input
                  {...propsCampo('precoAvulso')}
                  className={`cad_entrada${classeCampo('precoAvulso')}`}
                  inputMode="decimal"
                  placeholder="29,90"
                  autoComplete="off"
                />
              </div>
              {mensagemErro('precoAvulso')}
            </div>
          </div>

          <div className="cad_campo">
            <label htmlFor="campo_descricaoCurta">Descrição curta</label>
            <textarea
              {...propsCampo('descricaoCurta')}
              className={`cad_entrada cad_texto${classeCampo('descricaoCurta')}`}
              rows={3}
              maxLength={400}
              placeholder="Aparece no card e no topo da página do livro."
            />
            <span className="cad_contador">{campos.descricaoCurta.length}/400</span>
            {mensagemErro('descricaoCurta')}
          </div>

          <div className="cad_campo">
            <label htmlFor="campo_descricaoLonga">Descrição completa</label>
            <textarea
              {...propsCampo('descricaoLonga')}
              className={`cad_entrada cad_texto cad_texto_longo${classeCampo('descricaoLonga')}`}
              rows={6}
              maxLength={3000}
              placeholder="Conte mais sobre a obra: enredo, tom, para quem ela é."
            />
            <span className="cad_contador">{campos.descricaoLonga.length}/3000</span>
            {mensagemErro('descricaoLonga')}
          </div>

          <div className="cad_campo">
            <span className="cad_rotulo" id="rotulo_capa">Capa do livro</span>
            <div
              id="campo_capa"
              className={`cad_area${arrastando ? ' cad_area_ativa' : ''}${classeCampo('capa')}`}
              role="button"
              tabIndex={0}
              aria-labelledby="rotulo_capa"
              aria-describedby={mostrar('capa') ? 'erro_capa' : undefined}
              onClick={() => inputArquivo.current?.click()}
              onKeyDown={aoTeclarNaArea}
              onDragEnter={(evento) => { evento.preventDefault(); setArrastando(true); }}
              onDragOver={(evento) => { evento.preventDefault(); evento.dataTransfer.dropEffect = 'copy'; }}
              onDragLeave={aoSairDoArraste}
              onDrop={aoSoltar}
            >
              <input
                ref={inputArquivo}
                className="cad_arquivo"
                type="file"
                accept={TIPOS_ACEITOS.join(',')}
                onChange={aoSelecionar}
                onClick={(evento) => evento.stopPropagation()}
                tabIndex={-1}
                aria-hidden="true"
              />
              {capa && previa ? (
                <div className="cad_arquivo_escolhido">
                  <img src={previa} alt="Pré-visualização da capa" />
                  <div className="cad_arquivo_info">
                    <strong>{capa.name}</strong>
                    <span>{formatarTamanho(capa.size)} · clique ou solte outra imagem para trocar</span>
                  </div>
                  <button
                    type="button"
                    className="cad_remover"
                    onClick={(evento) => { evento.stopPropagation(); removerCapa(); }}
                  >
                    {urlCapaAtual ? 'Manter a atual' : 'Remover'}
                  </button>
                </div>
              ) : urlCapaAtual ? (
                <div className="cad_arquivo_escolhido">
                  <img src={urlCapaAtual} alt="Capa atual do livro" />
                  <div className="cad_arquivo_info">
                    <strong>Capa atual</strong>
                    <span>Clique ou solte uma imagem aqui para trocar a capa</span>
                  </div>
                </div>
              ) : (
                <div className="cad_area_vazia">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
                  </svg>
                  <p>
                    {arrastando ? (
                      <strong>Solte a imagem aqui</strong>
                    ) : (
                      <>Arraste a capa para cá ou <strong>escolha um arquivo</strong></>
                    )}
                  </p>
                  <span>PNG, JPG, WebP ou GIF · até 5 MB</span>
                </div>
              )}
            </div>
            {mensagemErro('capa')}
          </div>

          <button className="cad_botao" type="submit" disabled={enviando}>
            {enviando ? 'Enviando...' : editando ? 'Salvar alterações' : 'Cadastrar livro'}
          </button>
        </form>
      </section>

      <aside className="cad_painel">
        <p className="cad_sobretitulo">Um bom livro é só o começo</p>
        <h2>Cada história começa com uma capa.</h2>
        <p className="cad_apoio">
          Descreva a obra, escolha a imagem que a representa e deixe os leitores
          encontrarem o seu livro no catálogo.
        </p>

        <div className="cad_circulo">
          <img src={previa ?? urlCapaAtual ?? CapaPadrao} alt={previa || urlCapaAtual ? 'Capa do livro' : 'Capa do livro A casa das marés'} />
        </div>

        <div className="cad_painel_rodape">
          <p className="cad_painel_frase">Histórias que ficam com a gente.</p>
          <p className="cad_painel_detalhe">Da nossa mesa de leitura para a sua.</p>
        </div>
      </aside>

      <Modal
        aberto={cadastrado}
        tipo="sucesso"
        mensagem={editando ? 'Livro atualizado com sucesso!' : 'Livro cadastrado com sucesso!'}
        duracao={2000}
        onFechar={() => navigate(editando ? `/DetProdutos/${livroId}` : '/Catalogo')}
      />
    </main>
  );
}
