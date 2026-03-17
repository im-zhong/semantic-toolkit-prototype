import {
  RhetoricalStep,
  ClassificationResult,
  Keyword,
  ResearchQuestion,
  Citation,
  ConceptDefinition,
  NamedEntity,
  Cluster,
  ClusterLabel,
  SummaryNode,
} from '@/types';

// 语步识别工具 - 模拟数据
export const mockRhetoricalSteps: RhetoricalStep[] = [
  {
    sentence: "随着人工智能技术的快速发展，深度学习在自然语言处理领域取得了显著进展。",
    stepType: 'background',
    confidence: 0.95,
  },
  {
    sentence: "本研究旨在提出一种基于多模态融合的语义理解框架，以提高跨语言信息检索的准确性。",
    stepType: 'objective',
    confidence: 0.92,
  },
  {
    sentence: "我们采用Transformer架构结合注意力机制，构建了一个端到端的学习模型。",
    stepType: 'method',
    confidence: 0.98,
  },
  {
    sentence: "实验结果表明，该方法在多个基准数据集上均优于现有技术，F1值提升了12.5%。",
    stepType: 'result',
    confidence: 0.96,
  },
  {
    sentence: "本研究为多语言语义理解提供了新的思路，具有重要的理论意义和应用价值。",
    stepType: 'conclusion',
    confidence: 0.94,
  },
];

// 自动分类工具 - 模拟数据
export const mockClassificationResults: ClassificationResult = {
  clcCode: 'TP391',
  clcName: '信息处理技术与方法',
  confidence: 0.89,
  alternativeClassifications: [
    { code: 'TP311', name: '程序设计、软件工程', confidence: 0.76 },
    { code: 'TP393', name: '计算机网络', confidence: 0.68 },
    { code: 'TP18', name: '人工智能理论', confidence: 0.82 },
  ],
};

// 关键词识别工具 - 模拟数据
export const mockKeywords: Keyword[] = [
  { word: '深度学习', importance: 0.95, position: 12 },
  { word: '自然语言处理', importance: 0.92, position: 28 },
  { word: 'Transformer', importance: 0.88, position: 45 },
  { word: '注意力机制', importance: 0.85, position: 67 },
  { word: '多模态融合', importance: 0.82, position: 89 },
  { word: '跨语言信息检索', importance: 0.78, position: 112 },
  { word: '端到端学习', importance: 0.75, position: 134 },
  { word: '语义理解', importance: 0.72, position: 156 },
];

// 研究问题识别工具 - 模拟数据
export const mockResearchQuestions: ResearchQuestion[] = [
  {
    sentence: "如何有效融合多模态信息以提高跨语言语义理解的准确性？",
    keyPhrases: ['多模态融合', '跨语言语义理解', '准确性'],
    questionType: 'explanatory',
    confidence: 0.91,
  },
  {
    sentence: "Transformer架构在处理长文本序列时存在哪些局限性？",
    keyPhrases: ['Transformer架构', '长文本序列', '局限性'],
    questionType: 'descriptive',
    confidence: 0.88,
  },
  {
    sentence: "基于注意力机制的模型能否有效捕捉远距离依赖关系？",
    keyPhrases: ['注意力机制', '远距离依赖'],
    questionType: 'predictive',
    confidence: 0.86,
  },
];

// 引用句识别工具 - 模拟数据
export const mockCitations: Citation[] = [
  {
    sentence: "正如Vaswani等人(2017)首次提出的Transformer架构，彻底改变了序列建模的研究范式。",
    sentiment: 'support',
    intent: 'methodology',
    citedWorks: ['Vaswani et al. (2017)'],
  },
  {
    sentence: "虽然BERT模型在多项任务上表现优异，但其计算复杂度限制了在实时系统中的应用。",
    sentiment: 'limited',
    intent: 'comparison',
    citedWorks: ['Devlin et al. (2019)'],
  },
  {
    sentence: "现有研究表明，多模态融合技术是提升跨语言检索效果的关键路径。",
    sentiment: 'neutral',
    intent: 'background',
    citedWorks: ['Li et al. (2020)', 'Wang et al. (2021)'],
  },
  {
    sentence: "与传统CNN方法相比，基于Transformer的方法在捕捉全局上下文信息方面具有明显优势。",
    sentiment: 'support',
    intent: 'comparison',
    citedWorks: ['Zhang et al. (2018)'],
  },
];

