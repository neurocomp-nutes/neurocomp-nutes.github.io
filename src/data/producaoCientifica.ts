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
  apresentadoPorNome?: string[];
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
  imagemDestaque?: {
    src: string;
    alt: string;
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
      { nome: 'Marcella Viana da Silva Lins', pessoaId: 'marcella-lins' },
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
      src: '/docs/producao_cientifica/2026/cogcomp2026-revisao-escopo-ccn/resumo_grafico.webp',
      alt: 'Resumo gráfico dos avanços em Neurociência Cognitiva Computacional de 2015 a abril de 2025, com a evolução dos modelos, temas cognitivos e validação das pesquisas.',
      legenda: 'Resumo gráfico do artigo.',
      credito: 'Rocha et al. (2026), Cognitive Computation',
      licenca: { nome: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
      tipo: 'resumo-grafico',
    },
    imagemDestaque: {
      src: '/docs/producao_cientifica/2026/cogcomp2026-revisao-escopo-ccn/cover_springer_link.png',
      alt: 'Cabeçalho da página do artigo na Springer Nature Link, com o título, a revista Cognitive Computation e a informação de acesso aberto.',
      tipo: 'foto',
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
    data: '2025-09-19',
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
    apresentacao: {
      formato: 'slides',
      apresentadoPor: ['sabrina-de-figueiredo-souto'],
    },
    resumoAcessivel: {
      motivacao: 'Partimos do crescimento dos registros de atividade cerebral e do uso de inteligência artificial (IA) para analisá-los. Como os conjuntos de dados (datasets) conectam esses registros aos algoritmos, investigamos como a falta de padronização e organização pode prejudicar a qualidade dos modelos.',
      resultados: 'Na fase final da revisão de escopo, mapeamos datasets de neuroimagem, eletroencefalograma (EEG) e biomarcadores, reunindo dados de pessoas saudáveis e de pessoas com comprometimento cognitivo leve, transtorno do déficit de atenção e hiperatividade (TDAH), autismo, esquizofrenia, Alzheimer e Parkinson. Identificamos aplicações de IA que usam esses dados para reconhecer emoções pelo EEG, descobrir padrões de conexão cerebral, acompanhar o envelhecimento e medir a progressão de doenças neurodegenerativas.',
      utilidade: 'Com esse mapeamento, indicamos como um catálogo organizado pode ajudar pesquisadores a escolher os dados adequados para cada pergunta. Também mostramos que essa organização favorece a reprodutibilidade e o uso ético dos dados, além de abrir caminho para modelos mais robustos e personalizados de diagnóstico e tratamento.',
      resultadosPreliminares: true,
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2025-revisao-ncc',
    tipo: 'resumo',
    titulo: 'Compreendendo os avanços na Neurociência Cognitiva Computacional nos últimos 10 anos: uma revisão de escopo',
    autores: [
      { nome: 'Tiago Souto Rocha', pessoaId: 'tiago-souto-rocha' },
      { nome: 'Marcella Viana da Silva Lins', pessoaId: 'marcella-lins' },
      { nome: 'Aline Macedo Brito', pessoaId: 'aline-macedo-brito' },
      { nome: 'Thaynara Paiva Barbosa', pessoaId: 'thaynara-paiva' },
      { nome: 'Edna de Queiroz Maciel', pessoaId: 'edna-de-queiroz-maciel' },
    ],
    ano: 2025,
    data: '2025-09-19',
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
    palavrasChave: ['Inteligência Artificial', 'Neurociência Cognitiva', 'Aprendizado de Máquina', 'Neurociência Computacional'],
    linhas: [],
    identificadores: { isbn: '978-65-272-1811-1' },
    links: {
      pagina: 'https://www.even3.com.br/anais/ccnec2025/1268033-compreendendo-os-avancos-na-neurociencia-cognitiva-computacional-nos-ultimos-10-anos--uma-revisao-de-escopo',
      pdf: '/docs/producao_cientifica/2025/ccnec/resumo_final_ccnec_2025_psicologia.pdf',
    },
    apresentacao: {
      formato: 'slides',
      apresentadoPor: ['tiago-souto-rocha'],
    },
    resumoAcessivel: {
      motivacao: 'Para iniciar a integração entre a neurociência e a computação no estudo da cognição, foi necessário mapear a produção científica da última década. Esse levantamento permitiu identificar os principais avanços e lacunas do campo e definir onde o grupo poderia atuar e contribuir de forma mais relevante.',
      resultados: 'A revisão seguiu as diretrizes PRISMA-ScR e Joanna Briggs Institute e mapeou a produção de 2015 a abril de 2025 nas bases PubMed, Embase e IEEE Xplore. Das publicações identificadas, memória, aprendizagem, linguagem e tomada de decisão concentraram o maior número de estudos. Redes neurais profundas, métodos supervisionados, modelos bayesianos e aprendizado por reforço foram os enfoques predominantes.',
      utilidade: 'O levantamento mostrou a concentração da produção em temas teóricos e apontou lacunas em aplicações clínicas, validações neurobiológicas e integração entre modalidades. Os achados orientam pesquisas futuras sobre áreas cognitivas pouco exploradas e aplicações translacionais da Neurociência Cognitiva Computacional.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2025-avancos-neurociencia-fisioterapia',
    tipo: 'resumo',
    titulo: 'Avanços da Neurociência Computacional na Fisioterapia Neurológica: um protocolo de revisão de escopo',
    autores: [
      { nome: 'Laís Borba do Nascimento', pessoaId: 'lais-borba' },
      { nome: 'Lauriston Medeiros Paixão', pessoaId: 'lauriston-medeiros-paixao' },
      { nome: 'Ingryd Cavalcanti de Lima' },
      { nome: 'João Serpa Dias dos Santos' },
      { nome: 'Luana Grismino Silva' },
    ],
    ano: 2025,
    data: '2025-09-19',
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
    palavrasChave: ['Tecnologias', 'Fisioterapia', 'Reabilitação', 'Neurociência computacional'],
    linhas: [],
    identificadores: { isbn: '978-65-272-1811-1' },
    links: {
      pagina: 'https://www.even3.com.br/anais/ccnec2025/1281499-avancos-da-neurociencia-computacional-na-fisioterapia-neurologica--um-protocolo-de-revisao-de-escopo/',
      pdf: '/docs/producao_cientifica/2025/ccnec/resumo_final_ccnec_2025_fisioterapia.pdf',
    },
    apresentacao: {
      formato: 'slides',
      apresentadoPor: ['lais-borba'],
    },
    resumoAcessivel: {
      motivacao: 'Os avanços das tecnologias aplicadas à reabilitação neurológica contrastam com a escassez de estudos que integrem essas ferramentas da neurociência computacional à prática clínica fisioterapêutica.',
      resultadosPreliminares: true,
      resultados: 'A revisão de escopo registrou 5.788 registros científicos. O protocolo pretende mapear interfaces cérebro-computador, realidade virtual, robótica, sensores vestíveis, neuroimagem funcional e estimulação cerebral não invasiva em populações com condições neurológicas e déficits sensório-motores.',
      utilidade: 'Os resultados fundamentarão a integração de novas tecnologias à fisioterapia neurológica, orientando futuras pesquisas e contribuindo para estratégias de reabilitação mais eficazes, inovadoras e personalizadas.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2025-ncc-teoria-aplicacoes',
    tipo: 'resumo',
    titulo: 'Neurociência Cognitiva Computacional: teoria e aplicações',
    autores: [
      { nome: 'João Pedro Pinheiro Alves', pessoaId: 'joao-pedro-pinheiro-alves' },
      { nome: 'Tiago Souto Rocha', pessoaId: 'tiago-souto-rocha' },
    ],
    ano: 2025,
    data: '2025-09-19',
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
    palavrasChave: ['Neurociência cognitiva', 'Neurociência computacional', 'Modelagem computacional', 'Neuropsicologia'],
    linhas: [],
    identificadores: { isbn: '978-65-272-1811-1' },
    premio: 'Menção honrosa',
    links: {
      pagina: 'https://www.even3.com.br/anais/ccnec2025/1276937-neurociencia-cognitiva-computacional--teoria-e-aplicacoes/',
      pdf: '/docs/producao_cientifica/2025/ccnec/resumo_final_ccnec_2025_joao.pdf',
    },
    apresentacao: {
      formato: 'slides',
      apresentadoPor: ['joao-pedro-pinheiro-alves'],
    },
    resumoAcessivel: {
      motivacao: 'A neurociência cognitiva computacional integra ciência cognitiva, inteligência artificial e neurociência computacional para desenvolver modelos biologicamente plausíveis que expliquem atividade cortical e comportamento humano.',
      resultados: 'A revisão integra teorias e aplicações da neurociência cognitiva computacional em memória, consciência, psicopatologias, esquizofrenia e autismo. Modelos como Adaptive Exponential Integrate-and-fire, Izhikevich e abordagens bayesianas foram associados à explicação de padrões neurais e processos cognitivos.',
      utilidade: 'Os achados indicam que sistemas computacionais biologicamente plausíveis podem integrar dados de diferentes níveis da organização neural e oferecer explicações mais completas sobre cognição humana.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2026-individualizacao-janela-preictal',
    tipo: 'resumo',
    titulo: 'Individualização da janela pré-ictal para predição de crises epilépticas baseada em aprendizado de máquina: estudo de dados em EEG clínico e de dispositivo vestível',
    autores: [
      { nome: 'Danilo Pedro da Silva Valério', pessoaId: 'danilo-valerio' },
      { nome: 'Sabrina de Figueirêdo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
      { nome: 'Lauriston Medeiros Paixão', pessoaId: 'lauriston-medeiros-paixao' },
      { nome: 'Tiago Souto Rocha', pessoaId: 'tiago-souto-rocha' },
      { nome: 'José Alves' },
    ],
    ano: 2026,
    data: '2026-09-16',
    veiculo: {
      tipo: 'evento',
      nome: '17º Cursos e Conferências em Neurociência e Comportamento',
      sigla: 'CCNeC',
      edicao: '17ª edição',
      local: 'João Pessoa (PB)',
      instituicao: 'UFPB',
    },
    situacao: 'aprovado-evento',
    idioma: 'pt-BR',
    modalidade: 'Resumo simples',
    areaTematica: 'Neurociência e novas tecnologias',
    palavrasChave: ['Epilepsia', 'Eletroencefalografia', 'Aprendizado de Máquina', 'Predição de crises', 'Dispositivos vestíveis'],
    linhas: [],
    premio: '1º lugar',
    apresentacao: {
      formato: 'banner',
      pdf: '/docs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_danilo_primeiro_lugar.pdf',
      apresentadoPor: ['danilo-valerio'],
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_danilo_primeiro_lugar.webp',
      alt: 'Banner do trabalho Individualização da janela pré-ictal para predição de crises epilépticas baseada em aprendizado de máquina',
      tipo: 'banner',
    },
    resumoAcessivel: {
      motivacao: 'A duração do período que antecede uma crise epiléptica (pré-ictal) pode variar entre pacientes, o que dificulta adotar uma única janela de tempo. Investigamos retrospectivamente o quanto é possível distinguir, no eletroencefalograma (EEG), esse estado do período entre crises (interictal).',
      resultados: 'Analisamos quatro bases públicas de EEG, com 26 pacientes e 127 crises, usando um classificador Random Forest. Conseguimos estimar a janela individual em 22 dos 26 pacientes, entre 6 e 29 minutos, mas ela não trouxe vantagem consistente em toda a amostra em comparação com janelas fixas. No EEG vestível, a área sob a curva (AUC) média foi de 0,67. Também vimos que protocolos de validação menos rigorosos elevam artificialmente a AUC para perto de 1,00.',
      utilidade: 'O estudo mostra que a separação entre os dois estados depende muito de cada paciente e que a forma de validar o modelo muda bastante o resultado. Isso ajuda a evitar conclusões otimistas demais e indica potencial para investigar configurações com menos eletrodos.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2026-tiago-alzheimer',
    tipo: 'resumo',
    titulo: 'Aprendizado de máquina explicável para detecção da doença de Alzheimer via eletroencefalografia em repouso',
    autores: [
      { nome: 'Tiago Souto Rocha', pessoaId: 'tiago-souto-rocha' },
      { nome: 'Georis Samuel Martins Gouveia', pessoaId: 'georis-samuel' },
      { nome: 'Shara Isabell Alves de Oliveira', pessoaId: 'shara-isabell' },
      { nome: 'Aline Macedo Brito', pessoaId: 'aline-macedo-brito' },
      { nome: 'Sabrina de Figueirêdo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
    ],
    ano: 2026,
    data: '2026-09-17',
    veiculo: {
      tipo: 'evento',
      nome: '17º Cursos e Conferências em Neurociência e Comportamento',
      sigla: 'CCNeC',
      edicao: '17ª edição',
      local: 'João Pessoa (PB)',
      instituicao: 'UFPB',
    },
    situacao: 'aprovado-evento',
    idioma: 'pt-BR',
    modalidade: 'Resumo simples',
    areaTematica: 'Neurociência e novas tecnologias',
    palavrasChave: ['Neurociência', 'Alzheimer', 'Inteligência Artificial', 'Eletroencefalografia'],
    linhas: ['memoria'],
    premio: '2º lugar',
    apresentacao: {
      formato: 'banner',
      pdf: '/docs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_tiago_segundo_lugar.pdf',
      apresentadoPor: ['tiago-souto-rocha'],
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_tiago_segundo_lugar.webp',
      alt: 'Banner do trabalho Aprendizado de máquina explicável para detecção da doença de Alzheimer via eletroencefalografia em repouso',
      tipo: 'banner',
    },
    resumoAcessivel: {
      motivacao: 'Os achados de 2025 apontaram a memória como tema central da neurociência cognitiva computacional, mas também evidenciaram lacunas de aplicação prática e plausibilidade neurobiológica. A pesquisa passou a investigar a detecção aplicada da doença de Alzheimer por modelos transparentes de inteligência artificial.',
      resultados: 'Pacientes com Alzheimer e controles saudáveis foram comparados por sinais de EEG de repouso, marcadores espectrais e classificação com validação por sujeito. O modelo otimizado alcançou capacidade discriminativa de 70 por cento e identificou lentificação cortical, aumento da potência teta e razões entre bandas como principais preditores.',
      utilidade: 'A inteligência artificial explicável permite observar quais biomarcadores orientam a classificação e pode aumentar a confiabilidade biológica de ferramentas clínicas de rastreio da doença de Alzheimer.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2026-hipocampo-mente-preditiva',
    tipo: 'resumo',
    titulo: 'O hipocampo como modulador central na teoria da mente preditiva: uma revisão integrativa',
    autores: [
      { nome: 'Georis Samuel Martins Gouveia', pessoaId: 'georis-samuel' },
      { nome: 'Tiago Souto Rocha', pessoaId: 'tiago-souto-rocha' },
      { nome: 'Aline Macedo Brito', pessoaId: 'aline-macedo-brito' },
      { nome: 'Shara Isabell Alves de Oliveira', pessoaId: 'shara-isabell' },
      { nome: 'Sabrina de Figueiredo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
    ],
    ano: 2026,
    data: '2026-09-17',
    veiculo: {
      tipo: 'evento',
      nome: '17º Cursos e Conferências em Neurociência e Comportamento',
      sigla: 'CCNeC',
      edicao: '17ª edição',
      local: 'João Pessoa (PB)',
      instituicao: 'UFPB',
    },
    situacao: 'aprovado-evento',
    idioma: 'pt-BR',
    modalidade: 'Resumo simples',
    areaTematica: 'Neurociência cognitiva e neuropsicologia',
    palavrasChave: ['Hipocampo', 'Memória episódica', 'Mente preditiva', 'Erro de predição', 'Energia livre'],
    linhas: ['memoria'],
    apresentacao: {
      formato: 'banner',
      pdf: '/docs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_georis.pdf',
      apresentadoPor: ['georis-samuel'],
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_georis.webp',
      alt: 'Banner do trabalho O hipocampo como modulador central na teoria da mente preditiva',
      tipo: 'banner',
    },
    resumoAcessivel: {
      motivacao: 'A revisão anterior sobre mente preditiva foi ampliada para a linha de memória episódica, buscando compreender como o hipocampo integra sinais ascendentes e gera predições descendentes.',
      resultados: 'A revisão integrativa descreveu o papel das regiões CA3 e CA1 na evocação de predições e no processamento de erros de predição. O contexto e a atividade colinérgica modulam o peso do erro e a decisão entre preservar ou atualizar uma representação passada.',
      utilidade: 'Os achados oferecem um modelo unificado da relação entre percepção e memória e indicam como a modulação colinérgica pode orientar novas pesquisas sobre aprendizagem e memória episódica.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2026-biomarcadores-dor-neuropatica',
    tipo: 'resumo',
    titulo: 'Quais biomarcadores de EEG melhor predizem a severidade da dor neuropática? Um estudo comparativo baseado em aprendizado de máquina',
    autores: [
      { nome: 'Rennan Fernandes da Silva', pessoaId: 'rennan-fernandes' },
      { nome: 'Sabrina de Figueiredo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
      { nome: 'Lauriston Medeiros Paixão', pessoaId: 'lauriston-medeiros-paixao' },
      { nome: 'Edna de Queiroz Maciel', pessoaId: 'edna-de-queiroz-maciel' },
    ],
    ano: 2026,
    data: '2026-09-17',
    veiculo: {
      tipo: 'evento',
      nome: '17º Cursos e Conferências em Neurociência e Comportamento',
      sigla: 'CCNeC',
      edicao: '17ª edição',
      local: 'João Pessoa (PB)',
      instituicao: 'UFPB',
    },
    situacao: 'aprovado-evento',
    idioma: 'pt-BR',
    modalidade: 'Resumo simples',
    areaTematica: 'Neurociência e novas tecnologias',
    palavrasChave: ['Eletroencefalografia', 'Dor neuropática crônica', 'Biomarcadores', 'Neurociência computacional'],
    linhas: ['dor'],
    apresentacao: {
      formato: 'banner',
      pdf: '/docs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_rennan.pdf',
      apresentadoPor: ['rennan-fernandes'],
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_rennan.webp',
      alt: 'Banner do trabalho sobre biomarcadores de EEG para predizer a severidade da dor neuropática',
      tipo: 'banner',
    },
    resumoAcessivel: {
      motivacao: 'A dor neuropática é avaliada principalmente pelo relato subjetivo do paciente. Estudos usam biomarcadores distintos com preprocessamentos e equipamentos diferentes, dificultando comparações diretas. A pesquisa reuniu essas medidas em um mesmo pipeline para identificar quais são mais significativas.',
      resultados: 'Comparamos, em condições equivalentes, cinco categorias de biomarcadores e a combinação delas: potência espectral, acoplamento fase-amplitude, assimetria hemisférica, parâmetros de Hjorth e entropia. O acoplamento fase-amplitude teve o melhor desempenho individual (63% de acurácia), seguido pela entropia (51%), enquanto a combinação das medidas ficou em 40%.',
      utilidade: 'O acoplamento fase-amplitude é um biomarcador promissor para a avaliação objetiva da dor neuropática, mas o desempenho ainda é insuficiente para uso clínico. Também mostramos que reunir mais características não garante uma predição melhor.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2026-biomarcadores-processamento-dor',
    tipo: 'resumo',
    titulo: 'Biomarcadores eletrofisiológicos do processamento emocional e cognitivo na dor crônica',
    autores: [
      { nome: 'Thaynara Paiva Barbosa', pessoaId: 'thaynara-paiva' },
      { nome: 'Sabrina de Figueiredo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
      { nome: 'João Lucas Dias Viana' },
      { nome: 'Ana Mércia Alves de Lima' },
      { nome: 'Olivia Macêdo' },
    ],
    ano: 2026,
    data: '2026-09-16',
    veiculo: {
      tipo: 'evento',
      nome: '17º Cursos e Conferências em Neurociência e Comportamento',
      sigla: 'CCNeC',
      edicao: '17ª edição',
      local: 'João Pessoa (PB)',
      instituicao: 'UFPB',
    },
    situacao: 'aprovado-evento',
    idioma: 'pt-BR',
    modalidade: 'Resumo simples',
    areaTematica: 'Neurociência e saúde',
    palavrasChave: ['Dor crônica', 'Eletroencefalografia', 'Biomarcadores', 'Processamento cognitivo', 'Processamento emocional'],
    linhas: ['dor'],
    apresentacao: {
      formato: 'banner',
      pdf: '/docs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_thaynara.pdf',
      apresentadoPor: ['thaynara-paiva'],
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_thaynara.webp',
      alt: 'Banner do trabalho sobre biomarcadores eletrofisiológicos do processamento emocional e cognitivo na dor crônica',
      tipo: 'banner',
    },
    resumoAcessivel: {
      motivacao: 'A dor crônica integra componentes sensoriais, emocionais e cognitivos, mas sua avaliação ainda depende majoritariamente de relatos subjetivos. O trabalho buscou identificar marcadores de EEG associados a essas dimensões.',
      resultados: 'A revisão integrativa incluiu dezesseis estudos. Oscilações teta, alfa, beta e gama, potenciais relacionados a eventos, conectividade funcional e microestados estiveram associados a alterações cognitivas e emocionais. Sexo biológico, ansiedade e duração dos sintomas atuaram como fatores modificadores.',
      utilidade: 'Os biomarcadores derivados do EEG podem caracterizar objetivamente dimensões emocionais e cognitivas da dor crônica, mas requerem maior padronização antes de uso clínico.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2026-biomarcadores-alzheimer-categorias',
    tipo: 'resumo',
    titulo: 'Além da potência espectral: um estudo comparativo de categorias de biomarcadores de eletroencefalograma usando aprendizado de máquina para rastreio da doença de Alzheimer',
    autores: [
      { nome: 'Shara Isabell Alves de Oliveira', pessoaId: 'shara-isabell' },
      { nome: 'Sabrina de Figueiredo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
      { nome: 'Tiago Souto Rocha', pessoaId: 'tiago-souto-rocha' },
      { nome: 'Georis Samuel Martins Gouveia', pessoaId: 'georis-samuel' },
      { nome: 'Lauriston Medeiros Paixão', pessoaId: 'lauriston-medeiros-paixao' },
    ],
    ano: 2026,
    data: '2026-09-17',
    veiculo: {
      tipo: 'evento',
      nome: '17º Cursos e Conferências em Neurociência e Comportamento',
      sigla: 'CCNeC',
      edicao: '17ª edição',
      local: 'João Pessoa (PB)',
      instituicao: 'UFPB',
    },
    situacao: 'aprovado-evento',
    idioma: 'pt-BR',
    modalidade: 'Resumo simples',
    areaTematica: 'Neurociência e novas tecnologias',
    palavrasChave: ['Biomarcadores', 'Eletroencefalograma', 'Neurociência computacional', 'Aprendizado de máquina', 'Doença de Alzheimer'],
    linhas: ['memoria'],
    apresentacao: {
      formato: 'banner',
      pdf: '/docs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_shara.pdf',
      apresentadoPor: ['shara-isabell'],
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_shara.webp',
      alt: 'Banner do trabalho comparativo de biomarcadores de EEG no rastreio da doença de Alzheimer',
      tipo: 'banner',
    },
    resumoAcessivel: {
      motivacao: 'A maioria dos estudos compara classificadores com metodologias divergentes e poucos esclarecem quais biomarcadores fisiológicos oferecem maior capacidade discriminativa sob condições experimentais equivalentes.',
      resultados: 'Atributos de potência espectral, lentificação, complexidade, conectividade, sincronização e informação mútua foram avaliados em 65 participantes. Conectividade e complexidade atingiram os melhores desempenhos individuais, ambas com 75 por cento de acurácia. A assinatura multivariada alcançou 81 por cento.',
      utilidade: 'Os resultados mostram que biomarcadores de conectividade e dinâmica não linear podem ser mais informativos que medidas tradicionais de lentificação e que uma análise integrada do cérebro oferece maior capacidade discriminativa.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2026-tavns-dor-cronica',
    tipo: 'resumo',
    titulo: 'Protocolos de estimulação transcutânea auricular do nervo vago (taVNS) para dor crônica: uma revisão integrativa',
    autores: [
      { nome: 'Laís Borba do Nascimento', pessoaId: 'lais-borba' },
      { nome: 'Edna Maciel de Queiroz', pessoaId: 'edna-de-queiroz-maciel' },
      { nome: 'Lauriston Medeiros Paixão', pessoaId: 'lauriston-medeiros-paixao' },
      { nome: 'Isabelle Albuquerque' },
      { nome: 'Sabrina de Figueiredo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
    ],
    ano: 2026,
    data: '2026-09-16',
    veiculo: {
      tipo: 'evento',
      nome: '17º Cursos e Conferências em Neurociência e Comportamento',
      sigla: 'CCNeC',
      edicao: '17ª edição',
      local: 'João Pessoa (PB)',
      instituicao: 'UFPB',
    },
    situacao: 'aprovado-evento',
    idioma: 'pt-BR',
    modalidade: 'Resumo simples',
    areaTematica: 'Intervenções em neurociência clínica',
    palavrasChave: ['Neuromodulação', 'ENV', 'Dor', 'taVNS'],
    linhas: ['dor'],
    apresentacao: {
      formato: 'banner',
      pdf: '/docs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_lais.pdf',
      apresentadoPor: ['lais-borba'],
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_lais.webp',
      alt: 'Banner do trabalho sobre protocolos de estimulação transcutânea auricular do nervo vago para dor crônica',
      tipo: 'banner',
    },
    resumoAcessivel: {
      motivacao: 'Foi necessário compreender como a estimulação transcutânea auricular do nervo vago tem sido aplicada no tratamento da dor crônica, considerando a diversidade dos parâmetros de estimulação.',
      resultados: 'A revisão integrou 24 estudos com adultos submetidos à taVNS. Foram observados protocolos variados de frequência, largura de pulso, ciclo ligado/desligado, duração e frequência das sessões. O alvo mais comum foi a concha auricular e os eventos adversos foram predominantemente leves.',
      utilidade: 'Os achados orientam futuras pesquisas e a escolha de parâmetros de estimulação, mas a heterogeneidade impede a identificação de um protocolo clínico único e ideal.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2026-hipervigilancia-dor',
    tipo: 'resumo',
    titulo: 'Hipervigilância e funções cognitivas em adultos com dor crônica: uma revisão integrativa',
    autores: [
      { nome: 'Ana Mércia Alves de Lima' },
      { nome: 'Olivia Maisa Macêdo' },
      { nome: 'Thaynara Paiva Barbosa', pessoaId: 'thaynara-paiva' },
      { nome: 'Sabrina de Figueiredo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
      { nome: 'João Lucas Dias Viana' },
    ],
    ano: 2026,
    data: '2026-09-16',
    veiculo: {
      tipo: 'evento',
      nome: '17º Cursos e Conferências em Neurociência e Comportamento',
      sigla: 'CCNeC',
      edicao: '17ª edição',
      local: 'João Pessoa (PB)',
      instituicao: 'UFPB',
    },
    situacao: 'aprovado-evento',
    idioma: 'pt-BR',
    modalidade: 'Resumo simples',
    areaTematica: 'Neurociência cognitiva e neuropsicologia',
    palavrasChave: ['Dor crônica', 'Hipervigilância', 'Funções cognitivas', 'Neuropsicologia'],
    linhas: ['dor'],
    apresentacao: {
      formato: 'banner',
      pdf: '/docs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_ana-mercia.pdf',
      apresentadoPorNome: ['Ana Mércia Alves de Lima'],
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_ana-mercia.webp',
      alt: 'Banner do trabalho sobre hipervigilância e funções cognitivas em adultos com dor crônica',
      tipo: 'banner',
    },
    resumoAcessivel: {
      motivacao: 'A experiência com pessoas que convivem com disfunção temporomandibular e dor orofacial despertou o interesse pela avaliação psicológica e pela relação entre hipervigilância, dor crônica e funções cognitivas.',
      resultados: 'A revisão integrativa incluiu oito estudos publicados entre 2021 e 2026. Todos avaliaram hipervigilância pelo Pain Vigilance and Awareness Questionnaire. Níveis mais elevados estiveram associados a alterações em atenção, memória e funções executivas.',
      utilidade: 'Os achados reforçam que a hipervigilância pode afetar componentes cognitivos da experiência da dor e evidenciam a necessidade de integrar medidas psicológicas, desempenho cognitivo e marcadores neurofisiológicos.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2026-sono-depressao-cognicao',
    tipo: 'resumo',
    titulo: 'Sono, sintomas depressivos e desempenho cognitivo em idosos: uma possível via de mediação',
    autores: [
      { nome: 'Aline Macedo Brito', pessoaId: 'aline-macedo-brito' },
      { nome: 'Tiago Souto Rocha', pessoaId: 'tiago-souto-rocha' },
      { nome: 'João Pedro Pinheiro Alves', pessoaId: 'joao-pedro-pinheiro-alves' },
      { nome: 'Sabrina de Figueiredo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
      { nome: 'Alanny Santana' },
    ],
    ano: 2026,
    data: '2026-09-16',
    veiculo: {
      tipo: 'evento',
      nome: '17º Cursos e Conferências em Neurociência e Comportamento',
      sigla: 'CCNeC',
      edicao: '17ª edição',
      local: 'João Pessoa (PB)',
      instituicao: 'UFPB',
    },
    situacao: 'aprovado-evento',
    idioma: 'pt-BR',
    modalidade: 'Resumo simples',
    areaTematica: 'Neurociência cognitiva e neuropsicologia',
    palavrasChave: ['Sono', 'Sintomas depressivos', 'Desempenho cognitivo', 'Idosos'],
    linhas: ['memoria'],
    premio: 'Menção honrosa',
    apresentacao: {
      formato: 'banner',
      pdf: '/docs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_aline_mencao_honrosa.pdf',
      apresentadoPor: ['aline-macedo-brito'],
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_aline_mencao_honrosa.webp',
      alt: 'Banner do trabalho sobre sono, sintomas depressivos e desempenho cognitivo em idosos',
      tipo: 'banner',
    },
    resumoAcessivel: {
      motivacao: 'O sono e a saúde mental mudam com o envelhecimento e podem se relacionar com o declínio cognitivo. Investigamos se a eficiência do sono e os sintomas depressivos estão associados ao desempenho cognitivo em idosos.',
      resultados: 'Fizemos uma análise secundária do banco público RESILIENT, com amostras de 54 a 69 pessoas com 60 anos ou mais. Sono e cognição não se associaram diretamente (ρ = 0,12; p = 0,19), mas os sintomas depressivos se associaram tanto ao sono (ρ = -0,28; p = 0,01) quanto à cognição (ρ = -0,33; p = 0,007): sono menos eficiente acompanhou mais sintomas, e mais sintomas acompanharam pior desempenho. Isso sugere uma possível associação indireta, que ainda precisa ser confirmada.',
      utilidade: 'Os sintomas depressivos podem ser um alvo relevante para a prevenção precoce do declínio cognitivo. Como o estudo é transversal, ele não demonstra relação de causa, e serão necessários estudos longitudinais e com amostras maiores.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'ccnec2026-eeg-alzheimer-ccl',
    tipo: 'resumo',
    titulo: 'O eletroencefalograma na detecção da doença de Alzheimer e do comprometimento cognitivo leve: uma revisão integrativa',
    autores: [
      { nome: 'João Pedro Pinheiro Alves', pessoaId: 'joao-pedro-pinheiro-alves' },
      { nome: 'Tiago Souto Rocha', pessoaId: 'tiago-souto-rocha' },
      { nome: 'Shara Isabell Alves de Oliveira', pessoaId: 'shara-isabell' },
      { nome: 'Aline Macedo Brito', pessoaId: 'aline-macedo-brito' },
      { nome: 'Sabrina de Figueiredo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
    ],
    ano: 2026,
    data: '2026-09-17',
    veiculo: {
      tipo: 'evento',
      nome: '17º Cursos e Conferências em Neurociência e Comportamento',
      sigla: 'CCNeC',
      edicao: '17ª edição',
      local: 'João Pessoa (PB)',
      instituicao: 'UFPB',
    },
    situacao: 'aprovado-evento',
    idioma: 'pt-BR',
    modalidade: 'Resumo simples',
    areaTematica: 'Neurociência cognitiva e neuropsicologia',
    palavrasChave: ['Eletroencefalograma', 'Doença de Alzheimer', 'Comprometimento cognitivo leve', 'EEG', 'Revisão integrativa'],
    linhas: ['memoria'],
    apresentacao: {
      formato: 'banner',
      pdf: '/docs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_joao.pdf',
      apresentadoPor: ['joao-pedro-pinheiro-alves'],
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/resumos-banners/ccnec/banner_ccnec_2026_joao.webp',
      alt: 'Banner do trabalho sobre o eletroencefalograma na detecção da doença de Alzheimer e do comprometimento cognitivo leve',
      tipo: 'banner',
    },
    resumoAcessivel: {
      motivacao: 'A doença de Alzheimer e o comprometimento cognitivo leve demandam estratégias de detecção precoces e acessíveis. O EEG foi investigado como ferramenta potencial, mas a heterogeneidade metodológica limita comparações entre estudos.',
      resultados: 'A revisão mapeou aquisição, pré-processamento, parâmetros espectrais e conectividade. EEG em repouso, análise espectral e triagem cognitiva discriminaram controles, comprometimento cognitivo leve e Alzheimer, com lentificação em teta entre os marcadores mais precoces.',
      utilidade: 'Os achados apontam a necessidade de padronização dos protocolos de EEG para ampliar a reprodutibilidade e viabilizar aplicação clínica na detecção precoce da doença de Alzheimer e do comprometimento cognitivo leve.',
    },
    revisadoPelosAutores: false,
  },
  {
    id: 'simp-fibrorologia2026-tavns-fibromialgia',
    tipo: 'apresentacao',
    titulo: 'Protocolos de estimulação transcutânea do nervo vago auricular (taVNS) na fibromialgia: parâmetros e desfechos clínicos',
    autores: [
      { nome: 'Laís Borba do Nascimento', pessoaId: 'lais-borba' },
      { nome: 'Thaynara Paiva Barbosa', pessoaId: 'thaynara-paiva' },
      { nome: 'Edna Maciel de Queiroz', pessoaId: 'edna-de-queiroz-maciel' },
      { nome: 'Lauriston Medeiros Paixão', pessoaId: 'lauriston-medeiros-paixao' },
      { nome: 'Sabrina de Figueiredo Souto', pessoaId: 'sabrina-de-figueiredo-souto' },
    ],
    ano: 2026,
    data: '2026-11-27',
    veiculo: {
      tipo: 'evento',
      nome: 'I Simpósio de Fisioterapia em Reumatologia da Paraíba',
      local: 'Campina Grande (PB)',
      instituicao: 'UEPB',
    },
    situacao: 'apresentado',
    idioma: 'pt-BR',
    modalidade: 'Banner',
    areaTematica: 'Dor; Reumatologia',
    palavrasChave: ['Fibromialgia', 'Estimulação do nervo vago', 'Neuromodulação'],
    linhas: ['dor'],
    apresentacao: {
      formato: 'banner',
      pdf: '/docs/producao_cientifica/2026/resumos-banners/banner_simposio_fisioterapia_reumatologia_lais.pdf',
      apresentadoPor: ['lais-borba'],
    },
    imagem: {
      src: '/imgs/producao_cientifica/2026/resumos-banners/banner_simposio_fisioterapia_reumatologia_lais.webp',
      alt: 'Banner do trabalho sobre protocolos de taVNS na fibromialgia',
      tipo: 'banner',
    },
    resumoAcessivel: {
      motivacao: 'A fibromialgia é uma condição de sensibilização central com resposta limitada às terapias convencionais. A taVNS foi investigada como alternativa complementar diante da falta de padronização dos protocolos.',
      resultados: 'Incluímos 8 estudos, em sua maioria ensaios piloto ou randomizados de pequeno porte, com protocolos heterogêneos. As frequências relatadas foram de 10 a 25 Hz, as larguras de pulso de menos de 250 a 500 microssegundos e as sessões de 15 a 30 minutos, com 5 a 20 sessões ao longo de 1 a 4 semanas. Observamos redução da dor e melhora do impacto da fibromialgia, do sono e da catastrofização (esta última associada à educação em dor), enquanto os resultados sobre o sistema nervoso autônomo foram inconsistentes.',
      utilidade: 'Os resultados indicam sinais promissores da taVNS na fibromialgia, mas a heterogeneidade dos protocolos e a limitação das amostras reforçam a necessidade de padronização e ensaios controlados.',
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
  if (!producao.links?.pagina) {
    return `${autores}. ${producao.titulo}. Trabalho apresentado no ${producao.veiculo.nome}, ${publicacao}.`;
  }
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
    if (producao.imagemDestaque) validarArquivoPublico(producao.imagemDestaque.src, `imagem de destaque da produção "${producao.id}"`);
    if (producao.apresentacao?.pdf) validarArquivoPublico(producao.apresentacao.pdf, `PDF da produção "${producao.id}"`);
    if (producao.links?.pdf?.startsWith('/')) validarArquivoPublico(producao.links.pdf, `PDF do link oficial da produção "${producao.id}"`);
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
