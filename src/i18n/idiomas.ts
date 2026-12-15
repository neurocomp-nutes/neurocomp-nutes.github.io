import { linhasPesquisa } from '../data/linhasPesquisa';

// <-------------------IDIOMAS DO SITE------------------->
// Mantenha esta lista igual à de astro.config.mjs (i18n.locales).
export const idiomas = ['pt-BR', 'en'] as const;
export type Idioma = (typeof idiomas)[number];
export const idiomaPadrao: Idioma = 'pt-BR';

// <-------------------PÁGINAS JÁ TRADUZIDAS------------------->
// Ao traduzir uma página, crie o arquivo em src/pages/en/ e adicione a rota aqui.
// Os links do site passam a apontar para a versão em inglês automaticamente.
export const rotasTraduzidas = [
  '/',
  '/producao-cientifica/',
  '/noticias/premiacao-tripla-ccnec/',
  ...linhasPesquisa.map((linha) => `/linha-pesquisa/${linha.slug}/`),
];

// Astro.currentLocale devolve o idioma da URL; qualquer valor diferente de "en" é português.
export function idiomaAtual(locale: string | undefined): Idioma {
  return locale === 'en' ? 'en' : 'pt-BR';
}

// Garante a barra final, como nas URLs geradas pelo build ("/sobre" vira "/sobre/").
function comBarraFinal(caminho: string): string {
  return caminho.endsWith('/') ? caminho : `${caminho}/`;
}

// Remove o prefixo do idioma: "/en/producao-cientifica/" vira "/producao-cientifica/".
export function caminhoSemIdioma(caminho: string): string {
  const normalizado = comBarraFinal(caminho);
  return normalizado.startsWith('/en/') ? normalizado.slice(3) : normalizado;
}

export function temTraducao(caminho: string): boolean {
  return rotasTraduzidas.includes(caminhoSemIdioma(caminho));
}

// <-------------------LINKS INTERNOS------------------->
// Recebe um link em português ("/producao-cientifica/#id") e devolve o destino no idioma pedido.
// Enquanto a página não tiver tradução, o link continua em português e emPortugues avisa o leitor.
export function localizar(destino: string, idioma: Idioma): { href: string; emPortugues: boolean } {
  if (idioma === 'pt-BR' || !destino.startsWith('/')) return { href: destino, emPortugues: false };

  const [caminho, ancora] = destino.split('#');
  const caminhoNormalizado = comBarraFinal(caminho || '/');
  const sufixo = ancora === undefined ? '' : `#${ancora}`;

  if (!rotasTraduzidas.includes(caminhoNormalizado)) return { href: destino, emPortugues: true };
  return { href: `/en${caminhoNormalizado}${sufixo}`, emPortugues: false };
}

export function inicioDoIdioma(idioma: Idioma): string {
  return idioma === 'en' ? '/en/' : '/';
}