// 概念定义识别工具 - 模拟数据
export const mockConceptDefinitions: ConceptDefinition[] = [
  {
    term: '注意力机制',
    definition: '注意力机制是一种模拟人类认知过程的技术，通过为输入序列中的不同部分分配不同的权重，使模型能够聚焦于最相关的信息。',
    context: '在Transformer架构中，自注意力机制被用来捕捉序列元素之间的依赖关系。',
    category: '深度学习技术',
  },
  {
    term: '多模态融合',
    definition: '多模态融合是指将来自不同模态（如文本、图像、音频）的信息进行整合，以获得比单一模态更丰富的表示。',
    context: '本研究采用多模态融合方法，结合文本和视觉特征进行语义理解。',
    category: '自然语言处理',
  },
  {
    term: '跨语言信息检索',
    definition: '跨语言信息检索允许用户用一种语言查询，获取另一种语言的文档，涉及语言识别、翻译和排序等技术。',
    context: '跨语言信息检索技术对于促进国际学术交流具有重要意义。',
    category: '信息检索',
  },
];

// 命名实体识别工具 - 模拟数据
export const mockNamedEntities: NamedEntity[] = [
  { text: 'Vaswani', type: 'person', position: 15, length: 6 },
  { text: 'Google Brain', type: 'organization', position: 35, length: 11 },
  { text: 'Transformer', type: 'technology', position: 58, length: 11 },
  { text: 'Attention Is All You Need', type: 'technology', position: 82, length: 21 },
  { text: 'NeurIPS', type: 'organization', position: 115, length: 6 },
  { text: '2017', type: 'metric', position: 125, length: 4 },
  { text: 'BERT', type: 'technology', position: 140, length: 4 },
  { text: 'Google', type: 'organization', position: 155, length: 6 },
  { text: '2024年', type: 'metric', position: 180, length: 4 },
  { text: '中国', type: 'location', position: 195, length: 2 },
  { text: '清华大学', type: 'organization', position: 210, length: 4 },
  { text: '北京大学', type: 'organization', position: 235, length: 4 },
];

// 深度聚类工具 - 模拟数据
export const mockClusters: Cluster[] = [
  {
    id: 1,
    label: '深度学习架构',
    centroid: [0.8, 0.3, 0.6],
    density: 0.85,
    documents: [
      {
        id: 'doc1',
        title: '基于Transformer的语义理解模型研究',
        abstract: '提出了一种改进的Transformer架构，通过引入多尺度注意力机制，提高了模型对长文本的建模能力...',
        keywords: ['Transformer', '注意力机制', '语义理解'],
        clusterId: 1,
      },
      {
        id: 'doc2',
        title: 'BERT模型的改进与应用研究',
        abstract: '针对BERT模型在特定领域适应性不足的问题，提出了一种领域自适应的预训练方法...',
        keywords: ['BERT', '预训练', '领域自适应'],
        clusterId: 1,
      },
      {
        id: 'doc3',
        title: '图神经网络在知识图谱中的应用',
        abstract: '研究了图神经网络在知识图谱表示学习中的应用，提出了一种基于注意力的图卷积网络...',
        keywords: ['图神经网络', '知识图谱', '注意力'],
        clusterId: 1,
      },
    ],
  },
  {
    id: 2,
    label: '多模态学习',
    centroid: [0.2, 0.9, 0.4],
    density: 0.78,
    documents: [
      {
        id: 'doc4',
        title: '视觉-语言多模态融合技术研究',
        abstract: '提出了一种跨模态注意力机制，有效融合了图像和文本的特征表示...',
        keywords: ['多模态', '跨模态注意力', '视觉-语言'],
        clusterId: 2,
      },
      {
        id: 'doc5',
        title: '基于多模态的医学影像分析',
        abstract: '结合医学影像和临床文本信息，构建了多模态诊断辅助系统...',
        keywords: ['医学影像', '多模态', '诊断'],
        clusterId: 2,
      },
    ],
  },
  {
    id: 3,
    label: '跨语言处理',
    centroid: [0.5, 0.5, 0.9],
    density: 0.72,
    documents: [
      {
        id: 'doc6',
        title: '基于多语言BERT的跨语言实体识别',
        abstract: '利用多语言预训练模型，实现了跨语言的命名实体识别任务...',
        keywords: ['多语言BERT', '跨语言', '实体识别'],
        clusterId: 3,
      },
      {
        id: 'doc7',
        title: '机器翻译中的低资源语言处理方法',
        abstract: '针对低资源语言的机器翻译问题，提出了一种基于迁移学习的解决方案...',
        keywords: ['机器翻译', '低资源语言', '迁移学习'],
        clusterId: 3,
      },
    ],
  },
];

