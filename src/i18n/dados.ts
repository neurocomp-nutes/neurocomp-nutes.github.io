import type { Idioma } from './idiomas';
import { traduzirTermo } from './glossario';
import { linhasPesquisaEn } from './en/linhasPesquisa';
import { producoesEn } from './en/producoes';
import { alumniEn } from './en/alumni';
import { gruposEquipeEn } from './en/equipe';
import type { LinhaPesquisa } from '../data/linhasPesquisa';
import type { Producao } from '../data/producaoCientifica';
import type { ExIntegrante } from '../data/alumni';
import type { Membro, gruposEquipe } from '../data/membros';
import { sobrepor } from './sobrepor';

// <-------------------DADOS NO IDIOMA DA PÁGINA------------------->
// Os arquivos de src/data continuam sendo a fonte em português.
// Estas funções devolvem o mesmo objeto com os textos trocados pela tradução de src/i18n/en.
// Se faltar uma tradução, o build para com uma mensagem indicando onde completá-la.

function faltaTraducao(onde: string, id: string): never {
  throw new Error(`Falta a tradução em inglês de "${id}" em src/i18n/en/${onde}.`);
}

export function linhaNoIdioma(linha: LinhaPesquisa, idioma: Idioma): LinhaPesquisa {
  if (idioma === 'pt-BR') return linha;
  const traducao = linhasPesquisaEn[linha.slug] ?? faltaTraducao('linhasPesquisa.ts', linha.slug);
  return sobrepor(linha, traducao, `src/i18n/en/linhasPesquisa.ts → ${linha.slug}`);
}

export function producaoNoIdioma(producao: Producao, idioma: Idioma): Producao {
  if (idioma === 'pt-BR') return producao;
  const traducao = producoesEn[producao.id] ?? faltaTraducao('producoes.ts', producao.id);

  const exige = <T,>(valor: T | undefined, campo: string): T =>
    valor ?? faltaTraducao('producoes.ts', `${producao.id}.${campo}`);

  return {
    ...producao,
    // Trabalhos escritos em português mostram o título traduzido, com o original logo abaixo.
    titulo: producao.idioma === 'en' ? producao.titulo : exige(traducao.titulo, 'titulo'),
    tituloTraduzido: producao.idioma === 'en' ? undefined : producao.titulo,
    destaque: producao.destaque && exige(traducao.destaque, 'destaque'),
    premio: producao.premio && traduzirTermo(producao.premio, idioma),
    modalidade: producao.modalidade && traduzirTermo(producao.modalidade, idioma),
    areaTematica: producao.areaTematica && traduzirTermo(producao.areaTematica, idioma),
    veiculo: {
      ...producao.veiculo,
      edicao: producao.veiculo.edicao && traduzirTermo(producao.veiculo.edicao, idioma),
    },
    palavrasChave: traducao.palavrasChave.length === producao.palavrasChave.length
      ? traducao.palavrasChave
      : faltaTraducao('producoes.ts', `${producao.id}.palavrasChave (mesmo número de itens do português)`),
    apresentacao: producao.apresentacao && {
      ...producao.apresentacao,
      foto: producao.apresentacao.foto && {
        ...producao.apresentacao.foto,
        ...exige(traducao.fotoApresentacao, 'fotoApresentacao'),
      },
    },
    imagem: producao.imagem && {
      ...producao.imagem,
      alt: exige(traducao.imagem?.alt, 'imagem.alt'),
      legenda: producao.imagem.legenda && exige(traducao.imagem?.legenda, 'imagem.legenda'),
    },
    imagemDestaque: producao.imagemDestaque && {
      ...producao.imagemDestaque,
      alt: exige(traducao.imagemDestaque?.alt, 'imagemDestaque.alt'),
    },
    resumoAcessivel: { ...producao.resumoAcessivel, ...traducao.resumoAcessivel },
  };
}

export function membroNoIdioma<T extends Pick<Membro, 'interesses'>>(membro: T, idioma: Idioma): T {
  if (idioma === 'pt-BR') return membro;
  return { ...membro, interesses: membro.interesses.map((interesse) => traduzirTermo(interesse, idioma)) };
}

