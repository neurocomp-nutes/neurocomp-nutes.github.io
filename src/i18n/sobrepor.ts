// <-------------------TRADUÇÃO DE OBJETOS ESTRUTURADOS------------------->
// Usado para dados com muitos textos aninhados, como as linhas de pesquisa.
// A tradução tem a mesma forma do original, mas só com os campos de texto:
// caminhos de arquivos, ids, links e números vêm sempre do original.

// Campos que nunca são traduzidos.
const camposFixos = new Set(['slug', 'logo', 'src', 'id', 'imagem', 'fonte', 'posicao', 'modelo', 'referencia']);
type CampoFixo = 'slug' | 'logo' | 'src' | 'id' | 'imagem' | 'fonte' | 'posicao' | 'modelo' | 'referencia';

// Forma esperada da tradução de um tipo T: mesmos campos de texto, listas com o mesmo tamanho.
export type Traducao<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Traducao<U>[]
    : T extends object
      ? { [K in keyof T as K extends CampoFixo ? never : T[K] extends number | boolean | undefined ? never : K]: Traducao<NonNullable<T[K]>> }
      : never;

// Aplica a tradução sobre o original e interrompe o build se algum texto ficar sem tradução,
// se uma lista tiver tamanho diferente ou se a tradução tiver um campo que não existe no original.
export function sobrepor<T>(original: T, traducao: unknown, onde: string): T {
  return aplicar(original, traducao, onde) as T;
}

function aplicar(original: unknown, traducao: unknown, caminho: string): unknown {
  if (typeof original === 'string') {
    if (typeof traducao !== 'string' || !traducao.trim()) {
      throw new Error(`Falta a tradução em inglês de ${caminho}.`);
    }
    return traducao;
  }

  if (Array.isArray(original)) {
    if (!Array.isArray(traducao) || traducao.length !== original.length) {
      throw new Error(`A lista ${caminho} precisa ter ${original.length} itens na tradução em inglês.`);
    }
    return original.map((item, indice) => aplicar(item, traducao[indice], `${caminho}[${indice}]`));
  }

  if (original && typeof original === 'object') {
    if (!traducao || typeof traducao !== 'object') {
      throw new Error(`Falta a tradução em inglês de ${caminho}.`);
    }
    const traduzido = traducao as Record<string, unknown>;
    for (const chave of Object.keys(traduzido)) {
      if (!(chave in original)) throw new Error(`O campo ${caminho}.${chave} da tradução não existe no original.`);
    }
    return Object.fromEntries(
      Object.entries(original).map(([chave, valor]) => [
        chave,
        camposFixos.has(chave) || typeof valor !== 'string' && typeof valor !== 'object'
          ? valor
          : aplicar(valor, traduzido[chave], `${caminho}.${chave}`),
      ]),
    );
  }

  return original;
}
