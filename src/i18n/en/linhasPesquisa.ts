import type { LinhaPesquisa, Midia } from '../../data/linhasPesquisa';
import type { Traducao } from '../sobrepor';

// <-------------------LINHAS DE PESQUISA EM INGLÊS------------------->
// A chave é o slug da linha (src/data/linhasPesquisa.ts). Cada tradução tem a mesma forma do
// original, só com os textos; listas seguem a mesma ordem e o mesmo tamanho.
// Caminhos de imagens, ids, links e referências bibliográficas vêm do original.
// Rascunho de tradução: revisar com a equipe de cada linha antes de divulgar.
export type TraducaoLinha = Traducao<LinhaPesquisa>;

const visualizacoesMemoria: Traducao<Midia>[] = [
  {
    alt: 'Functional brain connectivity matrix shown over time',
    legenda: 'Functional connectivity matrix (wPLI) over time',
  },
  {
    alt: 'Graph-theory representation of a brain network’s topology',
    legenda: 'Brain network topology (graph theory)',
  },
  {
    alt: 'Dynamic brain connectivity estimated from EEG signals',
    legenda: 'Dynamic connectivity estimated from EEG',
  },
];

const fotosCidadeMadura: Traducao<Midia>[] = [
  {
    alt: 'Two team members in lab coats fit an EEG headset on a participant seated in an armchair.',
    legenda: 'Fitting the wearable EEG headset on a participant',
  },
  {
    alt: 'Laptop showing the EEG sensor map while the participant, wearing the headset, waits seated in the background.',
    legenda: 'Real-time EEG signal check during a recording session',
  },
  {
    alt: 'Team members in lab coats position the headset on a participant seated at a table with a laptop.',
    legenda: 'EEG data collection with the NeuroComp team',
  },
];

const emotiv = {
  nome: 'EEG · Emotiv EPOC X',
  categoria: 'Equipment',
  descricao: 'Headset used to record the brain’s electrical activity and support EEG signal analysis.',
  credito: 'Image: EMOTIV',
};

const polar = {
  nome: 'Polar H10 · HRV',
  categoria: 'Equipment',
  descricao: 'Heart sensor used in data collection for heart rate variability (HRV) analysis.',
  credito: 'Image: Polar',
};

