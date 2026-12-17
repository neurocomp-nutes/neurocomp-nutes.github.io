// @ts-check
import { defineConfig } from 'astro/config';
import { idiomas, idiomaPadrao } from './src/i18n/idiomas.ts';

// <-------------------CONFIGURAÇÃO DO SITE------------------->

// https://astro.build/config
export default defineConfig({
  // Endereço público usado pelo Astro para gerar URLs do site.
  site: 'https://neurocomp-nutes.github.io',

  // <-------------------IDIOMAS------------------->
  // O português fica na raiz (/) e o inglês em /en/. Tudo é gerado no build,
  // sem JavaScript extra no navegador. Veja src/i18n/LEIA-ME.md.
  // A lista de idiomas fica só em src/i18n/idiomas.ts, usada aqui e pelo site.
  i18n: {
    locales: [...idiomas],
    defaultLocale: idiomaPadrao,
    routing: { prefixDefaultLocale: false },
  },

  // <-------------------ENDEREÇOS ANTIGOS------------------->
  // A notícia da premiação virou pop-up na página inicial; os links antigos continuam funcionando.
  redirects: {
    '/noticias/premiacao-tripla-ccnec': '/#premiacao-tripla-ccnec',
    '/en/noticias/premiacao-tripla-ccnec': '/en/#premiacao-tripla-ccnec',
  },
});