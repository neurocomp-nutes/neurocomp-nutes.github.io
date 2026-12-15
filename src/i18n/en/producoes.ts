import type { ResumoAcessivel } from '../../data/producaoCientifica';

// <-------------------PRODUÇÃO CIENTÍFICA EM INGLÊS------------------->
// A chave é o id da produção (src/data/producaoCientifica.ts).
// Autores, veículo, datas, links e identificadores vêm do original e não se repetem aqui.
// "titulo" só é necessário quando o trabalho não foi escrito em inglês.
// Nomes de eventos brasileiros (ex.: CCNeC) ficam no original, como nomes próprios.
// Modalidade, área temática, edição e prêmio são traduzidos pelo glossário (src/i18n/glossario.ts).
export interface TraducaoProducao {
  titulo?: string;
  destaque?: string;
  palavrasChave: string[];
  imagem?: { alt: string; legenda?: string };
  imagemDestaque?: { alt: string };
  // Só quando a produção tiver apresentacao.foto no original.
  fotoApresentacao?: { alt: string; legenda: string };
  resumoAcessivel: Omit<ResumoAcessivel, 'resultadosPreliminares'>;
}

// Rascunho de tradução: revisar com os autores de cada trabalho antes de divulgar.
export const producoesEn: Record<string, TraducaoProducao> = {
  'cogcomp2026-revisao-escopo-ccn': {
    palavrasChave: ['Computational Cognitive Neuroscience', 'Computational models', 'Scoping review'],
    destaque: 'NeuroComp’s first international publication',
    imagem: {
      alt: 'Graphical abstract of advances in Computational Cognitive Neuroscience from 2015 to April 2025, showing how models, cognitive topics, and research validation have evolved.',
      legenda: 'Graphical abstract of the article.',
    },
    imagemDestaque: {
      alt: 'Header of the article page on Springer Nature Link, showing the title, the journal Cognitive Computation, and open-access information.',
    },
    resumoAcessivel: {
      motivacao: 'We started from the field of Computational Cognitive Neuroscience, which combines computational models and brain research to explain functions such as memory, language, and decision-making. Because the field has grown substantially over the last decade without a systematic map of its advances, we set out to build that overview.',
      resultados: 'Following the Joanna Briggs Institute methodology and the PRISMA-ScR reporting guidelines for scoping reviews, we analyzed 104 studies retrieved from PubMed, Embase, and IEEE Xplore, the platform of the Institute of Electrical and Electronics Engineers (IEEE). We found that research output is mostly theoretical and concentrates on memory, learning, language and communication, and decision-making. We also found frequent use of recurrent neural networks and Bayesian models.',
      utilidade: 'This overview revealed gaps in the neurobiological plausibility of models, in the integration of approaches, in the generalizability of results and, above all, in translational research, which brings models into clinical practice. We also discuss future directions, such as transformers, large language models, and neuromorphic computing.',
    },
  },

  'ccnec2026-individualizacao-janela-preictal': {
    palavrasChave: ['Epilepsy', 'Electroencephalography', 'Machine learning', 'Seizure prediction', 'Wearable devices'],
    titulo: 'Individualizing the preictal window for machine learning-based epileptic seizure prediction: a study of clinical and wearable EEG data',
    imagem: {
      alt: 'Poster for the study Individualizing the preictal window for machine learning-based epileptic seizure prediction',
    },
    resumoAcessivel: {
      motivacao: 'The length of the period before an epileptic seizure (preictal) can vary between patients, which makes it hard to adopt a single time window. We retrospectively investigated how well this state can be distinguished from the period between seizures (interictal) in the electroencephalogram (EEG).',
      resultados: 'We analyzed four public EEG datasets, with 26 patients and 127 seizures, using a Random Forest classifier. We were able to estimate the individual window in 22 of the 26 patients, ranging from 6 to 29 minutes, but it did not provide a consistent advantage over fixed windows across the whole sample. On wearable EEG, the mean area under the curve (AUC) was 0.67. We also found that less rigorous validation protocols artificially inflate the AUC to nearly 1.00.',
      utilidade: 'The study shows that separating the two states depends heavily on each patient and that the way the model is validated changes the result considerably. This helps avoid overly optimistic conclusions and points to potential for investigating setups with fewer electrodes.',
    },
  },

  'ccnec2026-tiago-alzheimer': {
    palavrasChave: ['Neuroscience', 'Alzheimer’s disease', 'Artificial intelligence', 'Electroencephalography'],
    titulo: 'Explainable machine learning for Alzheimer’s disease detection using resting-state electroencephalography',
    imagem: {
      alt: 'Poster for the study Explainable machine learning for Alzheimer’s disease detection using resting-state electroencephalography',
    },
    resumoAcessivel: {
      motivacao: 'Our 2025 findings pointed to memory as a central topic in computational cognitive neuroscience, but also revealed gaps in practical application and neurobiological plausibility. The research then turned to the applied detection of Alzheimer’s disease using transparent artificial intelligence models.',
      resultados: 'Patients with Alzheimer’s disease and healthy controls were compared using resting-state EEG signals, spectral markers, and classification with subject-wise validation. The optimized model reached 70 percent discriminative ability and identified cortical slowing, increased theta power, and band ratios as the main predictors.',
      utilidade: 'Explainable artificial intelligence shows which biomarkers drive the classification and may increase the biological reliability of clinical screening tools for Alzheimer’s disease.',
    },
  },

  'ccnec2026-sono-depressao-cognicao': {
    palavrasChave: ['Sleep', 'Depressive symptoms', 'Cognitive performance', 'Older adults'],
    titulo: 'Sleep, depressive symptoms, and cognitive performance in older adults: a possible mediation pathway',
    imagem: {
      alt: 'Poster for the study on sleep, depressive symptoms, and cognitive performance in older adults',
    },
    resumoAcessivel: {
      motivacao: 'Sleep and mental health change with aging and may be related to cognitive decline. We investigated whether sleep efficiency and depressive symptoms are associated with cognitive performance in older adults.',
      resultados: 'We conducted a secondary analysis of the public RESILIENT dataset, with samples of 54 to 69 people aged 60 or older. Sleep and cognition were not directly associated (ρ = 0.12; p = 0.19), but depressive symptoms were associated with both sleep (ρ = -0.28; p = 0.01) and cognition (ρ = -0.33; p = 0.007): less efficient sleep went along with more symptoms, and more symptoms went along with poorer performance. This suggests a possible indirect association that still needs to be confirmed.',
      utilidade: 'Depressive symptoms may be a relevant target for the early prevention of cognitive decline. Because the study is cross-sectional, it does not demonstrate causation, and longitudinal studies with larger samples will be needed.',
    },
  },

  'ccnec2026-hipocampo-mente-preditiva': {
    titulo: 'The hippocampus as a central modulator in the predictive mind theory: an integrative review',
    palavrasChave: ['Hippocampus', 'Episodic memory', 'Predictive mind', 'Prediction error', 'Free energy'],
    imagem: {
      alt: 'Poster for the study The hippocampus as a central modulator in the predictive mind theory',
    },
    resumoAcessivel: {
      motivacao: 'Our earlier review on the predictive mind was extended to episodic memory, seeking to understand how the hippocampus integrates bottom-up signals and generates top-down predictions.',
      resultados: 'The integrative review described the role of the CA3 and CA1 regions in evoking predictions and processing prediction errors. Context and cholinergic activity modulate the weight given to the error and the decision between preserving or updating a past representation.',
      utilidade: 'The findings offer a unified model of the relationship between perception and memory and show how cholinergic modulation can guide new research on learning and episodic memory.',
    },
  },

  'ccnec2026-biomarcadores-dor-neuropatica': {
    titulo: 'Which EEG biomarkers best predict neuropathic pain severity? A comparative machine learning study',
    palavrasChave: ['Electroencephalography', 'Chronic neuropathic pain', 'Biomarkers', 'Computational neuroscience'],
    imagem: {
      alt: 'Poster for the study on EEG biomarkers to predict neuropathic pain severity',
    },
    resumoAcessivel: {
      motivacao: 'Neuropathic pain is assessed mainly through the patient’s subjective report. Studies use different biomarkers with different preprocessing and equipment, which makes direct comparisons difficult. This research brought these measures together in a single pipeline to identify which are most meaningful.',
      resultados: 'Under equivalent conditions, we compared five categories of biomarkers and their combination: spectral power, phase-amplitude coupling, hemispheric asymmetry, Hjorth parameters, and entropy. Phase-amplitude coupling had the best individual performance (63% accuracy), followed by entropy (51%), while the combination of measures reached 40%.',
      utilidade: 'Phase-amplitude coupling is a promising biomarker for the objective assessment of neuropathic pain, but its performance is still insufficient for clinical use. We also show that combining more features does not guarantee better prediction.',
    },
  },

  'ccnec2026-biomarcadores-processamento-dor': {
    titulo: 'Electrophysiological biomarkers of emotional and cognitive processing in chronic pain',
    palavrasChave: ['Chronic pain', 'Electroencephalography', 'Biomarkers', 'Cognitive processing', 'Emotional processing'],
    imagem: {
      alt: 'Poster for the study on electrophysiological biomarkers of emotional and cognitive processing in chronic pain',
    },
    resumoAcessivel: {
      motivacao: 'Chronic pain combines sensory, emotional, and cognitive components, but its assessment still relies mostly on subjective reports. This work sought to identify EEG markers associated with these dimensions.',
      resultados: 'The integrative review included sixteen studies. Theta, alpha, beta, and gamma oscillations, event-related potentials, functional connectivity, and microstates were associated with cognitive and emotional changes. Biological sex, anxiety, and symptom duration acted as modifying factors.',
      utilidade: 'EEG-derived biomarkers can objectively characterize emotional and cognitive dimensions of chronic pain, but they require greater standardization before clinical use.',
    },
  },

  'ccnec2026-biomarcadores-alzheimer-categorias': {
    titulo: 'Beyond spectral power: a comparative study of electroencephalogram biomarker categories using machine learning for Alzheimer’s disease screening',
    palavrasChave: ['Biomarkers', 'Electroencephalogram', 'Computational neuroscience', 'Machine learning', 'Alzheimer’s disease'],
    imagem: {
      alt: 'Poster for the comparative study of EEG biomarkers for Alzheimer’s disease screening',
    },
    resumoAcessivel: {
      motivacao: 'Most studies compare classifiers using divergent methodologies, and few clarify which physiological biomarkers offer the greatest discriminative ability under equivalent experimental conditions.',
      resultados: 'Spectral power, slowing, complexity, connectivity, synchronization, and mutual information features were evaluated in 65 participants. Connectivity and complexity achieved the best individual performance, both with 75 percent accuracy. The multivariate signature reached 81 percent.',
      utilidade: 'The results show that connectivity and nonlinear dynamics biomarkers may be more informative than traditional slowing measures and that an integrated analysis of the brain offers greater discriminative ability.',
    },
  },

  'ccnec2026-tavns-dor-cronica': {
    titulo: 'Transcutaneous auricular vagus nerve stimulation (taVNS) protocols for chronic pain: an integrative review',
    palavrasChave: ['Neuromodulation', 'VNS', 'Pain', 'taVNS'],
    imagem: {
      alt: 'Poster for the study on transcutaneous auricular vagus nerve stimulation protocols for chronic pain',
    },
    resumoAcessivel: {
      motivacao: 'We needed to understand how transcutaneous auricular vagus nerve stimulation has been applied in the treatment of chronic pain, given the diversity of stimulation parameters.',
      resultados: 'The review included 24 studies of adults who underwent taVNS. We found varied protocols for frequency, pulse width, on/off cycle, duration, and session frequency. The most common target was the cymba conchae, and adverse events were predominantly mild.',
      utilidade: 'The findings guide future research and the choice of stimulation parameters, but the heterogeneity prevents identifying a single, ideal clinical protocol.',
    },
  },

  'ccnec2026-hipervigilancia-dor': {
    titulo: 'Hypervigilance and cognitive functions in adults with chronic pain: an integrative review',
    palavrasChave: ['Chronic pain', 'Hypervigilance', 'Cognitive functions', 'Neuropsychology'],
    imagem: {
      alt: 'Poster for the study on hypervigilance and cognitive functions in adults with chronic pain',
    },
    resumoAcessivel: {
      motivacao: 'Working with people living with temporomandibular disorder and orofacial pain sparked an interest in psychological assessment and in the relationship between hypervigilance, chronic pain, and cognitive functions.',
      resultados: 'The integrative review included eight studies published between 2021 and 2026. All of them assessed hypervigilance with the Pain Vigilance and Awareness Questionnaire. Higher levels were associated with changes in attention, memory, and executive functions.',
      utilidade: 'The findings reinforce that hypervigilance may affect cognitive components of the pain experience and highlight the need to integrate psychological measures, cognitive performance, and neurophysiological markers.',
    },
  },

  'ccnec2026-eeg-alzheimer-ccl': {
    titulo: 'Electroencephalography in the detection of Alzheimer’s disease and mild cognitive impairment: an integrative review',
    palavrasChave: ['Electroencephalogram', 'Alzheimer’s disease', 'Mild cognitive impairment', 'EEG', 'Integrative review'],
    imagem: {
      alt: 'Poster for the study on electroencephalography in the detection of Alzheimer’s disease and mild cognitive impairment',
    },
    resumoAcessivel: {
      motivacao: 'Alzheimer’s disease and mild cognitive impairment call for early and accessible detection strategies. EEG was investigated as a potential tool, but methodological heterogeneity limits comparisons between studies.',
      resultados: 'The review mapped acquisition, preprocessing, spectral parameters, and connectivity. Resting-state EEG, spectral analysis, and cognitive screening distinguished controls, mild cognitive impairment, and Alzheimer’s disease, with theta slowing among the earliest markers.',
      utilidade: 'The findings point to the need to standardize EEG protocols to improve reproducibility and enable clinical use in the early detection of Alzheimer’s disease and mild cognitive impairment.',
    },
  },

  'simp-fibrorologia2026-tavns-fibromialgia': {
    titulo: 'Transcutaneous auricular vagus nerve stimulation (taVNS) protocols in fibromyalgia: parameters and clinical outcomes',
    palavrasChave: ['Fibromyalgia', 'Vagus nerve stimulation', 'Neuromodulation'],
    imagem: {
      alt: 'Poster for the study on taVNS protocols in fibromyalgia',
    },
    resumoAcessivel: {
      motivacao: 'Fibromyalgia is a central sensitization condition with limited response to conventional therapies. taVNS was investigated as a complementary alternative, given the lack of standardized protocols.',
      resultados: 'We included 8 studies, mostly small pilot or randomized trials, with heterogeneous protocols. Reported frequencies ranged from 10 to 25 Hz, pulse widths from under 250 to 500 microseconds, and sessions from 15 to 30 minutes, with 5 to 20 sessions over 1 to 4 weeks. We observed reduced pain and improvements in fibromyalgia impact, sleep, and catastrophizing (the latter associated with pain education), while results on the autonomic nervous system were inconsistent.',
      utilidade: 'The results suggest promising effects of taVNS in fibromyalgia, but heterogeneous protocols and limited samples reinforce the need for standardization and controlled trials.',
    },
  },

  'ccnec2025-mapeando-datasets': {
    titulo: 'Mapping computational neuroscience datasets and applications that use artificial intelligence models',
    palavrasChave: ['Computational Neuroscience', 'Dataset', 'Artificial Intelligence'],
    resumoAcessivel: {
      motivacao: 'We started from the growth in recordings of brain activity and in the use of artificial intelligence (AI) to analyze them. Because datasets connect these recordings to the algorithms, we investigated how a lack of standardization and organization can undermine model quality.',
      resultados: 'In the final phase of the scoping review, we mapped neuroimaging, electroencephalogram (EEG), and biomarker datasets, gathering data from healthy people and from people with mild cognitive impairment, attention-deficit/hyperactivity disorder (ADHD), autism, schizophrenia, Alzheimer’s disease, and Parkinson’s disease. We identified AI applications that use these data to recognize emotions from EEG, discover patterns of brain connectivity, track aging, and measure the progression of neurodegenerative diseases.',
      utilidade: 'With this mapping, we show how an organized catalog can help researchers choose the right data for each question. We also show that this organization supports reproducibility and the ethical use of data, and paves the way for more robust and personalized models for diagnosis and treatment.',
    },
  },

  'ccnec2025-revisao-ncc': {
    titulo: 'Understanding advances in Computational Cognitive Neuroscience over the last 10 years: a scoping review',
    palavrasChave: ['Artificial Intelligence', 'Cognitive Neuroscience', 'Machine Learning', 'Computational Neuroscience'],
    resumoAcessivel: {
      motivacao: 'To begin integrating neuroscience and computing in the study of cognition, we needed to map the scientific output of the last decade. This survey allowed us to identify the main advances and gaps in the field and to define where the group could act and contribute most meaningfully.',
      resultados: 'The review followed the PRISMA-ScR and Joanna Briggs Institute guidelines and mapped the literature from 2015 to April 2025 in PubMed, Embase, and IEEE Xplore. Among the publications identified, memory, learning, language, and decision-making accounted for the largest number of studies. Deep neural networks, supervised methods, Bayesian models, and reinforcement learning were the predominant approaches.',
      utilidade: 'The survey showed that research output is concentrated on theoretical topics and pointed to gaps in clinical applications, neurobiological validation, and integration across modalities. The findings guide future research on underexplored cognitive areas and translational applications of Computational Cognitive Neuroscience.',
    },
  },

  'ccnec2025-avancos-neurociencia-fisioterapia': {
    titulo: 'Advances of Computational Neuroscience in Neurological Physiotherapy: a scoping review protocol',
    palavrasChave: ['Technologies', 'Physiotherapy', 'Rehabilitation', 'Computational neuroscience'],
    resumoAcessivel: {
      motivacao: 'Advances in technologies applied to neurological rehabilitation contrast with the scarcity of studies that integrate these computational neuroscience tools into clinical physiotherapy practice.',
      resultados: 'The scoping review retrieved 5,788 scientific records. The protocol aims to map brain-computer interfaces, virtual reality, robotics, wearable sensors, functional neuroimaging, and non-invasive brain stimulation in populations with neurological conditions and sensorimotor deficits.',
      utilidade: 'The results will support the integration of new technologies into neurological physiotherapy, guiding future research and contributing to more effective, innovative, and personalized rehabilitation strategies.',
    },
  },

  'ccnec2025-ncc-teoria-aplicacoes': {
    titulo: 'Computational Cognitive Neuroscience: theory and applications',
    palavrasChave: ['Cognitive neuroscience', 'Computational neuroscience', 'Computational modeling', 'Neuropsychology'],
    resumoAcessivel: {
      motivacao: 'Computational cognitive neuroscience integrates cognitive science, artificial intelligence, and computational neuroscience to develop biologically plausible models that explain cortical activity and human behavior.',
      resultados: 'The review brings together theories and applications of computational cognitive neuroscience in memory, consciousness, psychopathologies, schizophrenia, and autism. Models such as the Adaptive Exponential Integrate-and-Fire, Izhikevich, and Bayesian approaches were associated with explaining neural patterns and cognitive processes.',
      utilidade: 'The findings indicate that biologically plausible computational systems can integrate data from different levels of neural organization and offer more complete explanations of human cognition.',
    },
  },
};
