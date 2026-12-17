import type { Idioma } from '../idiomas';

// <-------------------TEXTOS DA NOTÍCIA "SABRINA NA PALESTRA DE ABERTURA DO 17º CCNeC"------------------->
// A notícia abre como pop-up: a estrutura fica em src/components/NoticiaPalestraCCNeC.astro.
// Fonte: postagem do @ccnec no Instagram (23/06/2026).

const ptBR = {
  fechar: 'Fechar notícia',
  titulo: 'Sabrina Souto abre o 17º CCNeC',
  subtitulo: 'Palestra de abertura do 17º Cursos e Conferências em Neurociência e Comportamento (CCNeC), da UFPB.',
  resumo: 'A Profa. Dra. Sabrina de Figueirêdo Souto, coordenadora do NeuroComp, foi escolhida para ministrar a palestra de abertura do evento.',
  imagemAlt: 'Retrato da professora Sabrina de Figueirêdo Souto',
  palestra: {
    etiqueta: 'Palestra de abertura',
    titulo: 'NeuroIA: Decifrando o cérebro com Inteligência Artificial',
    detalhes: [
      { rotulo: 'Data', valor: '15 de setembro de 2026, às 18h' },
      { rotulo: 'Local', valor: 'Auditório 412 – CCHLA, UFPB, João Pessoa' },
    ],
  },
  palestrante: {
    etiqueta: 'Quem é a palestrante',
    titulo: 'Sabrina de Figueirêdo Souto',
    paragrafos: [
      'Graduada e mestra em Ciência da Computação pela UFCG e doutora pela UFPE, Sabrina é professora da UEPB e coordena o NeuroComp e o LAB-SISGH, ambos vinculados ao NUTES/UEPB.',
      'Sua pesquisa aplica inteligência artificial a sinais neurais e dados de saúde para apoiar o diagnóstico, o monitoramento e o tratamento de neuropatologias.',
    ],
    verPerfil: 'Ver perfil na equipe',
  },
  instagram: {
    etiqueta: 'Compartilhe',
    titulo: 'Veja no Instagram',
    descricao: 'O anúncio da palestra foi publicado no perfil oficial do CCNeC. Curta, comente e compartilhe com quem se interessa por neurociência e inteligência artificial!',
    conta: 'ccnec',
    nomeConta: 'CCNeC – UFPB',
    arteEtiqueta: 'Palestra de abertura · 17º CCNeC',
    arteData: '15 set. 2026 · 18h · UFPB',
    legenda: 'Palestra de abertura do 17º CCNeC com a Profa. Dra. Sabrina de Figueirêdo Souto.',
    acessar: 'Ver postagem no Instagram',
    novaAba: '(abre em nova aba)',
  },
  // As hashtags são as da postagem original e ficam iguais nos dois idiomas.
  hashtags: '#ccnec2026 #neurociência #ppgnec #ufpb',
};

type ConteudoPalestra = typeof ptBR;

const en: ConteudoPalestra = {
  fechar: 'Close story',
  titulo: 'Sabrina Souto opens the 17th CCNeC',
  subtitulo: 'Opening lecture of the 17th Cursos e Conferências em Neurociência e Comportamento (CCNeC), hosted by UFPB.',
  resumo: 'Prof. Sabrina de Figueirêdo Souto, PhD, coordinator of NeuroComp, was chosen to give the event’s opening lecture.',
  imagemAlt: 'Portrait of Professor Sabrina de Figueirêdo Souto',
  palestra: {
    etiqueta: 'Opening lecture',
    titulo: 'NeuroIA: Decoding the brain with Artificial Intelligence',
    detalhes: [
      { rotulo: 'Date', valor: 'September 15, 2026, 6 p.m.' },
      { rotulo: 'Venue', valor: 'Auditorium 412 – CCHLA, UFPB, João Pessoa, Brazil' },
    ],
  },
  palestrante: {
    etiqueta: 'About the speaker',
    titulo: 'Sabrina de Figueirêdo Souto',
    paragrafos: [
      'Sabrina holds a bachelor’s and a master’s degree in Computer Science from UFCG and a PhD from UFPE. She is a professor at UEPB and coordinates NeuroComp and LAB-SISGH, both affiliated with NUTES/UEPB.',
      'Her research applies artificial intelligence to neural signals and health data to support the diagnosis, monitoring, and treatment of neuropathologies.',
    ],
    verPerfil: 'View team profile',
  },
  instagram: {
    etiqueta: 'Share',
    titulo: 'See it on Instagram',
    descricao: 'The lecture was announced on CCNeC’s official profile. Like, comment, and share it with anyone interested in neuroscience and artificial intelligence!',
    conta: 'ccnec',
    nomeConta: 'CCNeC – UFPB',
    arteEtiqueta: 'Opening lecture · 17th CCNeC',
    arteData: 'Sep 15, 2026 · 6 p.m. · UFPB',
    legenda: 'Opening lecture of the 17th CCNeC with Prof. Sabrina de Figueirêdo Souto, PhD.',
    acessar: 'View the post on Instagram',
    novaAba: '(opens in a new tab)',
  },
  hashtags: '#ccnec2026 #neurociência #ppgnec #ufpb',
};

export const conteudoPalestra: Record<Idioma, ConteudoPalestra> = { 'pt-BR': ptBR, en };
