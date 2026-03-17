'use client';

import { useState } from 'react';
import { MainContent, InputPanel, OutputPanel } from '@/components/layout/main-content';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tag, Play, Loader2, Check, Edit2, Save } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { mockClusters, mockClusterLabels } from '@/lib/mock-data';
import { ClusterLabel, Cluster } from '@/types';
import { simulateProcessing, getConfidenceColor } from '@/lib/utils';

export default function ClusterLabelPage() {
  const [results, setResults] = useState<ClusterLabel[] | null>(null);
  const [clusters, setClusters] = useState<Cluster[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [editingLabel, setEditingLabel] = useState<number | null>(null);
  const [editedLabel, setEditedLabel] = useState('');

  const handleGenerateLabels = async () => {
    setLoading(true);
    setResults(null);
    setEditingLabel(null);
    await simulateProcessing(1500);
    setResults(mockClusterLabels);
    setClusters(mockClusters);
    setLoading(false);
  };

  const handleUseExample = () => {
    setResults(mockClusterLabels);
    setClusters(mockClusters);
    setEditingLabel(null);
  };

  const handleEditLabel = (clusterId: number, currentLabel: string) => {
    setEditingLabel(clusterId);
    setEditedLabel(currentLabel);
  };

  const handleSaveLabel = (clusterId: number) => {
    if (results) {
      setResults(
        results.map((r) =>
          r.clusterId === clusterId ? { ...r, generatedLabel: editedLabel } : r
        )
      );
    }
    setEditingLabel(null);
  };

  const handleCancelEdit = () => {
    setEditingLabel(null);
    setEditedLabel('');
  };

  const clusterColors = {
    1: { color: '#3b82f6', label: '深度学习架构' },
    2: { color: '#10b981', label: '多模态学习' },
    3: { color: '#f59e0b', label: '跨语言处理' },
  };

  return (
    <MainContent>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <InputPanel title="聚类数据">
          <div className="space-y-4">
            {clusters === null ? (
              <div className="p-6 border-2 border-dashed rounded-lg text-center">
                <Tag className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                <p className="text-sm text-muted-foreground mb-4">
                  请先生成聚类标签以查看聚类数据
                </p>
                <Button onClick={handleUseExample} variant="outline" className="w-full">
                  加载示例数据
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {clusters.map((cluster) => (
                  <Card key={cluster.id} className="bg-muted/30">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor:
                              clusterColors[cluster.id as keyof typeof clusterColors].color,
                          }}
                        />
                        <CardTitle className="text-base">{cluster.label}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">文档数</span>
                          <span className="font-semibold">{cluster.documents.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">密度</span>
                          <span className="font-semibold">
                            {(cluster.density * 100).toFixed(0)}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">中心</span>
                          <span className="font-semibold text-xs">
                            ({cluster.centroid[0].toFixed(2)}, {cluster.centroid[1].toFixed(2)})
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            <div className="flex gap-2">
              <Button
                onClick={handleGenerateLabels}
                disabled={loading || !clusters}
                className="flex-1"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    生成中...
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    生成标签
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

        <OutputPanel loading={loading} title="聚类标签生成结果">
          {results === null && !loading && (
            <div className="flex flex-col items-center justify-center h-96 text-muted-foreground">
              <Tag className="h-16 w-16 mb-4 opacity-20" />
              <p>请先生成聚类标签或使用示例数据</p>
            </div>
          )}

          {results && (
            <div className="space-y-4">
              {results.map((result) => (
                <Card key={result.clusterId}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{
                            backgroundColor:
                              clusterColors[result.clusterId as keyof typeof clusterColors].color,
                          }}
                        />
                        <CardTitle className="text-base">
                          聚类 {result.clusterId} 标签
                        </CardTitle>
                      </div>
                      <Badge
                        variant="outline"
                        className="border-current"
                        style={{ color: getConfidenceColor(result.confidence) }}
                      >
                        置信度 {(result.confidence * 100).toFixed(0)}%
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* 生成的标签 */}
                      <div>
                        <h4 className="text-sm font-medium mb-2">生成标签</h4>
                        {editingLabel === result.clusterId ? (
                          <div className="flex gap-2">
                            <Input
                              value={editedLabel}
                              onChange={(e) => setEditedLabel(e.target.value)}
                              className="flex-1"
                            />
                            <Button
                              size="sm"
                              onClick={() => handleSaveLabel(result.clusterId)}
                            >
                              <Save className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={handleCancelEdit}
                            >
                              取消
                            </Button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between p-3 bg-primary/10 border border-primary/20 rounded-lg">
                            <span className="font-semibold text-lg">{result.generatedLabel}</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEditLabel(result.clusterId, result.generatedLabel)}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>

                      {/* 置信度进度条 */}
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">标签置信度</span>
                          <span className="font-semibold">
                            {(result.confidence * 100).toFixed(0)}%
                          </span>
                        </div>
                        <Progress value={result.confidence * 100} className="h-2" />
                      </div>

                      {/* 备选标签 */}
                      {result.alternativeLabels && result.alternativeLabels.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium mb-2">备选标签</h4>
                          <div className="flex flex-wrap gap-2">
                            {result.alternativeLabels.map((label, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                                onClick={() => {
                                  setResults(
                                    results.map((r) =>
                                      r.clusterId === result.clusterId
                                        ? { ...r, generatedLabel: label }
                                        : r
                                    )
                                  );
                                }}
                              >
                                {label}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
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
                      <p className="text-sm text-muted-foreground">聚类数</p>
                      <p className="text-2xl font-bold">{results.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">平均置信度</p>
                      <p className="text-2xl font-bold">
                        {(results.reduce((sum, r) => sum + r.confidence, 0) / results.length * 100).toFixed(0)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">高置信度标签</p>
                      <p className="text-2xl font-bold">
                        {results.filter((r) => r.confidence >= 0.8).length}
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
