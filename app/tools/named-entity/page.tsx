'use client';

import { useState } from 'react';
import { MainContent, InputPanel, OutputPanel } from '@/components/layout/main-content';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Play, Loader2, Globe } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { sampleInputs, mockNamedEntities } from '@/lib/mock-data';
import { NamedEntity } from '@/types';
import { simulateProcessing } from '@/lib/utils';

const entityTypeLabels = {
  person: { label: '人名', color: 'bg-blue-100 text-blue-800 border-blue-300' },
  organization: { label: '机构', color: 'bg-purple-100 text-purple-800 border-purple-300' },
  location: { label: '地名', color: 'bg-green-100 text-green-800 border-green-300' },
  method: { label: '方法', color: 'bg-orange-100 text-orange-800 border-orange-300' },
  technology: { label: '技术', color: 'bg-pink-100 text-pink-800 border-pink-300' },
  metric: { label: '度量', color: 'bg-cyan-100 text-cyan-800 border-cyan-300' },
  other: { label: '其他', color: 'bg-gray-100 text-gray-800 border-gray-300' },
};

export default function NamedEntityPage() {
  const [input, setInput] = useState(sampleInputs.fullText);
  const [domain, setDomain] = useState('general');
  const [results, setResults] = useState<NamedEntity[] | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setResults(null);
    await simulateProcessing(1500);
    setResults(mockNamedEntities);
    setLoading(false);
  };

  const handleUseExample = () => {
    setInput(sampleInputs.fullText);
    setResults(null);
  };

  const renderHighlightedText = () => {
    if (!results) return input;

    let lastIndex = 0;
    const sortedEntities = [...results].sort((a, b) => a.position - b.position);
    const parts: Array<{ text: string; isEntity: boolean; entity?: NamedEntity }> = [];

    sortedEntities.forEach((entity) => {
      if (entity.position > lastIndex) {
        parts.push({
          text: input.slice(lastIndex, entity.position),
          isEntity: false,
        });
      }

      parts.push({
        text: input.slice(entity.position, entity.position + entity.length),
        isEntity: true,
        entity,
      });

      lastIndex = entity.position + entity.length;
    });

    if (lastIndex < input.length) {
      parts.push({
        text: input.slice(lastIndex),
        isEntity: false,
      });
    }

    return parts.map((part, index) => {
      if (part.isEntity && part.entity) {
        const colorClass = entityTypeLabels[part.entity.type].color;
        return (
          <Badge
            key={index}
            className={`cursor-pointer hover:opacity-80 ${colorClass} text-base px-1 py-0.5`}
            title={entityTypeLabels[part.entity.type].label}
          >
            {part.text}
          </Badge>
        );
      }
      return <span key={index}>{part.text}</span>;
    });
  };

  return (
    <MainContent>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <InputPanel title="输入文本">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">领域选择</label>
              <Select value={domain} onValueChange={(v) => setDomain(v || 'general')}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">通用</SelectItem>
                  <SelectItem value="research">科研</SelectItem>
                  <SelectItem value="professional">专业领域</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">文本内容</label>
              <Textarea
                placeholder="请输入需要识别命名实体的文本内容..."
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

        <OutputPanel loading={loading} title="命名实体识别结果">
          {results === null && !loading && (
            <div className="flex flex-col items-center justify-center h-96 text-muted-foreground">
              <Globe className="h-16 w-16 mb-4 opacity-20" />
              <p>请在左侧输入文本内容并点击"开始识别"</p>
            </div>
          )}

          {results && (
            <div className="space-y-4">
              {/* 实体标注文本 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">实体标注文本</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-white rounded-lg border leading-8 text-base">
                    {renderHighlightedText()}
                  </div>
                </CardContent>
              </Card>

              {/* 实体列表 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">实体列表</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {results.map((entity, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <Badge
                            className={entityTypeLabels[entity.type].color}
                          >
                            {entityTypeLabels[entity.type].label}
                          </Badge>
                          <span className="font-medium">{entity.text}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          位置: {entity.position}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 类型分布 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">实体类型分布</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(
                      results.reduce((acc, entity) => {
                        acc[entity.type] = (acc[entity.type] || 0) + 1;
                        return acc;
                      }, {} as Record<string, number>)
                    ).map(([type, count], index) => (
                      <div key={index} className="flex items-center gap-3">
                        <Badge className={entityTypeLabels[type as keyof typeof entityTypeLabels].color}>
                          {entityTypeLabels[type as keyof typeof entityTypeLabels].label}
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

              {/* 统计信息 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">统计信息</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">实体总数</p>
                      <p className="text-2xl font-bold">{results.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">实体类型数</p>
                      <p className="text-2xl font-bold">
                        {new Set(results.map(r => r.type)).size}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">实体覆盖率</p>
                      <p className="text-2xl font-bold">
                        {(results.reduce((sum, e) => sum + e.length, 0) / input.length * 100).toFixed(0)}%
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
