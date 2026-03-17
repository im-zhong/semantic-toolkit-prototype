'use client';

import { useState } from 'react';
import { MainContent, InputPanel, OutputPanel } from '@/components/layout/main-content';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, Play, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { sampleInputs, mockRhetoricalSteps } from '@/lib/mock-data';
import { RhetoricalStep } from '@/types';
import { simulateProcessing } from '@/lib/utils';

const stepTypeColors = {
  background: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300', label: '背景' },
  objective: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300', label: '目标' },
  method: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300', label: '方法' },
  result: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-300', label: '结果' },
  conclusion: { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-300', label: '结论' },
};

export default function RhetoricalStepsPage() {
  const [input, setInput] = useState(sampleInputs.abstract);
  const [language, setLanguage] = useState('zh');
  const [docType, setDocType] = useState('abstract');
  const [results, setResults] = useState<RhetoricalStep[] | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setResults(null);
    await simulateProcessing(1500);
    setResults(mockRhetoricalSteps);
    setLoading(false);
  };

  const handleUseExample = () => {
    setInput(sampleInputs.abstract);
    setResults(null);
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
              <label className="block text-sm font-medium mb-2">文档类型</label>
              <Select value={docType} onValueChange={(v) => setDocType(v || 'abstract')}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="abstract">摘要</SelectItem>
                  <SelectItem value="introduction">引言</SelectItem>
                  <SelectItem value="conclusion">结论</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">文本内容</label>
              <Textarea
                placeholder="请输入需要分析的文本内容..."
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
                    开始分析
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

        <OutputPanel loading={loading} title="语步识别结果">
          {results === null && !loading && (
            <div className="flex flex-col items-center justify-center h-96 text-muted-foreground">
              <FileText className="h-16 w-16 mb-4 opacity-20" />
              <p>请在左侧输入文本并点击"开始分析"</p>
            </div>
          )}

          {results && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">语步结构</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {results.map((item, index) => {
                      const stepColor = stepTypeColors[item.stepType];
                      return (
                        <div
                          key={index}
                          className={`p-4 rounded-lg border ${stepColor.bg} ${stepColor.border}`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <Badge
                              className={`${stepColor.bg} ${stepColor.text} ${stepColor.border}`}
                            >
                              {stepColor.label}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              置信度: {(item.confidence * 100).toFixed(0)}%
                            </span>
                          </div>
                          <p className="text-sm">{item.sentence}</p>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">统计信息</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">句子总数</p>
                      <p className="text-2xl font-bold">{results.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">平均置信度</p>
                      <p className="text-2xl font-bold">
                        {(results.reduce((sum, r) => sum + r.confidence, 0) / results.length * 100).toFixed(0)}%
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
