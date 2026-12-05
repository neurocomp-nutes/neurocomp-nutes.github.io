import type { LinhaSlug } from './producaoCientifica';

// <-------------------TIPOS DE EX-INTEGRANTES------------------->
export interface Periodo {
  inicio: string;
  fim: string;
}

export interface ExIntegrante {
  id: string;
  nome: string;
  foto?: string;
  posicaoFoto?: string;
  periodo: Periodo;
  formacaoNaEpoca: string;
  linhas: LinhaSlug[];
  atuacao: string;
  situacaoAtual?: string;
  lattes?: string;
  email?: string;
  github?: string;
  site?: string;
}

// <-------------------EX-INTEGRANTES------------------->
// Adicione registros após receber os dados e as autorizações correspondentes
export const alumni: ExIntegrante[] = [];

export function ordenarAlumni(): ExIntegrante[] {
  return [...alumni].sort((a, b) => b.periodo.fim.localeCompare(a.periodo.fim));
}