// 聚类标签生成工具 - 模拟数据
export const mockClusterLabels: ClusterLabel[] = [
  {
    clusterId: 1,
    generatedLabel: '深度神经网络架构与优化方法',
    alternativeLabels: [
      '深度学习模型设计',
      '神经网络架构创新',
      'Transformer及相关技术',
    ],
    confidence: 0.87,
  },
  {
    clusterId: 2,
    generatedLabel: '多模态信息融合与跨模态学习',
    alternativeLabels: [
      '视觉-语言融合技术',
      '跨模态表示学习',
      '多模态深度学习',
    ],
    confidence: 0.91,
  },
  {
    clusterId: 3,
    generatedLabel: '跨语言自然语言处理技术',
    alternativeLabels: [
      '多语言信息处理',
      '跨语言语义理解',
      '低资源语言处理',
    ],
    confidence: 0.84,
  },
];

// 结构化自动综述工具 - 模拟数据
export const mockSummaryTree: SummaryNode = {
  id: 'root',
  title: '多模态语义理解技术综述',
  type: 'research-question',
  content: '多模态语义理解是人工智能领域的重要研究方向，旨在融合不同模态的信息以实现更准确的知识表示和理解。',
  documentCount: 25,
  confidence: 0.92,
  expanded: true,
  children: [
    {
      id: 'rq1',
      title: '研究问题1：多模态表示学习',
      type: 'research-question',
      content: '如何有效学习多模态数据的联合表示，以捕捉模态间的语义关联？',
      documentCount: 8,
      confidence: 0.88,
      expanded: false,
      children: [
        {
          id: 'm1',
          title: '方法：深度跨模态注意力网络',
          type: 'method',
          content: '基于注意力机制的跨模态特征对齐方法，通过自注意力计算模态间的语义相似度。',
          documentCount: 3,
          confidence: 0.91,
          expanded: false,
          children: [],
        },
        {
          id: 'm2',
          title: '方法：对比学习与多模态预训练',
          type: 'method',
          content: '采用对比学习框架，通过正负样本对比学习多模态表示。',
          documentCount: 2,
          confidence: 0.87,
          expanded: false,
          children: [],
        },
      ],
    },
    {
      id: 'rq2',
      title: '研究问题2：跨模态对齐机制',
      type: 'research-question',
      content: '如何在特征空间中实现不同模态的有效对齐，以支持跨模态检索和推理？',
      documentCount: 6,
      confidence: 0.85,
      expanded: false,
      children: [
        {
          id: 'p1',
          title: '进展：动态对齐网络',
          type: 'progress',
          content: '提出了一种动态对齐机制，能够根据上下文自适应调整对齐策略。',
          documentCount: 2,
          confidence: 0.89,
          expanded: false,
          children: [],
        },
      ],
    },
    {
      id: 'rq3',
      title: '研究问题3：低资源多模态学习',
      type: 'research-question',
      content: '如何在标注数据稀缺的情况下，实现有效的多模态学习？',
      documentCount: 5,
      confidence: 0.82,
      expanded: false,
      children: [
        {
          id: 'm3',
          title: '方法：迁移学习与领域自适应',
          type: 'method',
          content: '将大规模数据上预训练的模型迁移到低资源任务，并通过领域自适应方法提升性能。',
          documentCount: 2,
          confidence: 0.84,
          expanded: false,
          children: [],
        },
        {
          id: 'p2',
          title: '进展：自监督学习在多模态中的应用',
          type: 'progress',
          content: '自监督学习技术显著降低了对标注数据的依赖，在多模态预训练中取得突破。',
          documentCount: 2,
          confidence: 0.86,
          expanded: false,
          children: [],
        },
      ],
    },
  ],
};

