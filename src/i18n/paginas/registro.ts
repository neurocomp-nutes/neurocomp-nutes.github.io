import type { Idioma } from '../idiomas';

// <-------------------TEXTOS DA NOTÍCIA "NEUROSEIZURE-EEG RECEBE REGISTRO NO INPI"------------------->
// A notícia abre como pop-up: a estrutura fica em src/components/NoticiaRegistroSoftware.astro.
// Fonte: postagem do @neuro_comp no Instagram (21/11/2026).
// Na equipe, "pessoaId" liga a pessoa ao cartão da equipe (src/data/membros.ts); sem ele, aparecem as iniciais.

const ptBR = {
  fechar: 'Fechar notícia',
  titulo: 'NeuroSeizure-EEG recebe registro no INPI',
  subtitulo: 'Software do NeuroComp para a predição de crises epilépticas a partir do EEG agora é um programa de computador registrado.',
  resumo: 'A Coordenadoria de Inovação Tecnológica (INOVATEC) da UEPB recebeu do Instituto Nacional da Propriedade Industrial (INPI) o registro do programa NeuroSeizure-EEG. O software nasceu das pesquisas do NeuroComp no NUTES/UEPB e é fruto do trabalho de conclusão de curso de Danilo Valério.',
  imagemAlt: 'Arte do NeuroComp com o título “NeuroSeizure-EEG: Registro de Software concedido pelo INPI” e o certificado de registro de programa de computador emitido pelo INPI',
  ampliarImagem: 'Abrir a imagem em tamanho original (nova aba)',
  registro: {
    rotulo: 'Registro no INPI',
    numero: 'BR 51 2026 008531 4',
    tipo: 'Programa de computador',
    // Dados do certificado de registro (imagem da capa).
    tituloCompleto: 'NeuroSeizure-EEG – Software de Análise de Período Pré-ictal para Predição de Crises Epilépticas através de Eletroencefalograma',
    publicacao: 'Publicado em 18/08/2026 · válido por 50 anos',
  },
  funcionamento: {
    etiqueta: 'Como funciona',
    titulo: 'Da atividade cerebral à predição de crises',
    intro: 'O NeuroSeizure-EEG analisa a atividade elétrica do cérebro registrada por um eletroencefalograma (EEG) vestível e usa modelos de inteligência artificial para identificar padrões que podem anteceder as crises epilépticas: o chamado período pré-ictal.',
    etapas: [
      { titulo: 'EEG vestível', texto: 'Registro da atividade elétrica do cérebro por um dispositivo de EEG vestível.' },
      { titulo: 'Processamento de sinais', texto: 'Os sinais passam por etapas de processamento que preparam os dados para a análise.' },
      { titulo: 'Inteligência artificial', texto: 'Modelos de IA buscam padrões pré-ictais para prever a ocorrência de uma crise.' },
    ],
    fecho: 'O programa foi avaliado em diferentes bases de dados públicas e apoia estudos científicos em neurociência e saúde mental.',
  },
  equipe: {
    etiqueta: 'Quem desenvolveu',
    titulo: 'Equipe do projeto',
    pessoas: [
      { nome: 'Danilo Valério', papel: 'Autor (TCC)', pessoaId: 'danilo-valerio' },
      { nome: 'Sabrina Souto', papel: 'Coordenação', pessoaId: 'sabrina-de-figueiredo-souto' },
      { nome: 'Lauriston Paixão', papel: 'Pesquisador', pessoaId: 'lauriston-medeiros-paixao' },
      { nome: 'Tiago Souto Rocha', papel: 'Pesquisador', pessoaId: 'tiago-souto-rocha' },
      { nome: 'José Alves', papel: 'Pesquisador' },
      { nome: 'Kézia Dantas', papel: 'Pesquisadora' },
    ],
    verPerfil: (nome: string) => `Ver o perfil de ${nome} na equipe`,
  },
  relacionada: {
    etiqueta: 'Pesquisa relacionada',
    texto: 'Conheça também o estudo do grupo sobre a individualização da janela pré-ictal para predição de crises epilépticas, 1º lugar no 17º CCNeC.',
    link: 'Ver o trabalho',
  },
  fechamento: 'Parabéns ao Danilo Valério e a todos os envolvidos! O registro é mais uma conquista que fortalece a inovação científica e tecnológica no NeuroComp e na UEPB. 🧠💙',
  instagram: {
    etiqueta: 'Compartilhe',
    titulo: 'Veja no Instagram',
    descricao: 'A conquista foi anunciada no perfil do NeuroComp. Curta, comente e compartilhe com quem se interessa por neurociência e inovação em saúde!',
    conta: 'neuro_comp',
    nomeConta: 'NeuroComp · NUTES/UEPB',
    arteEtiqueta: 'Registro de software · INPI',
    legenda: 'NeuroSeizure-EEG recebe registro de programa de computador no INPI. Parabéns, Danilo Valério e equipe! 🧠💙',
    acessar: 'Ver postagem no Instagram',
    novaAba: '(abre em nova aba)',
  },
};