export const linhasPesquisaEn: Record<string, TraducaoLinha> = {
  memoria: {
    nome: 'Memory',
    subtitulo: 'Cognition, aging, and community',
    resumo: 'The study of memory and cognitive aging, combining assessments and neurophysiological signals with work in community settings.',
    temas: ['Cognition', 'Aging', 'Neurotechnology'],
    apresentacao: 'The Memory line brings together neuroscience, cognitive assessment, and data analysis to investigate aging. The work combines information on life history, emotional aspects, and physiological recordings, taking each participant’s context into account.',
    pesquisas: [
      { titulo: 'Memory and aging', descricao: 'How does cognitive performance relate to memory complaints, daily life, and life history?' },
      { titulo: 'Signals and cognition', descricao: 'What relationships can be investigated between cognitive assessments, the brain’s electrical activity, and heart rate variability?' },
      { titulo: 'Data analysis', descricao: 'How can assessments and neurophysiological signals be integrated, with attention to recording quality and the interpretation of results?' },
    ],
    objetivo: 'To develop predictive models that view the individual as an integrated system, combining neurophysiological activity, autonomic regulation, cognitive performance, and emotional states to support the prediction and identification of people with cognitive decline and dementia.',
    nomeCompleto: 'Neurocomputational Mechanisms of Cognitive Aging with an Emphasis on Memory',
    sublinhas: [
      {
        titulo: 'Clinical Prediction and Multimodal Biomarkers in Dementia',
        foco: 'Translational research focused on screening, monitoring, and predicting the progression of cognitive decline, turning biological signatures into clinical tools for early detection.',
        objetivo: 'To develop predictive models that view the individual as an integrated system, combining neurophysiological activity, autonomic regulation, cognitive performance, and emotional states to support the prediction and identification of people with cognitive decline and dementia.',
        perguntas: [
          'Which EEG parameters and biomarkers are most effective at distinguishing cognitively healthy people from those with cognitive impairment?',
          'How can we develop Explainable Artificial Intelligence algorithms that ensure the model’s clinical decisions reflect real neurophysiological signatures that health professionals can interpret?',
          'What predictive gain comes from replacing classical spectral markers with multivariate signatures that combine brain connectivity and nonlinear dynamics?',
          'How can psychological assessment map the mediation pathway between depressive symptoms, sleep quality, and cognitive performance in the predementia stage?',
        ],
        overview: {
          alt: 'Infographic for Subline 1 on clinical prediction and multimodal biomarkers in dementia',
        },
      },
      {
        titulo: 'Network Dynamics and Neural Information Decoding in Aging',
        foco: 'The study of the physical and mathematical principles that govern information processing in the brain. This subline is the theoretical and methodological engine of Subline 1, providing the mechanistic foundations and algorithms that explain why clinical biomarkers work.',
        importancia: 'Imagine living through a meaningful moment, such as a long conversation with a loved one. To store that experience, the brain needs to “translate,” or encode, everything it perceives (the sound of the words, the facial expressions, the emotions) into electrical signals, linking that information to form a memory. Later, when that memory is retrieved, different parts of the brain work together to “read,” or decode, those signals, recreating the scene in the mind.\n\nIn dementia, this is exactly the process that starts to fail. The brain’s electrical network loses its synchrony and the signal becomes noisy, making the recreation of the memory slow, fragmented, or blocked. That is why the studies in Subline 2 are crucial: they use mathematics to map exactly how, when, and where these “reading errors” and short circuits occur in the early stages of neurodegeneration. Without first deciphering this language of failure, the clinically focused algorithms of Subline 1 would simply be searching for patterns in the dark. Understanding how the memory network breaks apart is what teaches Artificial Intelligence to look at a patient’s electroencephalogram and detect cognitive impairment more accurately, opening a window to intervene long before the disease progresses irreversibly to Alzheimer’s.',
        blocos: [
          {
            titulo: 'Neural Encoding and Decoding',
            descricao: 'Investigating how the brain processes, stores, and retrieves information, with a focus on semantic processing, speech, and the formation of memory engrams. Computational models that decode mental states from EEG help reveal how cognitive representations degrade with aging and generate high-resolution predictive biomarkers for the models in Subline 1.',
          },
          {
            titulo: 'Brain Connectivity and Information Integration',
            descricao: 'Mapping the brain’s functional and structural interactions using graph theory and phase-amplitude coupling. This modeling explains, at the network level, the disorganization and connectivity failures seen in patients with mild cognitive impairment, providing biological validation for the clinical data.',
          },
          {
            titulo: 'Neuronal Population Modeling and Complexity',
            descricao: 'In silico simulation of neural network dynamics to reproduce macroscopic oscillatory behavior. Mathematical modeling of brain resilience to neurodegeneration underpins the use of nonlinear dynamics and spectral slowing metrics in the clinical prediction of Alzheimer’s disease.',
          },
        ],
        overview: {
          alt: 'Infographic for Subline 2 on network dynamics and neural information decoding in aging',
        },
        visualizacoes: visualizacoesMemoria,
      },
    ],
    situacaoAtual: 'Data collection began on August 24, 2026, with sessions every two weeks.',
    projetoExtensao: {
      titulo: 'Launch of the Cidade Madura outreach project',
      data: 'August 24, 2026',
      resumo: 'On August 24, 2026, we began data collection for Cidade Madura, an outreach project that brings cognitive monitoring to older adults living in the Cidade Madura residential community. The project combines standardized cognitive assessment, accessible neurotechnology, and health promotion activities, and strengthens the bond between the university and the community.',
      objetivos: [
        'Follow at least 30 older adults over two cycles of cognitive assessment and wearable EEG monitoring.',
        'Hold at least six educational and cognitive stimulation activities, such as workshops, discussion circles, and cognitive stimulation sessions, with about 60 participants, including older adults, family members, and the community.',
        'Promote healthy aging and self-care.',
      ],
      etapas: [
        'EEG recording with simultaneous heart rate variability (HRV) recording, lasting about 20 minutes.',
        'Sociodemographic questionnaire and MoCA cognitive screening, lasting about 40 minutes.',
        'Clinical interview and DASS-21, lasting about 45 minutes. The interview helps us understand each person’s context, self-perception, and the impact on daily life.',
      ],
      detalheColeta: 'Sessions take place every two weeks, with a complete assessment across all three stages for three older adults per collection day. Supervision is provided by a PhD candidate in Physiotherapy (UFRN) and a psychology professional. Splitting the stages reduces the bias of having many different assessors.',
      contribuicoes: [
        'Individual report. Each participant receives a personal report, in plain language, analyzing their own results: cognitive screening, emotional symptoms, and brain (EEG) and heart (HRV) activity.',
        'Referrals based on integrated analysis. Cognitive, emotional, EEG, and HRV results are interpreted together. When this integrated picture indicates a need, the person is referred to appropriate follow-up care.',
        'Follow-up over time. The two assessment cycles let each person track their own changes and help detect early signs of decline while there is still room to act.',
        'Benefits for the whole community. The Cidade Madura community receives regular cognitive monitoring, educational and cognitive stimulation activities open to residents and family members, and access to a neurotechnology rarely available outside research centers.',
      ],
      resultadosEsperados: [
        'Identify early signs of cognitive decline.',
        'Encourage ongoing participation in the activities.',
        'Build a data repository for longitudinal follow-up.',
      ],
      fechamento: 'The project also aims to improve care and expand access to neurotechnology for older adults.',
      galeria: fotosCidadeMadura,
    },
    extensao: 'In the project on cognitive monitoring in aging, community work includes Cidade Madura. Clinical interviews, questionnaires, and physiological recordings make up the assessment and support the feedback given to participants. Screening guides follow-up care and is not, on its own, a diagnosis.',
    membros: [
      {
        vinculo: 'Volunteer outreach member · Psychology',
        funcao: 'Project manager. Responsible for the quality review of reports and for managing data collection and the research line.',
      },
      {
        vinculo: 'Outreach fellow · Psychology',
        funcao: 'Research on Alzheimer’s disease and aging. Conducts the clinical interview and DASS-21 and prepares the cognitive screening feedback report.',
      },
      {
        vinculo: 'Volunteer outreach member · Computer Science',
        funcao: 'Research on Alzheimer’s disease and aging. Collects and analyzes EEG data and manages and organizes these data.',
      },
      {
        vinculo: 'Volunteer outreach member · Psychology',
        funcao: 'Research on Alzheimer’s disease and aging. Administers the MoCA and the sociodemographic questionnaire and prepares the cognitive screening feedback report.',
      },
      {
        vinculo: 'Volunteer outreach member · Computer Science',
        funcao: 'Research on Alzheimer’s disease biomarkers, channel density, and data processing methods.',
      },
      {
        vinculo: 'Volunteer outreach member · Computer Science',
        funcao: 'Research on Alzheimer’s disease biomarkers, channel density, and data processing methods.',
      },
    ],
    instrumentos: [
      { nome: 'Clinical interview (anamnesis)', categoria: 'Assessment', descricao: 'Interview to learn about the participant’s clinical history, complaints, and aspects of daily life.', versao: 'Adapted' },
      { nome: 'Sociodemographic questionnaire', categoria: 'Assessment', descricao: 'Gathers information on education, occupation, and life context to put the assessment in context.', versao: 'Developed by the group' },
      { nome: 'MoCA-BR', categoria: 'Assessment', descricao: 'Cognitive screening instrument used together with the other information from the assessment.' },
      {
        nome: 'DASS-21',
        categoria: 'Assessment',
        descricao: 'Self-report questionnaire on symptoms of depression, anxiety, and stress.',
        versao: 'Brazilian adaptation by Vignola and Tucci (2014)',
      },
      emotiv,
      polar,
    ],
  },

  dor: {
    nome: 'Pain',
    subtitulo: 'Pain experience and neuromodulation',
    resumo: 'Research on pain and its impact on everyday life, bringing together assessment, neurotechnology, and outreach activities.',
    temas: ['Pain', 'Neuromodulation', 'Quality of Life'],
    apresentacao: 'The Pain line links the study of the pain experience with health assessments and physiological recordings. Research and outreach bring together knowledge about pain, its impact on daily life, and the use of neurotechnologies.',
    pesquisas: [
      { titulo: 'Pain and daily life', descricao: 'How does the experience of pain relate to quality of life and to physical and emotional aspects?' },
      { titulo: 'Neuromodulation', descricao: 'How can we investigate responses to transcutaneous auricular vagus nerve stimulation (taVNS) in the context of pain?' },
      { titulo: 'Physiological signals', descricao: 'How can EEG and heart rate variability recordings contribute to the study of pain?' },
    ],
    objetivo: 'To provide neurophysiological follow-up of pain in patients treated at the Pain Clinic of the State University of Paraíba (UEPB), by integrating electroencephalographic (EEG) assessment, monitoring of therapeutic interventions, and assessment of clinical, functional, and emotional indicators, in order to monitor treatment response and contribute to personalized care.',
    perguntas: [
      'Which neurophysiological patterns identified by EEG are associated with the clinical characteristics and pain experience of patients with chronic pain?',
      'What changes in EEG parameters can be observed after therapeutic interventions?',
      'Are neurophysiological changes associated with changes in pain intensity, functioning, and emotional aspects?',
      'Can integrating clinical and neurophysiological data help identify patterns of therapeutic response?',
      'How can neurophysiological assessment technologies support chronic pain self-management, improve follow-up, and individualize care for patients with chronic pain?',
    ],
    publico: 'The target audience is patients with chronic pain, especially those with temporomandibular disorder (TMD), bruxism, and orofacial pain. It also includes people referred by the UEPB Pain Clinic, partner health services, and the community served by the Physiotherapy Teaching Clinic.',
    locais: [
      'UEPB Pain Clinic, Department of Dentistry, Campus I, Campina Grande, PB.',
      'UEPB Physiotherapy Teaching Clinic, Department of Physiotherapy, Campus I, Campina Grande, PB.',
    ],
    parceiros: ['State University of Paraíba (UEPB)', 'Center for Strategic Technologies in Health (NUTES/UEPB)'],
    atividades: [
      'Clinical and sociodemographic assessments of patients.',
      'Neurophysiological data collection using EEG.',
      'Longitudinal follow-up of patients before and after therapeutic interventions.',
      'Monitoring of responses to neuromodulation interventions.',
      'Administration of instruments to assess pain, functioning, quality of life, and emotional aspects.',
      'Organization, processing, and analysis of clinical and neurophysiological data.',
      'Preparation of informative reports and educational materials.',
      'Health education activities on pain neuroscience, self-care, and treatment adherence.',
    ],
    situacaoAtual: 'The project is currently underway, with patient assessment and follow-up, collection and organization of clinical and neurophysiological data, analysis of the information obtained, and preparation of informative materials. Follow-up of patients undergoing therapeutic interventions is also in progress, seeking to integrate the results of clinical assessments with neurophysiological recordings.',
    galeriaExtensao: [
      {
        alt: 'Participant lying down during auricular stimulation, with a taVNS device and a phone beside her showing physiological data.',
        legenda: 'taVNS session with physiological data monitoring',
      },
      {
        alt: 'Participant wearing an EEG headset while team members follow the recording on a laptop.',
        legenda: 'EEG recording monitored by the team',
      },
      {
        alt: 'Participant wearing an EEG headset facing a team member and a laptop during data collection.',
        legenda: 'EEG data collection in a clinical setting',
      },
      {
        alt: 'Patient talking with health professionals around a table in a clinic.',
        legenda: 'Conversation with a patient during an outreach activity',
      },
      {
        alt: 'NeuroDyn device and a phone displaying a heart rate variability chart during HRV monitoring.',
        legenda: 'HRV monitoring during taVNS',
      },
    ],
    extensao: 'Outreach work combines questionnaire-based assessment, physiological recordings, and neuromodulation activities. The instruments help track different dimensions of the pain experience and bring research closer to the community’s needs.',
    membros: [
      {
        vinculo: 'Prof., PhD · Coordination',
        funcao: 'Coordinator of the Affiliated Project.',
      },
      {
        vinculo: 'Manager · Physiotherapist, MSc',
        funcao: 'Supervises data collection and educational materials, and helps with analysis and the preparation of informative reports.',
      },
      {
        vinculo: 'Manager · Medicine',
        funcao: 'Supervises data collection and educational materials, and helps with data analysis.',
      },
      {
        vinculo: 'Outreach fellow · Physiotherapy',
        funcao: 'Collects and analyzes data on aspects of chronic pain, prepares informative reports, and produces health education materials.',
      },
      {
        vinculo: 'Volunteer · Psychology',
        funcao: 'Collects and analyzes data on emotional aspects, prepares informative reports, and produces health education materials.',
      },
      {
        vinculo: 'Volunteer outreach member · Computer Science',
        funcao: 'Collects and analyzes electroencephalography data.',
      },
      {
        vinculo: 'Volunteer outreach member · Computer Science',
        funcao: 'Collects and analyzes electroencephalography data.',
      },
    ],
    colaboradores: [
      {
        nome: 'Prof. Ana Isabella Arruda Meira Ribeiro, PhD',
        vinculo: 'General coordination',
        funcao: 'General coordinator of the Institutional Pain Clinic Outreach Program.',
      },
    ],
    instrumentos: [
      { nome: 'PainDetect', categoria: 'Assessment', descricao: 'Questionnaire to assess aspects related to neuropathic pain.', versao: 'Validated Brazilian version' },
      { nome: 'Pain Catastrophizing Scale (PCS)', categoria: 'Assessment', descricao: 'Explores thoughts and feelings related to the experience of pain.', versao: 'Original structure by Sullivan, Bishop, and Pivik (1995)' },
      { nome: 'PROMIS-29', categoria: 'Assessment', descricao: 'Self-report profile covering different health domains, including physical function, sleep, and pain interference.', versao: 'Adult Profile v2.0 (Profile 29)' },
      { nome: 'SF-36', categoria: 'Assessment', descricao: 'Questionnaire used to assess health-related quality of life.', versao: 'Validated Brazilian version' },
      emotiv,
      {
        nome: 'EEG · iCelera',
        categoria: 'Equipment',
        descricao: 'Electroencephalography equipment used to record the brain’s electrical activity.',
      },
      polar,
      {
        nome: 'taVNS',
        categoria: 'Technique',
        descricao: 'Transcutaneous auricular vagus nerve stimulation, used in the line’s neuromodulation activities.',
        credito: 'Photo: NeuroComp collection',
      },
    ],
  },
};