// 工具配置数据
export const toolConfigs = {
  rhetoricalSteps: {
    name: '语步识别工具',
    description: '识别学术论文中的语步结构，包括背景、目标、方法、结果和结论。',
    icon: 'FileText',
    color: '#3b82f6',
  },
  classification: {
    name: '自动分类工具',
    description: '根据文献内容自动生成中图法分类号，提供置信度和备选分类。',
    icon: 'Tags',
    color: '#0ea5e9',
  },
  keyword: {
    name: '关键词识别工具',
    description: '从文献中提取重要关键词，并根据重要性进行排序。',
    icon: 'Key',
    color: '#06b6d4',
  },
  researchQuestion: {
    name: '研究问题识别工具',
    description: '识别文献中的研究问题，提取关键短语并分类问题类型。',
    icon: 'HelpCircle',
    color: '#8b5cf6',
  },
  citation: {
    name: '引用句识别工具',
    description: '识别引用句并分析引用态度（支持/中立/有局限性）和引用意图。',
    icon: 'Quote',
    color: '#ec4899',
  },
  conceptDefinition: {
    name: '概念定义识别工具',
    description: '识别文献中的概念定义句子，提取术语和定义内容。',
    icon: 'BookOpen',
    color: '#f59e0b',
  },
  namedEntity: {
    name: '命名实体识别工具',
    description: '识别文献中的命名实体，包括人名、机构名、地名、方法名等。',
    icon: 'MapPin',
    color: '#10b981',
  },
  clustering: {
    name: '深度聚类工具',
    description: '对文献集合进行深度聚类分析，发现研究主题的分布和关联。',
    icon: 'Network',
    color: '#6366f1',
  },
  clusterLabel: {
    name: '聚类标签生成工具',
    description: '为聚类结果生成描述性标签，提供备选标签和置信度。',
    icon: 'Tag',
    color: '#f97316',
  },
  structuredSummary: {
    name: '结构化自动综述工具',
    description: '生成结构化的学术综述，展示研究问题的层次结构和发展脉络。',
    icon: 'GitGraph',
    color: '#14b8a6',
  },
};

// 统计数据
export const mockStatistics = {
  totalDocuments: 12847,
  totalTools: 10,
  activeUsers: 342,
  dailyAnalyses: 1523,
  accuracy: 94.5,
  processingTime: 1.2,
};

