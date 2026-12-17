import type { Idioma } from '../idiomas';

// <-------------------TEXTOS DA NOTÍCIA "APROVAÇÕES NO PROBEX E NO PIBIC 2026/2027"------------------->
// A notícia abre como pop-up: a estrutura fica em src/components/NoticiaAprovacoes.astro.
// Fontes: postagens do @neuro_comp no Instagram (17/06/2026 e 29/10/2026).
// "pessoaId" liga a pessoa ao cartão da equipe (src/data/membros.ts); sem ele, o nome não aparece.
// Os títulos dos projetos ficam em português nos dois idiomas (são os títulos oficiais).

interface Aprovacao {
  programa: string;
  tipo: string;
  titulo: string;
  pessoaId?: string;
  instagram: string;
}

const aprovacoes = {
  extensao: {
    programa: 'PROBEX 2026/2027',
    titulo: 'Monitoramento cognitivo no envelhecimento: ações de cuidado e promoção da saúde com o uso de neurotecnologias em contextos comunitários',
    pessoaId: 'aline-macedo-brito',
    instagram: 'https://www.instagram.com/p/DZtUscjkWG7/',
  },
  datasets: {
    programa: 'PIBIC 2026/2027',
    titulo: 'Mapeamento e caracterização de datasets utilizados em aplicações de inteligência artificial em neurociência computacional',
    pessoaId: 'danilo-valerio',
    instagram: 'https://www.instagram.com/p/DfGWooExvVs/',
  },
  multimodais: {
    programa: 'PIBIC 2026/2027',
    titulo: 'Modelos multimodais baseados em biomarcadores clínicos e sinais eletrofisiológicos para rastreio e monitoramento de declínio cognitivo',
    pessoaId: 'shara-isabell',
    instagram: 'https://www.instagram.com/p/DfGW4L6xTpy/',
  },
};

const ptBR = {
  fechar: 'Fechar notícia',
  titulo: 'Aprovações no PROBEX e no PIBIC 2026/2027',
  subtitulo: 'Extensão e iniciação científica: o NeuroComp amplia sua atuação no ciclo 2026/2027.',
  resumo: 'Membros do NeuroComp tiveram três projetos aprovados: um projeto de extensão no PROBEX e dois projetos de iniciação científica no PIBIC. As propostas aproximam neurociência computacional, inteligência artificial e saúde, dentro e fora da universidade.',
  lista: {
    etiqueta: 'Projetos aprovados',
    titulo: 'Três projetos para o ciclo 2026/2027',
    verPostagem: 'Ver no Instagram',
    novaAba: '(abre em nova aba)',
    verPerfil: (nome: string) => `Ver o perfil de ${nome} na equipe`,
  },
  aprovacoes: [
    { ...aprovacoes.extensao, tipo: 'Extensão' },
    { ...aprovacoes.datasets, tipo: 'Iniciação científica' },
    { ...aprovacoes.multimodais, tipo: 'Iniciação científica' },
  ] as Aprovacao[],
  fechamento: 'Parabéns a todos os envolvidos! Desejamos um ciclo de muito aprendizado, descobertas e colaboração.',
};

type ConteudoAprovacoes = typeof ptBR;

const en: ConteudoAprovacoes = {
  fechar: 'Close story',
  titulo: 'Projects approved in PROBEX and PIBIC 2026/2027',
  subtitulo: 'Outreach and undergraduate research: NeuroComp expands its work in the 2026/2027 cycle.',
  resumo: 'NeuroComp members had three projects approved: one outreach project in PROBEX and two undergraduate research projects in PIBIC. The proposals bring together computational neuroscience, artificial intelligence, and health, both inside and outside the university.',
  lista: {
    etiqueta: 'Approved projects',
    titulo: 'Three projects for the 2026/2027 cycle',
    verPostagem: 'View on Instagram',
    novaAba: '(opens in a new tab)',
    verPerfil: (nome) => `View ${nome}’s profile on the team`,
  },
  aprovacoes: [
    { ...aprovacoes.extensao, tipo: 'Outreach' },
    { ...aprovacoes.datasets, tipo: 'Undergraduate research' },
    { ...aprovacoes.multimodais, tipo: 'Undergraduate research' },
  ],
  fechamento: 'Congratulations to everyone involved! We wish you a cycle full of learning, discoveries, and collaboration.',
};

export const conteudoAprovacoes: Record<Idioma, ConteudoAprovacoes> = { 'pt-BR': ptBR, en };
