import { existsSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { alumni } from './alumni';
import { membros } from './membros';

// <-------------------TIPOS------------------->
export type TipoProducao = 'artigo' | 'resumo' | 'apresentacao';

export type SituacaoEditorial =
  | 'publicado'
  | 'aceito'
  | 'aprovado-evento'
  | 'apresentado'
  | 'submetido'
  | 'preprint';

export type LinhaSlug = 'memoria' | 'dor';

export interface Autor {
  nome: string;
  pessoaId?: string;
}

export interface Veiculo {
  tipo: 'revista' | 'evento';
  nome: string;
  sigla?: string;
  edicao?: string;
  local?: string;
  instituicao?: string;
  editora?: string;
  volume?: string;
  numeroArtigo?: string;
}

export interface ResumoAcessivel {
  motivacao: string;
  resultados: string;
  utilidade: string;
  resultadosPreliminares?: boolean;
}

export interface Apresentacao {
  formato: 'banner' | 'slides' | 'oral';
  pdf?: string;
  apresentadoPor?: string[];
  foto?: {
    src: string;
    alt: string;
    legenda: string;
  };
}

export interface Producao {
  id: string;
  tipo: TipoProducao;
  titulo: string;
  tituloTraduzido?: string;
  autores: Autor[];
  ano: number;
  data?: string;
  veiculo: Veiculo;
  situacao: SituacaoEditorial;
  idioma: 'pt-BR' | 'en' | 'es';
  modalidade?: string;
  areaTematica?: string;
  palavrasChave: string[];
  linhas: LinhaSlug[];
  acessoAberto?: boolean;
  destaque?: string;
  premio?: string;
  identificadores?: { doi?: string; isbn?: string; issn?: string };
  links?: { pagina?: string; pdf?: string };
  imagem?: {
    src: string;
    alt: string;
    legenda?: string;
    credito?: string;
    licenca?: { nome: string; url: string };
    tipo: 'banner' | 'capa-slides' | 'resumo-grafico' | 'foto';
    posicao?: string;
  };
  apresentacao?: Apresentacao;
  resumoAcessivel: ResumoAcessivel;
  resumoOriginal?: string;
  citacao?: string;
  noticiaHref?: string;
  relacionados?: string[];
  revisadoPelosAutores: boolean;
}

// <-------------------PRODUÇÕES CADASTRADAS------------------->
export const producoes: Producao[] = [
  {
    id: 'cogcomp2026-revisao-escopo-ccn',
    tipo: 'artigo',
    titulo: 'Understanding Advances in Computational Cognitive Neuroscience Over the Past Ten Years: A Scoping Review',
    tituloTraduzido: 'Compreendendo os avanços da Neurociência Cognitiva Computacional nos últimos dez anos: uma revisão de escopo',
    autores: [
      { nome: 'Tiago Souto Rocha', pessoaId: 'tiago-souto-rocha' },
      { nome: 'Sabrina Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
      { nome: 'Aline Macedo Brito', pessoaId: 'aline-macedo-brito' },
      { nome: 'Thaynara Paiva Barbosa', pessoaId: 'thaynara-paiva' },
      { nome: 'João Pedro Pinheiro Alves', pessoaId: 'joao-pedro-pinheiro-alves' },
      // Marcella Viana da Silva Lins recebe pessoaId quando os dados dela forem cadastrados em alumni.ts
      { nome: 'Marcella Viana da Silva Lins' },
      { nome: 'Edna de Queiroz Maciel', pessoaId: 'edna-de-queiroz-maciel' },
      { nome: 'Lauriston Medeiros Paixão', pessoaId: 'lauriston-medeiros-paixao' },
    ],
    ano: 2026,
    data: '2026-11-10',
    veiculo: {
      tipo: 'revista',
      nome: 'Cognitive Computation',
      editora: 'Springer Nature',
      volume: '18',
      numeroArtigo: '128',
    },
    situacao: 'publicado',
    idioma: 'en',
    modalidade: 'Revisão de escopo',
    palavrasChave: ['Neurociência Cognitiva Computacional', 'Modelos computacionais', 'Revisão de escopo'],
    linhas: [],
    acessoAberto: true,
    destaque: 'Primeira publicação internacional do NeuroComp',
    identificadores: { doi: '10.1007/s12559-026-10658-8' },
    links: {
      pagina: 'https://link.springer.com/article/10.1007/s12559-026-10658-8',
      pdf: 'https://link.springer.com/content/pdf/10.1007/s12559-026-10658-8.pdf',
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/cogcomp2026-revisao-escopo-ccn/resumo_grafico.webp',
      alt: 'Resumo gráfico dos avanços em Neurociência Cognitiva Computacional de 2015 a abril de 2025, com a evolução dos modelos, temas cognitivos e validação das pesquisas.',
      legenda: 'Resumo gráfico do artigo.',
      credito: 'Rocha et al. (2026), Cognitive Computation',
      licenca: { nome: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
      tipo: 'resumo-grafico',
    },
    resumoAcessivel: {
      motivacao: 'Partimos do campo da Neurociência Cognitiva Computacional, que combina modelos computacionais e estudos do cérebro para explicar funções como memória, linguagem e tomada de decisão. Como a área cresceu muito na última década sem um mapeamento sistemático de seus avanços, buscamos reunir esse panorama.',
      resultados: 'Seguindo o método do Joanna Briggs Institute e as diretrizes PRISMA-ScR, de relato para revisões de escopo, analisamos 104 estudos encontrados nas bases PubMed, Embase e IEEE Xplore, plataforma do Institute of Electrical and Electronics Engineers (IEEE). Identificamos que a produção é majoritariamente teórica e se concentra em memória, aprendizagem, linguagem e comunicação e tomada de decisão. Também encontramos uso frequente de redes neurais recorrentes e modelos bayesianos.',
      utilidade: 'Com esse panorama, identificamos lacunas na plausibilidade neurobiológica dos modelos, na integração entre abordagens, na generalização dos resultados e, sobretudo, na pesquisa translacional, que leva os modelos à prática clínica. Também discutimos caminhos futuros, como transformers, modelos de linguagem de grande escala e computação neuromórfica.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2025-mapeando-datasets',
    tipo: 'resumo',
    titulo: 'Mapeando datasets e aplicações da neurociência computacional que utilizam modelos de inteligência artificial',
    autores: [
      { nome: 'Danilo Pedro da Silva Valério', pessoaId: 'danilo-valerio' },
      { nome: 'Georis Samuel Martins Gouveia', pessoaId: 'georis-samuel' },
      { nome: 'Rennan Fernandes da Silva', pessoaId: 'rennan-fernandes' },
      { nome: 'Shara Isabell Alves de Oliveira', pessoaId: 'shara-isabell' },
      { nome: 'Sabrina de Figuerêdo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
    ],
    ano: 2025,
    data: '2025-11-02',
    veiculo: {
      tipo: 'evento',
      nome: '16º Cursos e Conferências em Neurociência e Comportamento',
      sigla: 'CCNeC',
      edicao: '16ª edição',
      local: 'João Pessoa (PB)',
      instituicao: 'UFPB',
    },
    situacao: 'publicado',
    idioma: 'pt-BR',
    modalidade: 'Resumo simples',
    areaTematica: 'Neurociência e tecnologias',
    palavrasChave: ['Neurociência Computacional', 'Dataset', 'Inteligência Artificial'],
    linhas: [],
    identificadores: { isbn: '978-65-272-1811-1' },
    links: {
      pagina: 'https://www.even3.com.br/anais/ccnec2025/1282386-mapeando-datasets-e-aplicacoes-da-neurociencia-computacional-que-utilizam-modelos-de-inteligencia-artificial',
      pdf: 'https://static.even3.com/anais/1282386.pdf',
    },
    apresentacao: { formato: 'slides' },
    resumoAcessivel: {
      motivacao: 'Partimos do crescimento dos registros de atividade cerebral e do uso de inteligência artificial (IA) para analisá-los. Como os conjuntos de dados (datasets) conectam esses registros aos algoritmos, investigamos como a falta de padronização e organização pode prejudicar a qualidade dos modelos.',
      resultados: 'Na fase final da revisão de escopo, mapeamos datasets de neuroimagem, eletroencefalograma (EEG) e biomarcadores, reunindo dados de pessoas saudáveis e de pessoas com comprometimento cognitivo leve, transtorno do déficit de atenção e hiperatividade (TDAH), autismo, esquizofrenia, Alzheimer e Parkinson. Identificamos aplicações de IA que usam esses dados para reconhecer emoções pelo EEG, descobrir padrões de conexão cerebral, acompanhar o envelhecimento e medir a progressão de doenças neurodegenerativas.',
      utilidade: 'Com esse mapeamento, indicamos como um catálogo organizado pode ajudar pesquisadores a escolher os dados adequados para cada pergunta. Também mostramos que essa organização favorece a reprodutibilidade e o uso ético dos dados, além de abrir caminho para modelos mais robustos e personalizados de diagnóstico e tratamento.',
      resultadosPreliminares: true,
    },
    revisadoPelosAutores: false,
  },
];

// <-------------------ORDENAÇÃO E CONTAGENS------------------->
export const producoesOrdenadas = [...producoes].sort((a, b) => {
  const dataA = a.data ?? `${a.ano}-01-01`;
  const dataB = b.data ?? `${b.ano}-01-01`;
  return dataB.localeCompare(dataA) || a.titulo.localeCompare(b.titulo, 'pt-BR');
});

export function contagens() {
  const porTipo: Record<TipoProducao, number> = {
    artigo: 0,
    resumo: 0,
    apresentacao: 0,
  };
  const porAno: Record<number, number> = {};

  for (const producao of producoes) {
    porTipo[producao.tipo] += 1;
    porAno[producao.ano] = (porAno[producao.ano] ?? 0) + 1;
  }

  return {
    total: producoes.length,
    porTipo,
    porAno,
    premios: producoes.filter((producao) => Boolean(producao.premio)).length,
  };
}

// <-------------------RÓTULOS E REFERÊNCIAS------------------->
export function rotuloSituacao(situacao: SituacaoEditorial): string {
  const rotulos: Record<SituacaoEditorial, string> = {
    publicado: 'Publicado',
    aceito: 'Aceito para publicação',
    'aprovado-evento': 'Aprovado · anais em publicação',
    apresentado: 'Apresentado',
    submetido: 'Submetido',
    preprint: 'Preprint',
  };
  return rotulos[situacao];
}

export function rotuloTipo(tipo: TipoProducao): string {
  const rotulos: Record<TipoProducao, string> = {
    artigo: 'Artigo',
    resumo: 'Resumo',
    apresentacao: 'Apresentação',
  };
  return rotulos[tipo];
}

export function rotuloFormato(formato: Apresentacao['formato']): string {
  const rotulos: Record<Apresentacao['formato'], string> = {
    banner: 'Apresentado em banner',
    slides: 'Apresentado em slides',
    oral: 'Apresentação oral',
  };
  return rotulos[formato];
}

function nomeAutorABNT(nome: string): string {
  const partes = nome.trim().split(/\s+/);
  const sobrenome = partes.pop() ?? nome;
  return `${sobrenome.toLocaleUpperCase('pt-BR')}, ${partes.join(' ')}`;
}

export function gerarCitacaoABNT(producao: Producao, dataAcesso = new Date()): string {
  if (producao.citacao) return producao.citacao;

  const autores = producao.autores.length > 3
    ? `${nomeAutorABNT(producao.autores[0].nome)} et al`
    : producao.autores.map((autor) => nomeAutorABNT(autor.nome)).join('; ');

  if (producao.tipo === 'artigo') {
    const volume = producao.veiculo.volume ? `, v. ${producao.veiculo.volume}` : '';
    const numeroArtigo = producao.veiculo.numeroArtigo ? `, art. ${producao.veiculo.numeroArtigo}` : '';
    const doi = producao.identificadores?.doi ? `. DOI: ${producao.identificadores.doi}` : '';
    return `${autores}. ${producao.titulo}. ${producao.veiculo.nome}${volume}${numeroArtigo}, ${producao.ano}${doi}.`;
  }

  const localEditora = [producao.veiculo.local, producao.veiculo.instituicao].filter(Boolean).join(': ');
  const publicacao = localEditora ? `${localEditora}, ${producao.ano}` : `${producao.ano}`;
  const link = producao.links?.pagina
    ? `. Disponível em: ${producao.links.pagina}. Acesso em: ${dataAcesso.toLocaleDateString('pt-BR')}`
    : '';
  return `${autores}. ${producao.titulo}. In: Anais do ${producao.veiculo.nome}. ${publicacao}${link}.`;
}

// <-------------------VALIDAÇÃO DOS DADOS------------------->
function validarArquivoPublico(src: string, campo: string): void {
  if (!src.startsWith('/')) throw new Error(`${campo} deve ser um caminho local iniciado por "/": ${src}`);

  const publicDir = resolve(process.cwd(), 'public');
  const arquivo = resolve(publicDir, `.${src}`);
  if (!arquivo.startsWith(`${publicDir}${sep}`) || !existsSync(arquivo)) {
    throw new Error(`${campo} aponta para um arquivo inexistente em public/: ${src}`);
  }
}

export function validarProducoes(): void {
  const ids = new Set<string>();
  const pessoasConhecidas = new Set([...membros, ...alumni].map((pessoa) => pessoa.id));

  for (const producao of producoes) {
    if (ids.has(producao.id)) throw new Error(`Id de produção duplicado: ${producao.id}`);
    ids.add(producao.id);

    for (const autor of producao.autores) {
      if (autor.pessoaId && !pessoasConhecidas.has(autor.pessoaId)) {
        throw new Error(`Pessoa inexistente no autor "${autor.nome}" da produção "${producao.id}": ${autor.pessoaId}`);
      }
    }

    for (const idRelacionado of producao.relacionados ?? []) {
      if (!producoes.some((item) => item.id === idRelacionado)) {
        throw new Error(`Produção relacionada inexistente em "${producao.id}": ${idRelacionado}`);
      }
    }

    for (const pessoaId of producao.apresentacao?.apresentadoPor ?? []) {
      if (!pessoasConhecidas.has(pessoaId)) {
        throw new Error(`Pessoa inexistente em apresentadoPor da produção "${producao.id}": ${pessoaId}`);
      }
    }

    if (producao.situacao === 'publicado' && !producao.links?.pagina && !producao.identificadores?.doi) {
      throw new Error(`Produção publicada sem página oficial ou DOI: ${producao.id}`);
    }

    if (producao.imagem) validarArquivoPublico(producao.imagem.src, `imagem da produção "${producao.id}"`);
    if (producao.apresentacao?.pdf) validarArquivoPublico(producao.apresentacao.pdf, `PDF da produção "${producao.id}"`);
    if (producao.apresentacao?.foto) {
      validarArquivoPublico(producao.apresentacao.foto.src, `foto da produção "${producao.id}"`);
    }

    for (const campo of ['motivacao', 'resultados', 'utilidade'] as const) {
      if (typeof producao.resumoAcessivel[campo] !== 'string' || !producao.resumoAcessivel[campo].trim()) {
        throw new Error(`Campo resumoAcessivel.${campo} vazio na produção "${producao.id}"`);
      }
    }

    if (producao.imagem?.tipo === 'resumo-grafico' && !producao.imagem.credito) {
      throw new Error(`Resumo gráfico sem crédito na produção "${producao.id}"`);
    }
  }
}
