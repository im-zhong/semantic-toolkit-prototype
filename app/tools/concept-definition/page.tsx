'use client';

import { useState } from 'react';
import { MainContent, InputPanel, OutputPanel } from '@/components/layout/main-content';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Play, Loader2, Book } from 'lucide-react';
import { sampleInputs, mockConceptDefinitions } from '@/lib/mock-data';
import { ConceptDefinition } from '@/types';
import { simulateProcessing } from '@/lib/utils';

export default function ConceptDefinitionPage() {
  const [input, setInput] = useState(sampleInputs.document);
  const [results, setResults] = useState<ConceptDefinition[] | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setResults(null);
    await simulateProcessing(1500);
    setResults(mockConceptDefinitions);
    setLoading(false);
  };

  const handleUseExample = () => {
    setInput(sampleInputs.document);
    setResults(null);
  };

  const categoryColors = {
    '深度学习技术': 'bg-blue-100 text-blue-800 border-blue-300',
    '自然语言处理': 'bg-purple-100 text-purple-800 border-purple-300',
    '信息检索': 'bg-green-100 text-green-800 border-green-300',
    '机器学习': 'bg-orange-100 text-orange-800 border-orange-300',
    '人工智能': 'bg-pink-100 text-pink-800 border-pink-300',
  };

  const getCategoryColor = (category: string) => {
    return categoryColors[category as keyof typeof categoryColors] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  return (
    <MainContent>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <InputPanel title="输入文本">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">文献内容</label>
              <Textarea
                placeholder="请输入需要识别概念定义的文献内容..."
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

        <OutputPanel loading={loading} title="概念定义识别结果">
          {results === null && !loading && (
            <div className="flex flex-col items-center justify-center h-96 text-muted-foreground">
              <Book className="h-16 w-16 mb-4 opacity-20" />
              <p>请在左侧输入文献内容并点击"开始识别"</p>
            </div>
          )}

          {results && (
            <div className="space-y-4">
              {/* 概念定义列表 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">概念定义</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {results.map((concept, index) => (
                      <div key={index} className="p-4 border rounded-lg bg-muted/30">
                        {/* 术语 */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Badge
                              className={getCategoryColor(concept.category)}
                            >
                              {concept.category}
                            </Badge>
                            <h3 className="text-lg font-semibold">{concept.term}</h3>
                          </div>
                        </div>

                        {/* 定义 */}
                        <div className="mb-3">
                          <h4 className="text-sm font-medium mb-2 text-muted-foreground">定义</h4>
                          <p className="text-sm bg-white p-3 rounded-md border">
                            {concept.definition}
                          </p>
                        </div>

                        {/* 上下文 */}
                        <div>
                          <h4 className="text-sm font-medium mb-2 text-muted-foreground">上下文</h4>
                          <p className="text-sm italic text-muted-foreground">
                            "{concept.context}"
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 统计信息 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">统计信息</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">概念总数</p>
                      <p className="text-2xl font-bold">{results.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">分类数</p>
                      <p className="text-2xl font-bold">
                        {new Set(results.map(r => r.category)).size}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">平均定义长度</p>
                      <p className="text-2xl font-bold">
                        {Math.round(results.reduce((sum, r) => sum + r.definition.length, 0) / results.length)}
                        <span className="text-sm font-normal"> 字</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 分类分布 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">分类分布</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {Object.entries(
                      results.reduce((acc, concept) => {
                        acc[concept.category] = (acc[concept.category] || 0) + 1;
                        return acc;
                      }, {} as Record<string, number>)
                    ).map(([category, count], index) => (
                      <div key={index} className="flex items-center gap-3">
                        <Badge className={getCategoryColor(category)}>
                          {category}
                        </Badge>
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all duration-300"
                            style={{ width: `${(count / results.length) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground w-8 text-right">{count}</span>
                      </div>
                    ))}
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
