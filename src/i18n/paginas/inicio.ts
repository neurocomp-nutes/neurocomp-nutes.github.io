import type { Idioma } from '../idiomas';

// <-------------------TEXTOS DA PÁGINA INICIAL------------------->
// A estrutura e o visual ficam em src/components/paginas/PaginaInicial.astro.
// Aqui ficam só os textos, um bloco por idioma, com as mesmas chaves.
// Links internos são escritos em português ("/producao-cientifica/"): a página os converte
// para a versão em inglês quando ela existir.

// Trecho de parágrafo; "forte" deixa o trecho em negrito (<strong>).
type Trecho = { texto: string; forte?: boolean };

interface Noticia {
  // "publicacao-destaque" usa a imagem da produção marcada como destaque em src/data/producaoCientifica.ts.
  id?: 'publicacao-destaque';
  imagem: string;
  alt: string;
  // Parte da imagem que fica visível no recorte do card (object-position). Padrão: centro.
  posicaoImagem?: string;
  categoria: string;
  titulo: string;
  descricao: string;
  hashtags?: string;
  href?: string;
  // Id do pop-up (dialog) que o link abre na página inicial.
  modal?: string;
  emBreve?: boolean;
}

const ptBR = {
  capa: {
    logoAlt: 'Símbolo do NeuroComp',
    descricao: 'Grupo de Pesquisa em Neurociência Computacional afiliado ao NUTES | UEPB.',
    botaoPesquisas: 'Conheça nossas pesquisas',
    botaoEquipe: 'Nossa equipe',
  },
  noticias: {
    titulo: 'Notícias do laboratório',
    etiqueta: 'Acompanhe o NeuroComp',
    etiquetaDestaques: 'Em destaque',
    tituloDestaques: 'Ciência em movimento',
    navegacaoDestaques: 'Navegação dos destaques',
    destaqueAnterior: 'Destaque anterior',
    proximoDestaque: 'Próximo destaque',
    imagensDestaque: 'Imagens em destaque',
    selecionarDestaque: 'Selecionar destaque',
    irParaDestaque: (numero: number, categoria: string) => `Ir para o destaque ${numero}: ${categoria}`,
    etiquetaUltimas: 'Fique por dentro',
    tituloUltimas: 'Últimas notícias',
    navegacaoNoticias: 'Navegação das notícias',
    noticiaAnterior: 'Notícia anterior',
    proximaNoticia: 'Próxima notícia',
    listaNoticias: 'Notícias do NeuroComp',
    leiaMais: 'Leia a notícia completa',
    emBreve: 'Em breve',
    destaques: [
      {
        imagem: '/imgs/noticias/neurociencia.svg',
        alt: 'Ilustração abstrata de neurônios conectados',
        categoria: 'Neurociência',
        titulo: 'Ideias que conectam ciência e tecnologia',
        descricao: 'Acompanhe por aqui as novidades, atividades e descobertas do NeuroComp.',
      },
      {
        imagem: '/imgs/noticias/pesquisa.svg',
        alt: 'Ilustração abstrata de dados e sinais científicos',
        categoria: 'Pesquisa',
        titulo: 'Pesquisa em movimento',
        descricao: 'Em breve, este espaço reunirá atualizações sobre os estudos do grupo.',
      },
      {
        imagem: '/imgs/noticias/conexoes.svg',
        alt: 'Ilustração abstrata de pessoas e conexões em rede',
        categoria: 'Comunidade',
        titulo: 'Ciência feita em colaboração',
        descricao: 'Novidades sobre eventos e a comunidade do laboratório serão publicadas aqui.',
      },
    ],
    lista: [
      // O card da apresentação da Laís entra aqui quando a ficha e os arquivos forem enviados
      {
        id: 'publicacao-destaque',
        imagem: '/imgs/noticias/pesquisa.svg',
        alt: 'Resumo gráfico da revisão de escopo publicada na Cognitive Computation',
        categoria: 'Publicação internacional',
        titulo: 'Revisão de escopo publicada na Cognitive Computation',
        descricao: 'Nossa primeira publicação internacional mapeia dez anos de avanços da Neurociência Cognitiva Computacional, em acesso aberto.',
        href: '/producao-cientifica/#cogcomp2026-revisao-escopo-ccn',
      },
      {
        imagem: '/imgs/noticias/registro_neuroseizure_inpi/certificado_registro_inpi.jpeg',
        alt: 'Arte do NeuroComp com o título “NeuroSeizure-EEG: Registro de Software concedido pelo INPI” e o certificado de registro de programa de computador emitido pelo INPI',
        posicaoImagem: 'center 95%',
        categoria: 'Inovação · INPI',
        titulo: 'NeuroSeizure-EEG recebe registro no INPI',
        descricao: 'O software do NeuroComp que usa EEG vestível e IA para prever crises epilépticas foi registrado como programa de computador.',
        hashtags: '#NeuroComp #NUTES #UEPB',
        href: '/#registro-neuroseizure-eeg',
        modal: 'registro-neuroseizure-eeg',
      },
      {
        imagem: '/imgs/noticias/premiacao_ccnec2026/premiacao.jpeg',
        alt: 'Ilustração de neurônios conectados para a notícia sobre a premiação no CCNeC',
        categoria: 'Premiação · CCNeC',
        titulo: 'Premiação tripla no 17º CCNeC',
        descricao: 'Nossos trabalhos conquistaram o 1º e o 2º lugares e uma menção honrosa entre os 85 trabalhos apresentados no congresso.',
        hashtags: '#NeuroComp #NUTES #UEPB',
        href: '/#premiacao-tripla-ccnec',
        modal: 'premiacao-tripla-ccnec',
      },
      {
        imagem: '/imgs/people/sabrina.jpeg',
        alt: 'Retrato da professora Sabrina de Figueirêdo Souto',
        categoria: 'Palestra · CCNeC',
        titulo: 'Sabrina Souto na palestra de abertura do 17º CCNeC',
        descricao: 'Nossa coordenadora apresentou “NeuroIA: Decifrando o cérebro com Inteligência Artificial” em 15 de setembro de 2026, na UFPB.',
        hashtags: '#ccnec2026 #NeuroComp',
        href: '/#palestra-abertura-ccnec',
        modal: 'palestra-abertura-ccnec',
      },
      {
        imagem: '/imgs/linhas_de_pesquisa/memoria/extensao_cidade_madura/01_montagem_headset.jpeg',
        alt: 'Dois integrantes da equipe, de jaleco, ajustam um headset de EEG em uma participante sentada em poltrona.',
        categoria: 'Extensão',
        titulo: 'Lançamento do projeto de extensão Cidade Madura',
        descricao: 'Em 24 de agosto de 2026, começou a coleta de dados do projeto, que leva monitoramento cognitivo a pessoas idosas do condomínio.',
        href: '/linha-pesquisa/memoria/#extensao',
      },
      {
        imagem: '/imgs/linhas_de_pesquisa/dor/extensao/coleta_extensao_eeg.jpeg',
        alt: 'Participante usando headset de EEG enquanto integrantes da equipe acompanham a coleta por um notebook.',
        posicaoImagem: 'center 30%',
        categoria: 'Extensão',
        titulo: 'Extensão na Clínica da Dor da UEPB',
        descricao: 'Com EEG e neuromodulação, o projeto acompanha pacientes com dor crônica atendidos na Clínica da Dor da UEPB e apoia o cuidado.',
        href: '/linha-pesquisa/dor/#extensao',
      },
      {
        imagem: '/imgs/noticias/pesquisa.svg',
        alt: 'Ilustração abstrata de dados e sinais científicos',
        categoria: 'Extensão · Iniciação científica',
        titulo: 'Aprovações no PROBEX e no PIBIC 2026/2027',
        descricao: 'Um projeto de extensão no PROBEX e dois de iniciação científica no PIBIC foram aprovados com membros do NeuroComp.',
        hashtags: '#NeuroComp #NUTES #UEPB',
        href: '/#aprovacoes-probex-pibic-2026',
        modal: 'aprovacoes-probex-pibic-2026',
      },
      {
        imagem: '/imgs/noticias/novos_integrantes_2026/boas_vindas_joao_paulo_leticia_cruz.png',
        alt: 'Arte do NeuroComp com o título “Novos integrantes!”, as fotos de João Paulo e Letícia Cruz e a frase “Sejam bem-vindos!”',
        posicaoImagem: 'center 55%',
        categoria: 'Equipe',
        titulo: 'Boas-vindas aos novos integrantes',
        descricao: 'João Paulo e Letícia Cruz chegam ao NeuroComp com novas ideias e perspectivas para a pesquisa em neurociência e tecnologia.',
        hashtags: '#NeuroComp #NUTES #UEPB',
        href: '/#novos-integrantes-2026',
        modal: 'novos-integrantes-2026',
      },
      {
        imagem: '/imgs/noticias/conexoes.svg',
        alt: 'Ilustração abstrata de pessoas e conexões em rede',
        categoria: 'Eventos',
        titulo: 'Eventos e encontros',
        descricao: 'Acompanhe este espaço para conhecer eventos e atividades do laboratório.',
        emBreve: true,
      },
      {
        imagem: '/imgs/noticias/pesquisa.svg',
        alt: 'Ilustração abstrata de dados e sinais científicos',
        categoria: 'Comunidade',
        titulo: 'Ciência em colaboração',
        descricao: 'Em breve, novidades sobre a comunidade e as parcerias do NeuroComp.',
        emBreve: true,
      },
    ] as Noticia[],
  },
  sobre: {
    titulo: 'Sobre o NeuroComp',
    etiqueta: 'Nosso grupo',
    visao: {
      marca: 'Perspectiva',
      titulo: 'Um olhar interdisciplinar',
      frase: 'Compreender o cérebro e suas relações com a cognição, o comportamento e a saúde exige olhar para além das fronteiras de uma única área do conhecimento.',
      texto: 'É a partir dessa perspectiva que nasce o NeuroComp: um grupo de pesquisa que reúne pesquisadores com formações em Medicina, Ciência da Computação, Psicologia e Fisioterapia, construindo um espaço de colaboração entre diferentes saberes e perspectivas.',
    },
    pesquisa: {
      etiqueta: 'Investigação',
      titulo: 'Neurociência + computação',
      texto: [
        { texto: 'Nossa atuação parte do encontro entre a neurociência e a computação para investigar os mecanismos que fundamentam o funcionamento cerebral e suas relações com a saúde humana. Por meio de ' },
        { texto: 'métodos experimentais', forte: true },
        { texto: ', ' },
        { texto: 'análise de sinais neurofisiológicos', forte: true },
        { texto: ', ' },
        { texto: 'modelagem computacional', forte: true },
        { texto: ' e ' },
        { texto: 'inteligência artificial', forte: true },
        { texto: ', buscamos compreender fenômenos como a ' },
        { texto: 'memória', forte: true },
        { texto: ', o ' },
        { texto: 'envelhecimento cognitivo', forte: true },
        { texto: ' e a ' },
        { texto: 'dor', forte: true },
        { texto: '.' },
      ] as Trecho[],
    },
    ciencia: {
      etiqueta: 'Impacto',
      titulo: 'Conhecer e transformar',
      intro: 'Acreditamos que a pesquisa científica deve avançar em duas direções complementares:',
      basica: {
        rotulo: '01 / Compreender',
        titulo: 'Ciência básica',
        texto: 'aprofundar a compreensão dos fenômenos fundamentais do cérebro, por meio da ciência básica,',
      },
      aplicada: {
        rotulo: '02 / Aplicar',
        titulo: 'Ciência aplicada',
        texto: 'e transformar esse conhecimento em soluções e aplicações que respondam a problemas reais, por meio da ciência aplicada.',
      },
      fecho: 'Por isso, buscamos aproximar a investigação científica das práticas de cuidado, contribuindo para o desenvolvimento de tecnologias, métodos e ferramentas que possam ter impacto direto na vida das pessoas e nos serviços de saúde.',
    },
    vinculo: {
      marca: 'Vínculo institucional',
      titulo: 'Pesquisa conectada à sociedade',
      texto: 'Vinculado ao Núcleo de Tecnologias Estratégicas em Saúde (NUTES) da Universidade Estadual da Paraíba (UEPB), o NeuroComp tem como propósito construir conhecimento de forma colaborativa, formar pesquisadores e aproximar a neurociência das necessidades concretas da sociedade.',
    },
  },
  pesquisa: {
    titulo: 'Linhas de pesquisa e projetos',
    etiqueta: 'O que investigamos',
    intro: 'Conheça as linhas que conectam nossas pesquisas às ações de extensão na comunidade.',
    github: 'Conheça nossos projetos no GitHub',
  },
  publicacoes: {
    titulo: 'Produção científica',
    etiqueta: 'Artigos e trabalhos',
    contagem: 'Contagem da produção científica',
    artigos: 'Artigos',
    resumos: 'Resumos em eventos',
    apresentacoes: 'Apresentações',
    premios: 'Prêmios',
    verTudo: 'Ver toda a produção científica',
  },
  equipe: {
    titulo: 'Quem faz o NeuroComp',
    etiqueta: 'Equipe',
  },
  alumni: {
    titulo: 'Alumni',
    etiqueta: 'Nossa trajetória',
    intro: 'Espaço dedicado a quem já fez parte do NeuroComp.',
    pendente: 'Lista de antigos membros em preparação.',
  },
  naoHumanos: {
    titulo: 'Membros não humanos',
    etiqueta: 'Além da pesquisa',
  },
};

