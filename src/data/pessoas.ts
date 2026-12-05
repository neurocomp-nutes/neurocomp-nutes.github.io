import { alumni, type ExIntegrante } from './alumni';
import { membros, type Membro } from './membros';

// <-------------------CONSULTA DE PESSOAS------------------->
export function validarIdsPessoas(): void {
  const idsMembros = new Set(membros.map((membro) => membro.id));
  const idsAlumni = new Set(alumni.map((pessoa) => pessoa.id));

  for (const id of idsAlumni) {
    if (idsMembros.has(id)) throw new Error(`O id "${id}" está cadastrado em membros e em alumni`);
  }
}

export function encontrarPessoa(id: string):
  | { tipo: 'membro'; pessoa: Membro; ancora: string }
  | { tipo: 'alumni'; pessoa: ExIntegrante; ancora: string }
  | undefined {
  const membro = membros.find((pessoa) => pessoa.id === id);
  if (membro) return { tipo: 'membro', pessoa: membro, ancora: `/#membro-${id}` };

  const exIntegrante = alumni.find((pessoa) => pessoa.id === id);
  if (exIntegrante) return { tipo: 'alumni', pessoa: exIntegrante, ancora: `/#alumni-${id}` };

  return undefined;
}
