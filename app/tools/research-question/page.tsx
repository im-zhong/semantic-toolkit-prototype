'use client';

import { useState } from 'react';
import { MainContent, InputPanel, OutputPanel } from '@/components/layout/main-content';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HelpCircle, Play, Loader2, Lightbulb } from 'lucide-react';
import { sampleInputs, mockResearchQuestions } from '@/lib/mock-data';
import { ResearchQuestion } from '@/types';
import { simulateProcessing, getConfidenceColor } from '@/lib/utils';

const questionTypeLabels = {
  descriptive: { label: '描述性', color: 'bg-blue-100 text-blue-800 border-blue-300' },
  explanatory: { label: '解释性', color: 'bg-purple-100 text-purple-800 border-purple-300' },
  predictive: { label: '预测性', color: 'bg-green-100 text-green-800 border-green-300' },
  prescriptive: { label: '规范性', color: 'bg-orange-100 text-orange-800 border-orange-300' },
};

export default function ResearchQuestionPage() {
  const [input, setInput] = useState(sampleInputs.document);
  const [results, setResults] = useState<ResearchQuestion[] | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setResults(null);
    await simulateProcessing(1500);
    setResults(mockResearchQuestions);
    setLoading(false);
  };

  const handleUseExample = () => {
    setInput(sampleInputs.document);
    setResults(null);
  };

  return (
    <MainContent>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <InputPanel title="输入文本">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">文献内容</label>
              <Textarea
                placeholder="请输入需要识别研究问题的文献内容..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={12}
                className="font-mono text-sm"
              />
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleAnalyze}
                disabled={loading || !input.trim()}
                className="flex-1"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    分析中...
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    开始识别
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                onClick={handleUseExample}
                disabled={loading}
              >
                使用示例
              </Button>
            </div>
          </div>
        </InputPanel>

        <OutputPanel loading={loading} title="研究问题识别结果">
          {results === null && !loading && (
            <div className="flex flex-col items-center justify-center h-96 text-muted-foreground">
              <Lightbulb className="h-16 w-16 mb-4 opacity-20" />
              <p>请在左侧输入文献内容并点击"开始识别"</p>
            </div>
          )}

          {results && (
            <div className="space-y-4">
              {results.map((question, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-base flex items-center gap-2">
                        <HelpCircle className="h-4 w-4 text-primary" />
                        研究问题 {index + 1}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge
                          className={questionTypeLabels[question.questionType].color}
                        >
                          {questionTypeLabels[question.questionType].label}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="border-current"
                          style={{ color: getConfidenceColor(question.confidence) }}
                        >
                          置信度 {(question.confidence * 100).toFixed(0)}%
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* 问题句子 */}
                      <div className="p-4 bg-muted/30 rounded-lg">
                        <p className="text-sm font-medium italic">{question.sentence}</p>
                      </div>

                      {/* 关键短语 */}
                      <div>
                        <h4 className="text-sm font-medium mb-2">关键短语</h4>
                        <div className="flex flex-wrap gap-2">
                          {question.keyPhrases.map((phrase, phraseIndex) => (
                            <Badge
                              key={phraseIndex}
                              variant="secondary"
                              className="bg-primary/10 text-primary border-primary/20"
                            >
                              {phrase}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* 统计信息 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">统计信息</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">问题总数</p>
                      <p className="text-2xl font-bold">{results.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">平均置信度</p>
                      <p className="text-2xl font-bold">
                        {(results.reduce((sum, r) => sum + r.confidence, 0) / results.length * 100).toFixed(0)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">关键短语总数</p>
                      <p className="text-2xl font-bold">
                        {results.reduce((sum, r) => sum + r.keyPhrases.length, 0)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </OutputPanel>
      </div>
    </MainContent>
  );
}
