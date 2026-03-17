'use client';

import { useState } from 'react';
import { MainContent, InputPanel, OutputPanel } from '@/components/layout/main-content';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Quote, Play, Loader2, BookOpen } from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import { sampleInputs, mockCitations } from '@/lib/mock-data';
import { Citation } from '@/types';
import { simulateProcessing } from '@/lib/utils';

const sentimentLabels = {
  support: { label: '支持', color: '#22c55e' },
  neutral: { label: '中立', color: '#6b7280' },
  critical: { label: '批评', color: '#ef4444' },
  limited: { label: '有局限性', color: '#f59e0b' },
};

const intentLabels = {
  background: { label: '背景', color: '#3b82f6' },
  comparison: { label: '对比', color: '#8b5cf6' },
  methodology: { label: '方法', color: '#06b6d4' },
  results: { label: '结果', color: '#10b981' },
  discussion: { label: '讨论', color: '#f59e0b' },
};

export default function CitationPage() {
  const [input, setInput] = useState(sampleInputs.fullText);
  const [results, setResults] = useState<Citation[] | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setResults(null);
    await simulateProcessing(1500);
    setResults(mockCitations);
    setLoading(false);
  };

  const handleUseExample = () => {
    setInput(sampleInputs.fullText);
    setResults(null);
  };

  // 准备图表数据
  const sentimentData = results ? Object.entries(
    results.reduce((acc, citation) => {
      acc[citation.sentiment] = (acc[citation.sentiment] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([key, value]) => ({
    name: sentimentLabels[key as keyof typeof sentimentLabels].label,
    value,
    color: sentimentLabels[key as keyof typeof sentimentLabels].color,
  })) : [];

  const intentData = results ? Object.entries(
    results.reduce((acc, citation) => {
      acc[citation.intent] = (acc[citation.intent] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([key, value]) => ({
    name: intentLabels[key as keyof typeof intentLabels].label,
    value,
    color: intentLabels[key as keyof typeof intentLabels].color,
  })) : [];

  return (
    <MainContent>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <InputPanel title="输入文本">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">文献全文</label>
              <Textarea
                placeholder="请输入需要识别引用句的文献全文..."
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

        <OutputPanel loading={loading} title="引用句识别结果">
          {results === null && !loading && (
            <div className="flex flex-col items-center justify-center h-96 text-muted-foreground">
              <BookOpen className="h-16 w-16 mb-4 opacity-20" />
              <p>请在左侧输入文献全文并点击"开始识别"</p>
            </div>
          )}

          {results && (
            <div className="space-y-4">
              {/* 引用句列表 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">引用句列表</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {results.map((citation, index) => (
                      <div key={index} className="p-4 bg-muted/30 rounded-lg">
                        <div className="flex items-start gap-3 mb-3">
                          <Quote className="h-4 w-4 text-primary mt-1 shrink-0" />
                          <p className="text-sm italic flex-1">{citation.sentence}</p>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-2">
                          <Badge
                            style={{
                              backgroundColor: `${sentimentLabels[citation.sentiment].color}20`,
                              color: sentimentLabels[citation.sentiment].color,
                              border: `1px solid ${sentimentLabels[citation.sentiment].color}`,
                            }}
                          >
                            {sentimentLabels[citation.sentiment].label}
                          </Badge>
                          <Badge
                            style={{
                              backgroundColor: `${intentLabels[citation.intent].color}20`,
                              color: intentLabels[citation.intent].color,
                              border: `1px solid ${intentLabels[citation.intent].color}`,
                            }}
                          >
                            {intentLabels[citation.intent].label}
                          </Badge>
                        </div>

                        <div className="text-xs text-muted-foreground">
                          <span>引用文献：{citation.citedWorks.join(', ')}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 统计图表 */}
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">引用态度分布</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={sentimentData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={70}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {sentimentData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">引用意图分布</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={intentData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={70}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {intentData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* 统计信息 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">统计信息</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">引用句总数</p>
                      <p className="text-2xl font-bold">{results.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">被引文献数</p>
                      <p className="text-2xl font-bold">
                        {new Set(results.flatMap(c => c.citedWorks)).size}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">平均每句引用</p>
                      <p className="text-2xl font-bold">
                        {(results.reduce((sum, c) => sum + c.citedWorks.length, 0) / results.length).toFixed(1)}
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
