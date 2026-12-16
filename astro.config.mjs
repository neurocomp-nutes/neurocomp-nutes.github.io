// @ts-check
import { defineConfig } from 'astro/config';

// <-------------------CONFIGURAÇÃO DO SITE------------------->

// https://astro.build/config
export default defineConfig({
  // Endereço público usado pelo Astro para gerar URLs do site.
  site: 'https://neurocomp-nutes.github.io',

  // <-------------------IDIOMAS------------------->
  // O português fica na raiz (/) e o inglês em /en/. Tudo é gerado no build,
  // sem JavaScript extra no navegador. Veja src/i18n/LEIA-ME.md.
  i18n: {
    locales: ['pt-BR', 'en'],
    defaultLocale: 'pt-BR',
    routing: { prefixDefaultLocale: false },
  },

  // <-------------------ENDEREÇOS ANTIGOS------------------->
  // A notícia da premiação virou pop-up na página inicial; os links antigos continuam funcionando.
  redirects: {
    '/noticias/premiacao-tripla-ccnec': '/#premiacao-tripla-ccnec',
    '/en/noticias/premiacao-tripla-ccnec': '/en/#premiacao-tripla-ccnec',
  },
});