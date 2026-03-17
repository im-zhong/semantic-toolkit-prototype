'use client';

import { useState } from 'react';
import { MainContent, InputPanel, OutputPanel } from '@/components/layout/main-content';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Key, Play, Loader2, Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { sampleInputs, mockKeywords } from '@/lib/mock-data';
import { Keyword } from '@/types';
import { simulateProcessing } from '@/lib/utils';

export default function KeywordPage() {
  const [input, setInput] = useState(sampleInputs.abstract);
  const [language, setLanguage] = useState('zh');
  const [results, setResults] = useState<Keyword[] | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setResults(null);
    await simulateProcessing(1500);
    setResults(mockKeywords);
    setLoading(false);
  };

  const handleUseExample = () => {
    setInput(sampleInputs.abstract);
    setResults(null);
  };

  const chartData = results?.map((keyword) => ({
    word: keyword.word,
    importance: keyword.importance * 100,
  })) || [];

  const getImportanceColor = (importance: number) => {
    if (importance >= 0.9) return '#3b82f6';
    if (importance >= 0.8) return '#0ea5e9';
    if (importance >= 0.7) return '#06b6d4';
    return '#8b5cf6';
  };

  return (
    <MainContent>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <InputPanel title="输入文本">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">语言</label>
              <Select value={language} onValueChange={(v) => setLanguage(v || 'zh')}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="zh">中文</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">摘要内容</label>
              <Textarea
                placeholder="请输入需要提取关键词的摘要内容..."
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
                    开始提取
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

        <OutputPanel loading={loading} title="关键词提取结果">
          {results === null && !loading && (
            <div className="flex flex-col items-center justify-center h-96 text-muted-foreground">
              <Search className="h-16 w-16 mb-4 opacity-20" />
              <p>请在左侧输入摘要内容并点击"开始提取"</p>
            </div>
          )}

          {results && (
            <div className="space-y-4">
              {/* 关键词列表 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">关键词列表</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {results.map((keyword, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Badge
                            className="font-semibold"
                            style={{
                              backgroundColor: `${getImportanceColor(keyword.importance)}20`,
                              color: getImportanceColor(keyword.importance),
                              border: `1px solid ${getImportanceColor(keyword.importance)}`,
                            }}
                          >
                            {index + 1}
                          </Badge>
                          <span className="font-medium">{keyword.word}</span>
                        </div>
                        <Badge variant="outline">
                          {(keyword.importance * 100).toFixed(0)}%
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 可视化图表 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">重要性分布</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(59, 130, 246, 0.1)" />
                      <XAxis
                        type="number"
                        domain={[0, 100]}
                        tick={{ fontSize: 12 }}
                      />
                      <YAxis
                        dataKey="word"
                        type="category"
                        width={100}
                        tick={{ fontSize: 12 }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                        }}
                        formatter={(value: any) => [`${typeof value === 'number' ? value.toFixed(0) : value}%`, '重要性']}
                      />
                      <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                        {results.map((keyword, index) => (
                          <Cell key={`cell-${index}`} fill={getImportanceColor(keyword.importance)} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* 统计信息 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">统计信息</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">关键词总数</p>
                      <p className="text-2xl font-bold">{results.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">平均重要性</p>
                      <p className="text-2xl font-bold">
                        {(results.reduce((sum, k) => sum + k.importance, 0) / results.length * 100).toFixed(0)}%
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
