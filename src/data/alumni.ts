import type { LinhaSlug } from './producaoCientifica';

// <-------------------TIPOS DE EX-INTEGRANTES------------------->
export interface Periodo {
  inicio: string;
  fim: string;
}

export interface Contribuicao {
  descricao: string;
  link?: {
    href: string;
    texto: string;
  };
}

export interface ExIntegrante {
  id: string;
  nome: string;
  foto?: string;
  posicaoFoto?: string;
  periodo?: Periodo;
  formacaoNaEpoca: string;
  linhas: LinhaSlug[];
  contribuicoes: Contribuicao[];
  situacaoAtual?: string;
  lattes?: string;
  email?: string;
  github?: string;
  site?: string;
}

// <-------------------EX-INTEGRANTES------------------->
// Adicione registros após receber os dados e as autorizações correspondentes
export const alumni: ExIntegrante[] = [
  {
    id: 'marcella-lins',
    nome: 'Marcella Lins',
    foto: '/imgs/people/marcella.jpeg',
    periodo: { inicio: '2025-06', fim: '2026-06' },
    formacaoNaEpoca: 'Graduanda em Computação (UEPB)',
    linhas: [],
    contribuicoes: [
      {
        descricao: 'Participou da pesquisa e da produção da revisão de escopo que resultou na',
        link: {
          href: '/producao-cientifica/#cogcomp2026-revisao-escopo-ccn',
          texto: 'primeira publicação internacional do NeuroComp.',
        },
      },
      {
        descricao: 'Atuou no desenvolvimento de pipeline de Machine Learning para análises de sinais de EEG.',
      },
    ],
    lattes: 'http://lattes.cnpq.br/5945143365048535',
    email: 'silva.marcella@aluno.uepb.edu.br',
    github: 'https://github.com/MarcellaLins',
  },
];

export function ordenarAlumni(): ExIntegrante[] {
  return [...alumni].sort((a, b) => (b.periodo?.fim ?? '').localeCompare(a.periodo?.fim ?? ''));
}
