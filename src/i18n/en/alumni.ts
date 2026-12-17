import type { ExIntegrante } from '../../data/alumni';

// <-------------------ALUMNI EM INGLÊS------------------->
// A chave é o id da pessoa (src/data/alumni.ts). As contribuições seguem a mesma ordem do português;
// o endereço dos links vem do original, só o texto é traduzido.
export interface TraducaoAlumni {
  formacaoNaEpoca: string;
  contribuicoes: { descricao: string; textoLink?: string }[];
}

export const alumniEn: Record<ExIntegrante['id'], TraducaoAlumni> = {
  'marcella-lins': {
    formacaoNaEpoca: 'Computer Science undergraduate (UEPB)',
    contribuicoes: [
      {
        descricao: 'Took part in the research and writing of the scoping review that became',
        textoLink: 'NeuroComp’s first international publication.',
      },
      {
        descricao: 'Worked on developing a machine learning pipeline for EEG signal analysis.',
      },
    ],
  },
};
