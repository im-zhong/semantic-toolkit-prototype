// 语步识别工具类型
export interface RhetoricalStep {
  sentence: string;
  stepType: 'background' | 'objective' | 'method' | 'result' | 'conclusion';
  confidence: number;
}

export interface RhetoricalStepInput {
  text: string;
  language: 'zh' | 'en';
  documentType: 'abstract' | 'introduction' | 'conclusion';
}

// 自动分类工具类型
export interface ClassificationResult {
  clcCode: string;
  clcName: string;
  confidence: number;
  alternativeClassifications?: {
    code: string;
    name: string;
    confidence: number;
  }[];
}

// 关键词识别工具类型
export interface Keyword {
  word: string;
  importance: number;
  position: number;
}

// 研究问题识别工具类型
export interface ResearchQuestion {
  sentence: string;
  keyPhrases: string[];
  questionType: 'descriptive' | 'explanatory' | 'predictive' | 'prescriptive';
  confidence: number;
}

// 引用句识别工具类型
export interface Citation {
  sentence: string;
  sentiment: 'support' | 'neutral' | 'critical' | 'limited';
  intent: 'background' | 'comparison' | 'methodology' | 'results' | 'discussion';
  citedWorks: string[];
}

// 概念定义识别工具类型
export interface ConceptDefinition {
  term: string;
  definition: string;
  context: string;
  category: string;
}

// 命名实体识别工具类型
export interface NamedEntity {
  text: string;
  type: 'person' | 'organization' | 'location' | 'method' | 'technology' | 'metric' | 'other';
  position: number;
  length: number;
}

// 深度聚类工具类型
export interface Document {
  id: string;
  title: string;
  abstract: string;
  keywords: string[];
  clusterId: number;
}

export interface Cluster {
  id: number;
  label: string;
  documents: Document[];
  centroid: number[];
  density: number;
}

// 聚类标签生成工具类型
export interface ClusterLabel {
  clusterId: number;
  generatedLabel: string;
  alternativeLabels: string[];
  confidence: number;
}

// 结构化自动综述工具类型
export interface SummaryNode {
  id: string;
  title: string;
  type: 'research-question' | 'method' | 'progress' | 'conclusion';
  content: string;
  documentCount: number;
  confidence: number;
  children: SummaryNode[];
  expanded: boolean;
}

// 通用工具类型
export interface ToolInput {
  [key: string]: any;
}

export interface ToolOutput {
  success: boolean;
  data?: any;
  error?: string;
  processingTime?: number;
}

export interface AnalysisResult {
  toolId: string;
  toolName: string;
  input: any;
  output: any;
  timestamp: Date;
}
