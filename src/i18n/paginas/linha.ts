import type { Idioma } from '../idiomas';

// <-------------------TEXTOS DA PÁGINA DE CADA LINHA DE PESQUISA------------------->
// Rótulos fixos da página. O conteúdo de cada linha vem de src/data/linhasPesquisa.ts
// (português) e src/i18n/en/linhasPesquisa.ts (inglês).

const ptBR = {
  tituloPagina: (nome: string) => `${nome} | Linhas de pesquisa | NeuroComp`,
  voltar: 'Todas as linhas de pesquisa',
  etiqueta: 'NeuroComp · Pesquisa e extensão',
  conhecaEquipe: 'Conheça a equipe ↓',
  logoAlt: (nome: string) => `Logo da linha ${nome}`,
  secoesDaLinha: (nome: string) => `Seções da linha ${nome}`,
  secoes: {
    apresentacao: 'Apresentação',
    objetivo: 'Objetivo e perguntas',
    sublinhas: 'Sublinhas',
    publico: 'Público e locais',
    atividades: 'Atividades e situação atual',
    extensao: 'Extensão',
    instrumentos: 'Instrumentos',
    equipe: 'Equipe',
  },
  apresentacao: { titulo: 'Conheça a linha', etiqueta: 'Apresentação' },
  objetivo: { titulo: 'Objetivo e perguntas de pesquisa', etiqueta: 'Objetivo', nomeCompleto: 'Linha de pesquisa:' },
  sublinhas: { titulo: 'Sublinhas de pesquisa', etiqueta: 'Frentes de investigação' },
  publico: { titulo: 'Público e locais de atuação', etiqueta: 'Comunidade', locais: 'Locais', parceiros: 'Instituições e parceiros' },
  atividades: { titulo: 'Atividades e situação atual', etiqueta: 'Acompanhamento', situacaoAtual: 'Situação atual' },
  extensao: {
    titulo: 'Ciência junto à comunidade',
    etiqueta: 'Extensão',
    objetivos: 'Objetivos',
    coleta: 'Como funciona a coleta',
    contribuicoes: 'Contribuições para as pessoas idosas e para o condomínio',
    resultados: 'Resultados esperados',
    fotosColeta: 'Fotos da coleta',
    slides: 'Slides do projeto',
    slidesAria: 'Slides do projeto Cidade Madura',
    pdfIndisponivel: 'Não foi possível exibir o PDF neste navegador.',
    baixarSlides: 'Baixar slides (PDF)',
    fotosExtensao: 'Fotos das atividades de extensão',
  },
  instrumentos: {
    titulo: 'Equipamentos e instrumentos',
    etiqueta: 'Como estudamos',
    intro: 'Avaliações, tecnologias e medidas que fazem parte do trabalho da linha.',
    ilustracao: 'Ilustração conceitual',
    ilustracaoDe: (nome: string) => `Ilustração conceitual: ${nome}`,
    modelo: 'Modelo:',
    versao: 'Versão:',
    saibaMais: 'Saiba mais na fonte ↗',
  },
  equipe: {
    titulo: (nome: string) => `Quem faz a linha ${nome}`,
    etiqueta: 'Equipe',
    colaboradores: 'Coordenação geral e colaboradores',
  },
};

type ConteudoLinha = typeof ptBR;

const en: ConteudoLinha = {
  tituloPagina: (nome) => `${nome} | Research lines | NeuroComp`,
  voltar: 'All research lines',
  etiqueta: 'NeuroComp · Research and outreach',
  conhecaEquipe: 'Meet the team ↓',
  logoAlt: (nome) => `${nome} research line logo`,
  secoesDaLinha: (nome) => `Sections of the ${nome} research line`,
  secoes: {
    apresentacao: 'Overview',
    objetivo: 'Objective and questions',
    sublinhas: 'Sublines',
    publico: 'Audience and locations',
    atividades: 'Activities and current status',
    extensao: 'Outreach',
    instrumentos: 'Instruments',
    equipe: 'Team',
  },
  apresentacao: { titulo: 'About this line', etiqueta: 'Overview' },
  objetivo: { titulo: 'Objective and research questions', etiqueta: 'Objective', nomeCompleto: 'Research line:' },
  sublinhas: { titulo: 'Research sublines', etiqueta: 'Lines of inquiry' },
  publico: { titulo: 'Audience and locations', etiqueta: 'Community', locais: 'Locations', parceiros: 'Institutions and partners' },
  atividades: { titulo: 'Activities and current status', etiqueta: 'Progress', situacaoAtual: 'Current status' },
  extensao: {
    titulo: 'Science with the community',
    etiqueta: 'Outreach',
    objetivos: 'Objectives',
    coleta: 'How data collection works',
    contribuicoes: 'Contributions to older adults and the community',
    resultados: 'Expected results',
    fotosColeta: 'Data collection photos',
    slides: 'Project slides',
    slidesAria: 'Cidade Madura project slides (in Portuguese)',
    pdfIndisponivel: 'This browser could not display the PDF.',
    baixarSlides: 'Download slides (PDF, in Portuguese)',
    fotosExtensao: 'Outreach activity photos',
  },
  instrumentos: {
    titulo: 'Equipment and instruments',
    etiqueta: 'How we study',
    intro: 'Assessments, technologies, and measures used in this line’s work.',
    ilustracao: 'Conceptual illustration',
    ilustracaoDe: (nome) => `Conceptual illustration: ${nome}`,
    modelo: 'Model:',
    versao: 'Version:',
    saibaMais: 'Learn more at the source ↗',
  },
  equipe: {
    titulo: (nome) => `The ${nome} line team`,
    etiqueta: 'Team',
    colaboradores: 'General coordination and collaborators',
  },
};

export const conteudoLinha: Record<Idioma, ConteudoLinha> = { 'pt-BR': ptBR, en };
