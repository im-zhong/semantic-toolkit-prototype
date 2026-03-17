'use client';

import { useState } from 'react';
import { MainContent, InputPanel, OutputPanel } from '@/components/layout/main-content';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tags, Play, Loader2, BookOpen } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { sampleInputs, mockClassificationResults } from '@/lib/mock-data';
import { ClassificationResult } from '@/types';
import { simulateProcessing, getConfidenceColor } from '@/lib/utils';

export default function ClassificationPage() {
  const [input, setInput] = useState(sampleInputs.document);
  const [language, setLanguage] = useState('zh');
  const [results, setResults] = useState<ClassificationResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setResults(null);
    await simulateProcessing(1500);
    setResults(mockClassificationResults);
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
              <label className="block text-sm font-medium mb-2">文献内容</label>
              <Textarea
                placeholder="请输入需要分类的文献内容..."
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
                    开始分类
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

        <OutputPanel loading={loading} title="分类结果">
          {results === null && !loading && (
            <div className="flex flex-col items-center justify-center h-96 text-muted-foreground">
              <BookOpen className="h-16 w-16 mb-4 opacity-20" />
              <p>请在左侧输入文献内容并点击"开始分类"</p>
            </div>
          )}

          {results && (
            <div className="space-y-4">
              {/* 主要分类结果 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">主要分类</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-6">
                    <Badge className="text-lg px-4 py-2 mb-4 bg-primary text-primary-foreground">
                      {results.clcCode}
                    </Badge>
                    <p className="text-xl font-semibold mb-4">{results.clcName}</p>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">置信度</span>
                        <span className="font-semibold">{(results.confidence * 100).toFixed(0)}%</span>
                      </div>
                      <Progress value={results.confidence * 100} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 备选分类 */}
              {results.alternativeClassifications && results.alternativeClassifications.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">备选分类</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {results.alternativeClassifications.map((alt, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline">{alt.code}</Badge>
                            <span className="text-sm">{alt.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">
                              {(alt.confidence * 100).toFixed(0)}%
                            </span>
                            <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full transition-all duration-300"
                                style={{
                                  width: `${alt.confidence * 100}%`,
                                  backgroundColor: getConfidenceColor(alt.confidence),
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </OutputPanel>
      </div>
    </MainContent>
  );
}
