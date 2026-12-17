import type { Idioma } from './idiomas';

// <-------------------GLOSSÁRIO PORTUGUÊS → INGLÊS------------------->
// Termos curtos que se repetem nos dados: interesses de pesquisa, temas das linhas, prêmios.
// Um termo é traduzido uma única vez e vale para todo o site, o que mantém a terminologia consistente.
// A busca ignora maiúsculas e minúsculas: "Aprendizado de Máquina" e "Aprendizado de máquina" são o mesmo termo.
// Convenção: inglês americano (aging, modeling, behavior).

const termos: Record<string, string> = {
  // Áreas e métodos
  'Aprendizado de máquina': 'Machine Learning',
  'Aprendizado de máquina aplicado': 'Applied Machine Learning',
  'Machine Learning': 'Machine Learning',
  'Inteligência Artificial': 'Artificial Intelligence',
  'Ciência de Dados': 'Data Science',
  'Engenharia de Software': 'Software Engineering',
  'Desenvolvimento de Software': 'Software Development',
  'Sistemas Inteligentes': 'Intelligent Systems',
  'Dispositivos Médicos': 'Medical Devices',
  'Tecnologias aplicadas à saúde': 'Health Technologies',
  'Neurociência': 'Neuroscience',
  'Neurociência Computacional': 'Computational Neuroscience',
  'Neurociência da Dor': 'Pain Neuroscience',
  'Neurociência da Adicção': 'Neuroscience of Addiction',
  'Modelagem de Processos Cognitivos': 'Cognitive Process Modeling',
  'Processos Cognitivos': 'Cognitive Processes',
  'Processamento de Sinais Neurofisiológicos': 'Neurophysiological Signal Processing',
  'Neurotecnologia': 'Neurotechnology',
  'Neuromodulação': 'Neuromodulation',
  'Neuropsicologia': 'Neuropsychology',
  'Psicopatologia': 'Psychopathology',
  'Psicometria': 'Psychometrics',
  'Medicina': 'Medicine',
  'Fisioterapia': 'Physiotherapy',

  // Sinais e medidas
  'Eletroencefalograma': 'Electroencephalography',
  'Eletroencefalografia (EEG)': 'Electroencephalography (EEG)',
  'Eletromiograma': 'Electromyography',
  'Interfaces cérebro-computador (BCI)': 'Brain-Computer Interfaces (BCI)',
  'BCI': 'BCI',
  'Biomarcador': 'Biomarkers',
  'Conectividade': 'Connectivity',
  'Decodificação': 'Decoding',
  'Função Neuromuscular': 'Neuromuscular Function',

  // Temas
  'Memória': 'Memory',
  'Cognição': 'Cognition',
  'Comprometimento cognitivo': 'Cognitive Impairment',
  'Envelhecimento': 'Aging',
  'Dor': 'Pain',
  'Dor crônica': 'Chronic Pain',
  'Saúde mental': 'Mental Health',
  'Qualidade de vida': 'Quality of Life',

  // Prêmios
  '1º lugar': '1st place',
  '2º lugar': '2nd place',
  '3º lugar': '3rd place',
  'Menção honrosa': 'Honorable mention',

  // Produção científica: modalidade, área temática e edição
  'Resumo simples': 'Short abstract',
  'Revisão de escopo': 'Scoping review',
  'Banner': 'Poster',
  'Neurociência e tecnologias': 'Neuroscience and technologies',
  'Neurociência e novas tecnologias': 'Neuroscience and new technologies',
  'Neurociência cognitiva e neuropsicologia': 'Cognitive neuroscience and neuropsychology',
  'Neurociência e saúde': 'Neuroscience and health',
  'Intervenções em neurociência clínica': 'Interventions in clinical neuroscience',
  'Dor; Reumatologia': 'Pain; Rheumatology',
  '16ª edição': '16th edition',
  '17ª edição': '17th edition',

  // Membros não humanos
  'Comer': 'Eating',
  'Dormir': 'Napping',
  'Receber Carinho': 'Getting Cuddles',
  'Impactos da Nicotina': 'Effects of Nicotine',
};

const chave = (termo: string) => termo.trim().toLocaleLowerCase('pt-BR');
const glossario = new Map(Object.entries(termos).map(([pt, en]) => [chave(pt), en]));

// Em português devolve o próprio termo. Em inglês, interrompe o build se o termo não estiver
// no glossário: assim nenhuma palavra em português aparece por engano na versão em inglês.
export function traduzirTermo(termo: string, idioma: Idioma): string {
  if (idioma === 'pt-BR') return termo;
  const traducao = glossario.get(chave(termo));
  if (!traducao) {
    throw new Error(`Termo sem tradução para o inglês: "${termo}". Adicione-o em src/i18n/glossario.ts.`);
  }
  return traducao;
}
