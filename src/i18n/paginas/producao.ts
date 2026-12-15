import type { Idioma } from '../idiomas';
import type { Apresentacao } from '../../data/producaoCientifica';

// <-------------------TEXTOS DA PÁGINA DE PRODUÇÃO CIENTÍFICA------------------->
// Rótulos fixos da página. Os trabalhos vêm de src/data/producaoCientifica.ts
// (português) e src/i18n/en/producoes.ts (inglês).

const ptBR = {
  tituloPagina: 'Produção científica | NeuroComp',
  descricao: 'Artigos, resumos e apresentações do grupo NeuroComp, com contexto acessível, autoria e links para as fontes oficiais.',
  voltar: '← Voltar para o início',
  etiqueta: 'NeuroComp · Pesquisa',
  titulo: 'Produção científica',
  introducao: 'Conheça os trabalhos do NeuroComp, o contexto que motivou cada pesquisa, seus resultados e como eles podem ser úteis.',
  contagem: 'Contagem da produção científica',
  artigos: 'Artigos',
  resumos: 'Resumos em eventos',
  apresentacoes: 'Apresentações',
  premios: 'Prêmios',
  nestaPagina: 'Nesta página',
  navDestaque: 'Destaque',
  navCCNeC: 'Resumos no CCNeC',
  navOutros: 'Outros eventos',
  destaque: { etiqueta: 'Destaque', titulo: 'Nossa primeira publicação internacional' },
  ccnec: {
    etiqueta: 'Trabalhos em eventos',
    titulo: 'Resumos no CCNeC',
    descricao: 'Resumos apresentados nas edições do evento Cursos e Conferências em Neurociência e Comportamento.',
    // {visiveis} e {total} são trocados pelos números quando o visitante usa os filtros.
    contador: 'Mostrando {visiveis} de {total} trabalhos',
    edicao: (numero: number, ano: number) => `${numero}º CCNeC · ${ano}`,
    formatos: {
      banner: 'Apresentados em banner',
      slides: 'Apresentados em slides',
      oral: 'Apresentação oral',
    } satisfies Record<Apresentacao['formato'], string>,
    anaisEmPublicacao: ' · anais em publicação',
    premiados: (quantidade: number) => ` · ${quantidade} ${quantidade === 1 ? 'trabalho premiado' : 'trabalhos premiados'}`,
    noticiaPremiacao: 'Leia a notícia da premiação',
    verAnais: 'Ver anais completos',
    semFichas: 'As fichas dos trabalhos desta edição ainda não foram cadastradas.',
    nenhumResultado: 'Nenhum trabalho encontrado com esses filtros.',
  },
  outros: {
    etiqueta: 'Além do CCNeC',
    titulo: 'Outros eventos',
    vazio: 'Apresentações de outros eventos serão incluídas quando as fichas forem cadastradas.',
  },
};

type ConteudoProducao = typeof ptBR;

const ordinalEn = (numero: number) => {
  const resto100 = numero % 100;
  if (resto100 >= 11 && resto100 <= 13) return `${numero}th`;
  return `${numero}${({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[numero % 10] ?? 'th'}`;
};

const en: ConteudoProducao = {
  tituloPagina: 'Publications | NeuroComp',
  descricao: 'Articles, abstracts, and presentations by the NeuroComp group, with accessible context, authorship, and links to official sources.',
  voltar: '← Back to home',
  etiqueta: 'NeuroComp · Research',
  titulo: 'Publications',
  introducao: 'Explore NeuroComp’s work: the context behind each study, its results, and how they can be useful.',
  contagem: 'Publication counts',
  artigos: 'Articles',
  resumos: 'Conference abstracts',
  apresentacoes: 'Presentations',
  premios: 'Awards',
  nestaPagina: 'On this page',
  navDestaque: 'Featured',
  navCCNeC: 'CCNeC abstracts',
  navOutros: 'Other events',
  destaque: { etiqueta: 'Featured', titulo: 'Our first international publication' },
  ccnec: {
    etiqueta: 'Conference work',
    titulo: 'CCNeC abstracts',
    descricao: 'Abstracts presented at the Cursos e Conferências em Neurociência e Comportamento (CCNeC), a neuroscience and behavior conference held in Brazil.',
    contador: 'Showing {visiveis} of {total} works',
    edicao: (numero, ano) => `${ordinalEn(numero)} CCNeC · ${ano}`,
    formatos: {
      banner: 'Presented as posters',
      slides: 'Presented as slides',
      oral: 'Oral presentations',
    },
    anaisEmPublicacao: ' · proceedings in press',
    premiados: (quantidade) => ` · ${quantidade} ${quantidade === 1 ? 'award-winning work' : 'award-winning works'}`,
    noticiaPremiacao: 'Read the story about the awards',
    verAnais: 'View full proceedings (in Portuguese)',
    semFichas: 'The entries for this edition have not been added yet.',
    nenhumResultado: 'No works match these filters.',
  },
  outros: {
    etiqueta: 'Beyond CCNeC',
    titulo: 'Other events',
    vazio: 'Presentations from other events will be added once their entries are ready.',
  },
};

export const conteudoProducao: Record<Idioma, ConteudoProducao> = { 'pt-BR': ptBR, en };
