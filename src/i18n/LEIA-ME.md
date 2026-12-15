# Versão em inglês do site

O site é gerado em dois idiomas no build: português na raiz (`/`) e inglês em `/en/`.
Não há tradução automática nem JavaScript extra no navegador: cada versão é HTML estático.

## Onde fica cada texto

| O quê | Arquivo |
|---|---|
| Rótulos da interface (menu, botões, acessibilidade) | `textos.ts` |
| Textos de cada página | `paginas/*.ts` (início, linha, produção, notícia) |
| Termos curtos repetidos (interesses, prêmios, modalidades, áreas temáticas) | `glossario.ts` |
| Linhas de pesquisa, produções, alumni, grupos da equipe | `en/*.ts` |
| Quais páginas já têm versão em inglês | `idiomas.ts` (`rotasTraduzidas`) |

Os dados em `src/data/` continuam sendo a fonte em português. Os arquivos de `en/` guardam só os
textos traduzidos, identificados pelo `id` ou `slug` do registro original.

## Tarefas comuns

**Cadastrar um membro com um interesse novo.** Se o termo ainda não estiver em `glossario.ts`,
o build para e mostra a mensagem `Termo sem tradução para o inglês: "..."`. Adicione o termo lá.

**Cadastrar uma produção.** Adicione a tradução em `en/producoes.ts` com o mesmo `id`.
O build indica qualquer campo que esteja faltando.

**Mudar um texto de uma linha de pesquisa.** Altere o português em `src/data/linhasPesquisa.ts` e o
inglês em `en/linhasPesquisa.ts`. A tradução tem a mesma forma do original: se um campo ou item de
lista existir só em um dos lados, o build para e aponta o caminho exato (ex.: `memoria.sublinhas[1].foco`).

**Traduzir uma página nova.**
1. Mova o conteúdo da página para um componente em `src/components/paginas/`, como foi feito com `PaginaInicial.astro`.
2. Crie o arquivo equivalente em `src/pages/en/`.
3. Adicione a rota em `rotasTraduzidas`, em `idiomas.ts`. Os links do site passam a apontar para a versão em inglês sozinhos.

## Qualidade da tradução

- Inglês americano (*aging*, *modeling*, *behavior*).
- Nomes próprios ficam no original: NeuroComp, NUTES, UEPB, CCNeC, Cidade Madura, nomes de eventos.
- Termos técnicos seguem o glossário, para que a mesma palavra seja sempre traduzida do mesmo jeito.
- As traduções de produções científicas são rascunhos até serem revisadas pelos autores.
- Na versão em inglês, a citação sai no padrão APA, com o título original e a tradução entre colchetes.
  Em português continua a ABNT.
- Links para páginas ainda não traduzidas mostram "(in Portuguese)".