export function alumniNoIdioma(pessoa: ExIntegrante, idioma: Idioma): ExIntegrante {
  if (idioma === 'pt-BR') return pessoa;
  const traducao = alumniEn[pessoa.id] ?? faltaTraducao('alumni.ts', pessoa.id);
  if (traducao.contribuicoes.length !== pessoa.contribuicoes.length) {
    throw new Error(`As contribuições de "${pessoa.id}" em src/i18n/en/alumni.ts não correspondem às do português.`);
  }
  return {
    ...pessoa,
    formacaoNaEpoca: traducao.formacaoNaEpoca,
    contribuicoes: pessoa.contribuicoes.map((contribuicao, indice) => {
      const { descricao, textoLink } = traducao.contribuicoes[indice];
      return {
        descricao,
        link: contribuicao.link && {
          ...contribuicao.link,
          texto: textoLink ?? faltaTraducao('alumni.ts', `${pessoa.id}.contribuicoes[${indice}].textoLink`),
        },
      };
    }),
  };
}

export function tituloGrupo(grupo: (typeof gruposEquipe)[number], idioma: Idioma): string {
  return idioma === 'pt-BR' ? grupo.titulo : gruposEquipeEn[grupo.id];
}

// <-------------------CITAÇÃO EM INGLÊS (APA 7)------------------->
// Leitores internacionais esperam o padrão APA. O título fica no idioma original,
// seguido da tradução entre colchetes quando o trabalho não foi escrito em inglês.
const particulas = ['da', 'de', 'do', 'das', 'dos', 'e'];
const meses = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const tipoApresentacaoAPA = { banner: 'Poster presentation', slides: 'Paper presentation', oral: 'Paper presentation' } as const;

function nomeAutorAPA(nome: string): string {
  const partes = nome.trim().split(/\s+/);
  const sobrenome = partes.pop() ?? nome;
  const iniciais = partes
    .filter((parte) => !particulas.includes(parte.toLocaleLowerCase('pt-BR')))
    .map((parte) => `${parte[0].toLocaleUpperCase('pt-BR')}.`)
    .join(' ');
  return iniciais ? `${sobrenome}, ${iniciais}` : sobrenome;
}

function listaAutoresAPA(nomes: string[]): string {
  const formatados = nomes.map(nomeAutorAPA);
  if (formatados.length === 1) return formatados[0];
  return `${formatados.slice(0, -1).join(', ')}, & ${formatados[formatados.length - 1]}`;
}

export function gerarCitacaoAPA(producao: Producao): string {
  const autores = listaAutoresAPA(producao.autores.map((autor) => autor.nome));
  const traducao = producoesEn[producao.id];
  const tituloEn = producao.idioma === 'en' ? '' : ` [${traducao?.titulo ?? faltaTraducao('producoes.ts', `${producao.id}.titulo`)}]`;
  const titulo = `${producao.titulo}${tituloEn}`;

  if (producao.tipo === 'artigo') {
    const volume = producao.veiculo.volume ? `, ${producao.veiculo.volume}` : '';
    const numeroArtigo = producao.veiculo.numeroArtigo ? `, Article ${producao.veiculo.numeroArtigo}` : '';
    const doi = producao.identificadores?.doi ? ` https://doi.org/${producao.identificadores.doi}` : '';
    return `${autores} (${producao.ano}). ${titulo}. ${producao.veiculo.nome}${volume}${numeroArtigo}.${doi}`;
  }

  const [, mes, dia] = (producao.data ?? '').split('-').map(Number);
  const data = mes && dia ? `${producao.ano}, ${meses[mes - 1]} ${dia}` : `${producao.ano}`;
  const formato = producao.apresentacao ? ` [${tipoApresentacaoAPA[producao.apresentacao.formato]}]` : '';
  const local = producao.veiculo.local ? `, ${producao.veiculo.local}, Brazil` : '';
  const link = producao.links?.pagina ? ` ${producao.links.pagina}` : '';
  return `${autores} (${data}). ${titulo}${formato}. ${producao.veiculo.nome}${local}.${link}`;
}
