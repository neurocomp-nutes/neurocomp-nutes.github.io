import type { Idioma } from '../idiomas';

// <-------------------TEXTOS DA NOTÍCIA "BOAS-VINDAS AOS NOVOS INTEGRANTES"------------------->
// A notícia abre como pop-up: a estrutura fica em src/components/NoticiaNovosIntegrantes.astro.
// Fonte: postagem do @neuro_comp no Instagram (29/10/2026).
// "pessoaIds" liga cada pessoa ao cartão da equipe (src/data/membros.ts): foto, nome e interesses vêm de lá.

const pessoaIds = ['joao-paulo', 'leticia-cruz'];

const ptBR = {
  fechar: 'Fechar notícia',
  titulo: 'Boas-vindas aos novos integrantes',
  subtitulo: 'Novos integrantes, novas ideias e muitas possibilidades!',
  resumo: 'Em 29 de outubro de 2026, o NeuroComp deu as boas-vindas a João Paulo e Letícia Cruz, que passam a integrar o grupo de pesquisa no NUTES/UEPB.',
  imagemAlt: 'Arte do NeuroComp com o título “Novos integrantes!”, as fotos de João Paulo e Letícia Cruz e a frase “Sejam bem-vindos!”',
  ampliarImagem: 'Abrir a imagem em tamanho original (nova aba)',
  chegada: {
    etiqueta: 'Quem chega',
    titulo: 'Conheça os novos integrantes',
    interesses: 'Interesses de pesquisa',
    verPerfil: (nome: string) => `Ver o perfil de ${nome} na equipe`,
    pessoaIds,
  },
  mensagem: {
    etiqueta: 'Ciência em colaboração',
    titulo: 'Conhecimento que cresce quando é compartilhado',
    paragrafos: [
      'Estamos animados com as novas ideias e possibilidades que chegam junto com eles. Que essa trajetória seja marcada por aprendizado, troca de experiências, colaboração e descobertas que façam a ciência e a inovação avançarem.',
      'Acreditamos que o conhecimento se fortalece quando é compartilhado, e cada novo integrante traz ideias e perspectivas que enriquecem o grupo.',
    ],
  },
  fechamento: 'Sejam bem-vindos! Vamos juntos construir novos caminhos na pesquisa, na tecnologia e na neurociência.',
  instagram: {
    etiqueta: 'Compartilhe',
    titulo: 'Veja no Instagram',
    descricao: 'As boas-vindas foram publicadas no perfil do NeuroComp. Curta, comente e deixe uma mensagem para os novos integrantes!',
    conta: 'neuro_comp',
    nomeConta: 'NeuroComp · NUTES/UEPB',
    arteEtiqueta: 'Novos integrantes',
    arteTitulo: 'Sejam bem-vindos!',
    legenda: 'Novos integrantes, novas ideias e muitas possibilidades! Boas-vindas, João Paulo e Letícia Cruz! 💙🧠',
    acessar: 'Ver postagem no Instagram',
    novaAba: '(abre em nova aba)',
  },
  // As hashtags são as da postagem original e ficam iguais nos dois idiomas.
  hashtags: '#NeuroComp #NUTES #UEPB #PesquisaCientífica #Neurociência #Inovação #CiênciaETecnologia',
};

type ConteudoNovosIntegrantes = typeof ptBR;

const en: ConteudoNovosIntegrantes = {
  fechar: 'Close story',
  titulo: 'Welcome to our new members',
  subtitulo: 'New members, new ideas, and many possibilities!',
  resumo: 'On October 29, 2026, NeuroComp welcomed João Paulo and Letícia Cruz, who are joining the research group at NUTES/UEPB.',
  imagemAlt: 'NeuroComp artwork titled “Novos integrantes!” (New members!), with photos of João Paulo and Letícia Cruz and the words “Sejam bem-vindos!” (Welcome!)',
  ampliarImagem: 'Open the image at full size (new tab)',
  chegada: {
    etiqueta: 'Who’s joining',
    titulo: 'Meet our new members',
    interesses: 'Research interests',
    verPerfil: (nome) => `View ${nome}’s profile on the team`,
    pessoaIds,
  },
  mensagem: {
    etiqueta: 'Science through collaboration',
    titulo: 'Knowledge grows when it is shared',
    paragrafos: [
      'We are excited about the new ideas and possibilities they bring. May this journey be marked by learning, sharing experiences, collaboration, and discoveries that move science and innovation forward.',
      'We believe knowledge grows stronger when it is shared, and every new member brings ideas and perspectives that enrich the group.',
    ],
  },
  fechamento: 'Welcome aboard! Let’s build new paths in research, technology, and neuroscience together.',
  instagram: {
    etiqueta: 'Share',
    titulo: 'See it on Instagram',
    descricao: 'The welcome was posted on NeuroComp’s profile. Like, comment, and leave a message for our new members!',
    conta: 'neuro_comp',
    nomeConta: 'NeuroComp · NUTES/UEPB',
    arteEtiqueta: 'New members',
    arteTitulo: 'Welcome aboard!',
    legenda: 'New members, new ideas, and many possibilities! Welcome, João Paulo and Letícia Cruz! 💙🧠',
    acessar: 'View the post on Instagram',
    novaAba: '(opens in a new tab)',
  },
  hashtags: '#NeuroComp #NUTES #UEPB #PesquisaCientífica #Neurociência #Inovação #CiênciaETecnologia',
};

export const conteudoNovosIntegrantes: Record<Idioma, ConteudoNovosIntegrantes> = { 'pt-BR': ptBR, en };