type ConteudoRegistro = typeof ptBR;

const en: ConteudoRegistro = {
  fechar: 'Close story',
  titulo: 'NeuroSeizure-EEG is registered with INPI',
  subtitulo: 'NeuroComp’s software for predicting epileptic seizures from EEG is now a registered computer program.',
  resumo: 'UEPB’s Technological Innovation Office (INOVATEC) received the registration of the NeuroSeizure-EEG program from Brazil’s National Institute of Industrial Property (INPI). The software grew out of NeuroComp’s research at NUTES/UEPB and is the result of Danilo Valério’s undergraduate thesis.',
  imagemAlt: 'NeuroComp artwork titled “NeuroSeizure-EEG: Software registration granted by INPI”, showing the computer program registration certificate issued by INPI',
  ampliarImagem: 'Open the full-size image (new tab)',
  registro: {
    rotulo: 'INPI registration',
    numero: 'BR 51 2026 008531 4',
    tipo: 'Computer program',
    // O título oficial do registro fica em português.
    tituloCompleto: 'NeuroSeizure-EEG – Software de Análise de Período Pré-ictal para Predição de Crises Epilépticas através de Eletroencefalograma',
    publicacao: 'Published on August 18, 2026 · valid for 50 years',
  },
  funcionamento: {
    etiqueta: 'How it works',
    titulo: 'From brain activity to seizure prediction',
    intro: 'NeuroSeizure-EEG analyzes the brain’s electrical activity recorded by a wearable electroencephalogram (EEG) and uses artificial intelligence models to identify patterns that may precede epileptic seizures, known as the pre-ictal period.',
    etapas: [
      { titulo: 'Wearable EEG', texto: 'The brain’s electrical activity is recorded by a wearable EEG device.' },
      { titulo: 'Signal processing', texto: 'The signals go through processing steps that prepare the data for analysis.' },
      { titulo: 'Artificial intelligence', texto: 'AI models look for pre-ictal patterns to predict when a seizure may occur.' },
    ],
    fecho: 'The program was evaluated on several public datasets and supports scientific studies in neuroscience and mental health.',
  },
  equipe: {
    etiqueta: 'Who built it',
    titulo: 'Project team',
    pessoas: [
      { nome: 'Danilo Valério', papel: 'Author (thesis)', pessoaId: 'danilo-valerio' },
      { nome: 'Sabrina Souto', papel: 'Coordinator', pessoaId: 'sabrina-de-figueiredo-souto' },
      { nome: 'Lauriston Paixão', papel: 'Researcher', pessoaId: 'lauriston-medeiros-paixao' },
      { nome: 'Tiago Souto Rocha', papel: 'Researcher', pessoaId: 'tiago-souto-rocha' },
      { nome: 'José Alves', papel: 'Researcher' },
      { nome: 'Kézia Dantas', papel: 'Researcher' },
    ],
    verPerfil: (nome: string) => `View ${nome}’s team profile`,
  },
  relacionada: {
    etiqueta: 'Related research',
    texto: 'See also the group’s study on individualizing the pre-ictal window for epileptic seizure prediction, which won 1st place at the 17th CCNeC.',
    link: 'View the work',
  },
  fechamento: 'Congratulations to Danilo Valério and everyone involved! This registration is another achievement that strengthens scientific and technological innovation at NeuroComp and UEPB. 🧠💙',
  instagram: {
    etiqueta: 'Share',
    titulo: 'See it on Instagram',
    descricao: 'The achievement was announced on NeuroComp’s profile. Like, comment, and share it with anyone interested in neuroscience and health innovation!',
    conta: 'neuro_comp',
    nomeConta: 'NeuroComp · NUTES/UEPB',
    arteEtiqueta: 'Software registration · INPI',
    legenda: 'NeuroSeizure-EEG is registered as a computer program with INPI. Congratulations, Danilo Valério and team! 🧠💙',
    acessar: 'View the post on Instagram',
    novaAba: '(opens in a new tab)',
  },
};

export const conteudoRegistro: Record<Idioma, ConteudoRegistro> = { 'pt-BR': ptBR, en };
