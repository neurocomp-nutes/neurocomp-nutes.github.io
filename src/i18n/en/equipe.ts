import type { GrupoMembro } from '../../data/membros';

// <-------------------GRUPOS DA EQUIPE EM INGLÊS------------------->
// A ordem e os títulos em português continuam em src/data/membros.ts.
// Record exige um título para cada grupo: um grupo novo sem tradução gera erro de tipo.
export const gruposEquipeEn: Record<GrupoMembro, string> = {
  coordenacao: 'Coordination',
  gerencia: 'Management',
  doutores: 'PhD Researchers',
  mestres: 'Master’s Degree Holders',
  mestrandos: 'Master’s Students',
  graduados: 'Bachelor’s Degree Holders',
  graduandos: 'Undergraduate Students',
};