type ConteudoInicio = typeof ptBR;

const en: ConteudoInicio = {
  capa: {
    logoAlt: 'NeuroComp symbol',
    descricao: 'Computational Neuroscience Research Group affiliated with NUTES | UEPB.',
    botaoPesquisas: 'Explore our research',
    botaoEquipe: 'Meet our team',
  },
  noticias: {
    titulo: 'Lab news',
    etiqueta: 'Follow NeuroComp',
    etiquetaDestaques: 'Featured',
    tituloDestaques: 'Science in motion',
    navegacaoDestaques: 'Featured stories navigation',
    destaqueAnterior: 'Previous featured story',
    proximoDestaque: 'Next featured story',
    imagensDestaque: 'Featured images',
    selecionarDestaque: 'Select a featured story',
    irParaDestaque: (numero, categoria) => `Go to featured story ${numero}: ${categoria}`,
    etiquetaUltimas: 'Stay up to date',
    tituloUltimas: 'Latest news',
    navegacaoNoticias: 'News navigation',
    noticiaAnterior: 'Previous news story',
    proximaNoticia: 'Next news story',
    listaNoticias: 'NeuroComp news',
    leiaMais: 'Read the full story',
    emBreve: 'Coming soon',
    destaques: [
      {
        imagem: '/imgs/noticias/neurociencia.svg',
        alt: 'Abstract illustration of connected neurons',
        categoria: 'Neuroscience',
        titulo: 'Ideas that connect science and technology',
        descricao: 'Follow NeuroComp’s news, activities, and discoveries here.',
      },
      {
        imagem: '/imgs/noticias/pesquisa.svg',
        alt: 'Abstract illustration of scientific data and signals',
        categoria: 'Research',
        titulo: 'Research in motion',
        descricao: 'Updates on the group’s studies will soon be gathered here.',
      },
      {
        imagem: '/imgs/noticias/conexoes.svg',
        alt: 'Abstract illustration of people and network connections',
        categoria: 'Community',
        titulo: 'Science built through collaboration',
        descricao: 'News about events and the lab community will be posted here.',
      },
    ],
    lista: [
      {
        id: 'publicacao-destaque',
        imagem: '/imgs/noticias/pesquisa.svg',
        alt: 'Graphical abstract of the scoping review published in Cognitive Computation',
        categoria: 'International publication',
        titulo: 'Scoping review published in Cognitive Computation',
        descricao: 'Our first international publication maps ten years of advances in Computational Cognitive Neuroscience, published open access.',
        href: '/producao-cientifica/#cogcomp2026-revisao-escopo-ccn',
      },
      {
        imagem: '/imgs/noticias/registro_neuroseizure_inpi/certificado_registro_inpi.jpeg',
        alt: 'NeuroComp artwork titled “NeuroSeizure-EEG: Software registration granted by INPI”, showing the computer program registration certificate issued by INPI',
        posicaoImagem: 'center 95%',
        categoria: 'Innovation · INPI',
        titulo: 'NeuroSeizure-EEG is registered with INPI',
        descricao: 'NeuroComp’s software that uses wearable EEG and AI to predict epileptic seizures has been registered as a computer program.',
        hashtags: '#NeuroComp #NUTES #UEPB',
        href: '/#registro-neuroseizure-eeg',
        modal: 'registro-neuroseizure-eeg',
      },
      {
        imagem: '/imgs/noticias/premiacao_ccnec2026/premiacao.jpeg',
        alt: 'Illustration of connected neurons for the story about the CCNeC awards',
        categoria: 'Awards · CCNeC',
        titulo: 'Three awards at the 17th CCNeC',
        descricao: 'Our work won 1st and 2nd place and an honorable mention among the 85 submissions presented at the conference.',
        hashtags: '#NeuroComp #NUTES #UEPB',
        href: '/#premiacao-tripla-ccnec',
        modal: 'premiacao-tripla-ccnec',
      },
      {
        imagem: '/imgs/people/sabrina.jpeg',
        alt: 'Portrait of Professor Sabrina de Figueirêdo Souto',
        categoria: 'Lecture · CCNeC',
        titulo: 'Sabrina Souto gives the 17th CCNeC opening lecture',
        descricao: 'Our coordinator presented “NeuroIA: Decoding the brain with Artificial Intelligence” on September 15, 2026, at UFPB.',
        hashtags: '#ccnec2026 #NeuroComp',
        href: '/#palestra-abertura-ccnec',
        modal: 'palestra-abertura-ccnec',
      },
      {
        imagem: '/imgs/linhas_de_pesquisa/memoria/extensao_cidade_madura/01_montagem_headset.jpeg',
        alt: 'Two team members in lab coats fit an EEG headset on a participant seated in an armchair.',
        categoria: 'Outreach',
        titulo: 'Launch of the Cidade Madura outreach project',
        descricao: 'On August 24, 2026, data collection began for the project, which brings cognitive monitoring to older adults in the residential community.',
        href: '/linha-pesquisa/memoria/#extensao',
      },
      {
        imagem: '/imgs/linhas_de_pesquisa/dor/extensao/coleta_extensao_eeg.jpeg',
        alt: 'A participant wears an EEG headset while team members follow the recording on a laptop.',
        posicaoImagem: 'center 30%',
        categoria: 'Outreach',
        titulo: 'Outreach at the UEPB Pain Clinic',
        descricao: 'Using EEG and neuromodulation, the project follows patients with chronic pain treated at the UEPB Pain Clinic and supports their care.',
        href: '/linha-pesquisa/dor/#extensao',
      },
      {
        imagem: '/imgs/noticias/pesquisa.svg',
        alt: 'Abstract illustration of scientific data and signals',
        categoria: 'Outreach · Undergraduate research',
        titulo: 'Projects approved in PROBEX and PIBIC 2026/2027',
        descricao: 'NeuroComp members had one outreach project approved in PROBEX and two undergraduate research projects approved in PIBIC.',
        hashtags: '#NeuroComp #NUTES #UEPB',
        href: '/#aprovacoes-probex-pibic-2026',
        modal: 'aprovacoes-probex-pibic-2026',
      },
      {
        imagem: '/imgs/noticias/novos_integrantes_2026/boas_vindas_joao_paulo_leticia_cruz.png',
        alt: 'NeuroComp artwork titled “Novos integrantes!” (New members!), with photos of João Paulo and Letícia Cruz and the words “Sejam bem-vindos!” (Welcome!)',
        posicaoImagem: 'center 55%',
        categoria: 'Team',
        titulo: 'Welcome to our new members',
        descricao: 'João Paulo and Letícia Cruz join NeuroComp, bringing fresh ideas and perspectives to our research in neuroscience and technology.',
        hashtags: '#NeuroComp #NUTES #UEPB',
        href: '/#novos-integrantes-2026',
        modal: 'novos-integrantes-2026',
      },
      {
        imagem: '/imgs/noticias/conexoes.svg',
        alt: 'Abstract illustration of people and network connections',
        categoria: 'Events',
        titulo: 'Events and meetings',
        descricao: 'Keep an eye on this space for the lab’s events and activities.',
        emBreve: true,
      },
      {
        imagem: '/imgs/noticias/pesquisa.svg',
        alt: 'Abstract illustration of scientific data and signals',
        categoria: 'Community',
        titulo: 'Science through collaboration',
        descricao: 'News about NeuroComp’s community and partnerships is coming soon.',
        emBreve: true,
      },
    ],
  },
  sobre: {
    titulo: 'About NeuroComp',
    etiqueta: 'Our group',
    visao: {
      marca: 'Outlook',
      titulo: 'An interdisciplinary view',
      frase: 'Understanding the brain and how it relates to cognition, behavior, and health requires looking beyond the boundaries of any single field of knowledge.',
      texto: 'This is the outlook that gave rise to NeuroComp: a research group that brings together researchers trained in Medicine, Computer Science, Psychology, and Physiotherapy, creating a space for collaboration across different fields and perspectives.',
    },
    pesquisa: {
      etiqueta: 'Inquiry',
      titulo: 'Neuroscience + computing',
      texto: [
        { texto: 'Our work starts where neuroscience meets computing, investigating the mechanisms underlying brain function and how they relate to human health. Using ' },
        { texto: 'experimental methods', forte: true },
        { texto: ', ' },
        { texto: 'neurophysiological signal analysis', forte: true },
        { texto: ', ' },
        { texto: 'computational modeling', forte: true },
        { texto: ', and ' },
        { texto: 'artificial intelligence', forte: true },
        { texto: ', we seek to understand phenomena such as ' },
        { texto: 'memory', forte: true },
        { texto: ', ' },
        { texto: 'cognitive aging', forte: true },
        { texto: ', and ' },
        { texto: 'pain', forte: true },
        { texto: '.' },
      ],
    },
    ciencia: {
      etiqueta: 'Impact',
      titulo: 'Understand and transform',
      intro: 'We believe scientific research should move forward in two complementary directions:',
      basica: {
        rotulo: '01 / Understand',
        titulo: 'Basic science',
        texto: 'deepening our understanding of the brain’s fundamental phenomena through basic science,',
      },
      aplicada: {
        rotulo: '02 / Apply',
        titulo: 'Applied science',
        texto: 'and turning that knowledge into solutions and applications that address real-world problems through applied science.',
      },
      fecho: 'That is why we seek to bring scientific research closer to care practices, contributing to technologies, methods, and tools that can make a direct difference in people’s lives and in health services.',
    },
    vinculo: {
      marca: 'Institutional affiliation',
      titulo: 'Research connected to society',
      texto: 'Affiliated with the Center for Strategic Technologies in Health (NUTES) at the State University of Paraíba (UEPB), Brazil, NeuroComp aims to build knowledge collaboratively, train new researchers, and bring neuroscience closer to the concrete needs of society.',
    },
  },
  pesquisa: {
    titulo: 'Research lines and projects',
    etiqueta: 'What we investigate',
    intro: 'Explore the research lines that connect our studies to outreach activities in the community.',
    github: 'Explore our projects on GitHub',
  },
  publicacoes: {
    titulo: 'Publications',
    etiqueta: 'Articles and papers',
    contagem: 'Publication counts',
    artigos: 'Articles',
    resumos: 'Conference abstracts',
    apresentacoes: 'Presentations',
    premios: 'Awards',
    verTudo: 'See all publications',
  },
  equipe: {
    titulo: 'The people behind NeuroComp',
    etiqueta: 'Team',
  },
  alumni: {
    titulo: 'Alumni',
    etiqueta: 'Our journey',
    intro: 'A space dedicated to everyone who has been part of NeuroComp.',
    pendente: 'Alumni list in preparation.',
  },
  naoHumanos: {
    titulo: 'Non-human members',
    etiqueta: 'Beyond research',
  },
};

export const conteudoInicio: Record<Idioma, ConteudoInicio> = { 'pt-BR': ptBR, en };