// 图表数据
export const mockChartData = {
  toolUsage: [
    { name: '语步识别', value: 2345 },
    { name: '自动分类', value: 1987 },
    { name: '关键词识别', value: 2156 },
    { name: '研究问题识别', value: 1432 },
    { name: '引用句识别', value: 1876 },
    { name: '概念定义识别', value: 1234 },
    { name: '命名实体识别', value: 2109 },
    { name: '深度聚类', value: 987 },
    { name: '聚类标签生成', value: 765 },
    { name: '结构化综述', value: 654 },
  ],
  accuracyTrend: [
    { month: '1月', accuracy: 91.2 },
    { month: '2月', accuracy: 92.5 },
    { month: '3月', accuracy: 93.1 },
    { month: '4月', accuracy: 93.8 },
    { month: '5月', accuracy: 94.2 },
    { month: '6月', accuracy: 94.5 },
  ],
  documentTypes: [
    { name: '学术论文', value: 6543, color: '#3b82f6' },
    { name: '技术报告', value: 2345, color: '#0ea5e9' },
    { name: '学位论文', value: 1876, color: '#06b6d4' },
    { name: '专利文献', value: 987, color: '#8b5cf6' },
    { name: '其他', value: 1096, color: '#6366f1' },
  ],
};

// 示例输入文本
export const sampleInputs = {
  abstract: `随着人工智能技术的快速发展，深度学习在自然语言处理领域取得了显著进展。本研究旨在提出一种基于多模态融合的语义理解框架，以提高跨语言信息检索的准确性。我们采用Transformer架构结合注意力机制，构建了一个端到端的学习模型。实验结果表明，该方法在多个基准数据集上均优于现有技术，F1值提升了12.5%。本研究为多语言语义理解提供了新的思路，具有重要的理论意义和应用价值。`,

  document: `随着人工智能技术的快速发展，深度学习在自然语言处理领域取得了显著进展。Transformer架构的提出彻底改变了序列建模的研究范式。

如何有效融合多模态信息以提高跨语言语义理解的准确性？这是当前研究面临的重要挑战。多模态融合技术通过整合文本、图像、语音等多种信息源，能够获得比单一模态更丰富的语义表示。

正如Vaswani等人(2017)首次提出的Transformer架构，彻底改变了序列建模的研究范式。虽然BERT模型在多项任务上表现优异，但其计算复杂度限制了在实时系统中的应用。

注意力机制是一种模拟人类认知过程的技术，通过为输入序列中的不同部分分配不同的权重，使模型能够聚焦于最相关的信息。本研究采用多模态融合方法，结合文本和视觉特征进行语义理解。跨语言信息检索技术对于促进国际学术交流具有重要意义。

现有研究表明，多模态融合技术是提升跨语言检索效果的关键路径。与传统CNN方法相比，基于Transformer的方法在捕捉全局上下文信息方面具有明显优势。`,

  researchDoc: `在医疗健康领域，人工智能技术正在发挥越来越重要的作用。本研究探讨了如何利用深度学习技术辅助医疗诊断。

医疗影像分析是人工智能在医疗领域的重要应用之一。通过结合卷积神经网络和注意力机制，模型能够自动识别影像中的异常区域，提高诊断的准确性。

电子病历的结构化处理是另一个重要研究方向。如何从非结构化的病历文本中提取关键信息，是构建智能医疗系统的核心问题。本研究提出了一种基于预训练模型的命名实体识别方法，能够准确提取病历中的疾病名称、药物名称、治疗方式等关键信息。

未来，随着多模态技术的发展，医疗人工智能将更加精准和智能。通过融合影像、文本、检验结果等多种信息，能够为医生提供更全面的决策支持。`,

  fullText: `Vaswani等人在Google Brain工作期间开发了Transformer模型，并在2017年的NeurIPS会议上发表了论文《Attention Is All You Need》。该架构完全基于注意力机制，摒弃了传统的循环和卷积结构，在机器翻译等任务上取得了突破性进展。

2024年，中国清华大学和北京大学的研究团队在多模态学习领域发表了多项重要成果。他们提出的新型跨模态注意力机制，显著提升了图像-文本检索的准确率。

BERT模型由Google团队于2019年提出，通过双向Transformer编码器实现了深度双向上下文表示。尽管BERT在多项NLP任务上表现优异，但其参数量巨大，推理速度较慢。

图神经网络在知识图谱表示学习中展现出强大能力。清华大学的研究人员提出了一种基于注意力的图卷积网络，能够有效捕捉知识图谱中的多跳关系。`,
};
