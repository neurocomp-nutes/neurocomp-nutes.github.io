import type { Idioma } from '../idiomas';

// <-------------------TEXTOS DA NOTÍCIA "PREMIAÇÃO TRIPLA NO 17º CCNeC"------------------->
// A notícia abre como pop-up: a estrutura fica em src/components/NoticiaPremiacao.astro.
// A ordem de "premiacoes" segue a ordem dos trabalhos buscados no componente (1º, 2º, menção honrosa).

const ptBR = {
  fechar: 'Fechar notícia',
  titulo: 'Premiação tripla no 17º CCNeC',
  subtitulo: 'Reconhecimento no 17º Cursos e Conferências em Neurociência e Comportamento (CCNeC), da UFPB, em João Pessoa.',
  resumo: 'Entre 85 trabalhos científicos submetidos ao evento, conquistamos o 1º e o 2º lugares, além de uma menção honrosa.',
  imagemAlt: 'Ilustração de neurônios conectados',
  resultados: { etiqueta: 'Resultados', titulo: 'Três trabalhos reconhecidos' },
  premiacoes: [
    {
      classificacao: '1º lugar',
      titulo: 'Predição de crises epilépticas com inteligência artificial',
      autoria: 'Pesquisa de Danilo Pedro da Silva Valério e colaboradores.',
    },
    {
      classificacao: '2º lugar',
      titulo: 'Detecção da doença de Alzheimer com aprendizado de máquina',
      autoria: 'Estudo de Tiago Souto Rocha e colaboradores.',
    },
    {
      classificacao: 'Menção honrosa',
      titulo: 'Sono, sintomas depressivos e desempenho cognitivo em idosos',
      autoria: 'Pesquisa de Aline Macedo Brito e colaboradores.',
    },
  ],
  verTrabalho: 'Ver o trabalho',
  fechamento: {
    etiqueta: 'Uma conquista coletiva',
    titulo: 'Ciência, inovação e saúde',
    paragrafos: [
      'Essas conquistas são motivo de orgulho e reforçam o compromisso do NeuroComp, grupo vinculado ao NUTES da UEPB, com a ciência, a inovação e o desenvolvimento de tecnologias voltadas à saúde.',
      'Parabéns aos nossos pesquisadores por mais esse reconhecimento!',
    ],
  },
  instagram: {
    etiqueta: 'Compartilhe',
    titulo: 'Veja no Instagram',
    descricao: 'A premiação foi celebrada no perfil do NeuroComp. Curta, comente e compartilhe com quem se interessa por neurociência e inovação em saúde!',
    conta: 'neuro_comp',
    nomeConta: 'NeuroComp · NUTES/UEPB',
    arteEtiqueta: '17º CCNeC · UFPB',
    arteTitulo: 'Premiação tripla',
    arteResultado: '1º e 2º lugares · Menção honrosa',
    legenda: 'Três trabalhos do NeuroComp premiados no 17º CCNeC, entre 85 submetidos. Parabéns aos nossos pesquisadores! 🏆🧠',
    acessar: 'Ver postagem no Instagram',
    // Usado enquanto o link da postagem não for adicionado em NoticiaPremiacao.astro.
    acessarPerfil: 'Ver perfil no Instagram',
    novaAba: '(abre em nova aba)',
  },
  // As hashtags são as da postagem original e ficam iguais nos dois idiomas.
  hashtags: '#NeuroComp #NUTES #UEPB #Neurociência #PesquisaCientífica #Inovação #InteligênciaArtificial',
};

type ConteudoPremiacao = typeof ptBR;

const en: ConteudoPremiacao = {
  fechar: 'Close story',
  titulo: 'Three awards at the 17th CCNeC',
  subtitulo: 'Recognition at the 17th Cursos e Conferências em Neurociência e Comportamento (CCNeC), hosted by UFPB in João Pessoa, Brazil.',
  resumo: 'Among 85 scientific works submitted to the event, we won 1st and 2nd place, plus an honorable mention.',
  imagemAlt: 'Illustration of connected neurons',
  resultados: { etiqueta: 'Results', titulo: 'Three recognized works' },
  premiacoes: [
    {
      classificacao: '1st place',
      titulo: 'Predicting epileptic seizures with artificial intelligence',
      autoria: 'Research by Danilo Pedro da Silva Valério and collaborators.',
    },
    {
      classificacao: '2nd place',
      titulo: 'Detecting Alzheimer’s disease with machine learning',
      autoria: 'A study by Tiago Souto Rocha and collaborators.',
    },
    {
      classificacao: 'Honorable mention',
      titulo: 'Sleep, depressive symptoms, and cognitive performance in older adults',
      autoria: 'Research by Aline Macedo Brito and collaborators.',
    },
  ],
  verTrabalho: 'View the work',
  fechamento: {
    etiqueta: 'A collective achievement',
    titulo: 'Science, innovation, and health',
    paragrafos: [
      'These achievements make us proud and reinforce the commitment of NeuroComp, a group affiliated with NUTES at UEPB, to science, innovation, and the development of health technologies.',
      'Congratulations to our researchers on this recognition!',
    ],
  },
  instagram: {
    etiqueta: 'Share',
    titulo: 'See it on Instagram',
    descricao: 'The awards were celebrated on NeuroComp’s profile. Like, comment, and share it with anyone interested in neuroscience and health innovation!',
    conta: 'neuro_comp',
    nomeConta: 'NeuroComp · NUTES/UEPB',
    arteEtiqueta: '17th CCNeC · UFPB',
    arteTitulo: 'Three awards',
    arteResultado: '1st and 2nd place · Honorable mention',
    legenda: 'Three NeuroComp works awarded at the 17th CCNeC, out of 85 submissions. Congratulations to our researchers! 🏆🧠',
    acessar: 'View the post on Instagram',
    acessarPerfil: 'View the profile on Instagram',
    novaAba: '(opens in a new tab)',
  },
  hashtags: '#NeuroComp #NUTES #UEPB #Neurociência #PesquisaCientífica #Inovação #InteligênciaArtificial',
};

export const conteudoPremiacao: Record<Idioma, ConteudoPremiacao> = { 'pt-BR': ptBR, en };
