'use client';

import { useState } from 'react';
import { MainContent, InputPanel, OutputPanel } from '@/components/layout/main-content';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Network, Play, Loader2, FileText, Plus, X } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { mockClusters } from '@/lib/mock-data';
import { Cluster, Document } from '@/types';
import { simulateProcessing } from '@/lib/utils';

// Generate bubble chart data
const generateBubbleData = (clusters: Cluster[]) => {
  return clusters.flatMap((cluster) => {
    return cluster.documents.map((doc, index) => ({
      cx: cluster.centroid[0] * 100 + (Math.random() - 0.5) * 20,
      cy: cluster.centroid[1] * 100 + (Math.random() - 0.5) * 20,
      r: 10 + Math.random() * 15,
      clusterId: cluster.id,
      clusterLabel: cluster.label,
      docTitle: doc.title,
      clusterDensity: cluster.density,
    }));
  });
};

// Generate scatter plot data for cluster centroids
const generateScatterData = (clusters: Cluster[]) => {
  return clusters.map((cluster) => ({
    x: cluster.centroid[0] * 100,
    y: cluster.centroid[1] * 100,
    z: cluster.centroid[2] * 100,
    clusterId: cluster.id,
    clusterLabel: cluster.label,
    documentCount: cluster.documents.length,
    density: cluster.density,
  }));
};

const clusterColors = {
  1: { color: '#3b82f6', label: '深度学习架构' },
  2: { color: '#10b981', label: '多模态学习' },
  3: { color: '#f59e0b', label: '跨语言处理' },
};

export default function ClusteringPage() {
  const [clusterCount, setClusterCount] = useState('3');
  const [results, setResults] = useState<Cluster[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedCluster, setSelectedCluster] = useState<number | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setResults(null);
    setSelectedCluster(null);
    await simulateProcessing(2000);
    setResults(mockClusters);
    setLoading(false);
  };

  const handleUseExample = () => {
    setResults(mockClusters);
    setSelectedCluster(null);
  };

  const bubbleData = results ? generateBubbleData(results) : [];
  const scatterData = results ? generateScatterData(results) : [];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-sm mb-1">{data.docTitle}</p>
          <p className="text-xs text-gray-600">聚类: {data.clusterLabel}</p>
          <p className="text-xs text-gray-600">密度: {(data.clusterDensity * 100).toFixed(0)}%</p>
        </div>
      );
    }
    return null;
  };

  const CentroidTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-sm mb-1">{data.clusterLabel}</p>
          <p className="text-xs text-gray-600">文档数: {data.documentCount}</p>
          <p className="text-xs text-gray-600">密度: {(data.density * 100).toFixed(0)}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <MainContent>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <InputPanel title="聚类设置">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">聚类数量</label>
              <Select value={clusterCount} onValueChange={(v) => setClusterCount(v || '3')}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2个聚类</SelectItem>
                  <SelectItem value="3">3个聚类</SelectItem>
                  <SelectItem value="4">4个聚类</SelectItem>
                  <SelectItem value="5">5个聚类</SelectItem>
                  <SelectItem value="6">6个聚类</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card className="bg-muted/30 border-dashed">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">文档上传</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center h-24 border-2 border-dashed border-gray-300 rounded-lg">
                  <Plus className="h-6 w-6 text-gray-400 mb-2" />
                  <p className="text-xs text-gray-500">点击或拖拽文件上传</p>
                </div>
              </CardContent>
            </Card>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-800">
                <strong>提示：</strong>支持批量上传PDF、Word、TXT格式的文献文件
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleAnalyze}
                disabled={loading}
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
                    开始聚类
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

        <OutputPanel loading={loading} title="深度聚类结果">
          {results === null && !loading && (
            <div className="flex flex-col items-center justify-center h-96 text-muted-foreground">
              <Network className="h-16 w-16 mb-4 opacity-20" />
              <p>请设置聚类参数并点击"开始聚类"</p>
            </div>
          )}

          {results && (
            <div className="space-y-4">
              <Tabs defaultValue="bubble" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="bubble">气泡图</TabsTrigger>
                  <TabsTrigger value="scatter">聚类中心</TabsTrigger>
                  <TabsTrigger value="list">文档列表</TabsTrigger>
                </TabsList>

                {/* 气泡图可视化 */}
                <TabsContent value="bubble" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">聚类分布气泡图</CardTitle>
                      <CardDescription>每个气泡代表一个文档，大小表示权重</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={400}>
                        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(59, 130, 246, 0.1)" />
                          <XAxis type="number" dataKey="cx" name="X" hide />
                          <YAxis type="number" dataKey="cy" name="Y" hide />
                          <Tooltip content={<CustomTooltip />} />
                          {results.map((cluster) => (
                            <Scatter
                              key={cluster.id}
                              name={cluster.label}
                              data={bubbleData.filter((d) => d.clusterId === cluster.id)}
                              fill={clusterColors[cluster.id as keyof typeof clusterColors].color}
                            >
                              {bubbleData
                                .filter((d) => d.clusterId === cluster.id)
                                .map((entry, index) => (
                                  <Cell key={`cell-${index}`} fillOpacity={0.7} />
                                ))}
                            </Scatter>
                          ))}
                        </ScatterChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">聚类图例</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-4">
                        {results.map((cluster) => (
                          <div
                            key={cluster.id}
                            className="flex items-center gap-2 p-2 rounded-lg border"
                            style={{
                              borderColor: clusterColors[cluster.id as keyof typeof clusterColors].color,
                            }}
                          >
                            <div
                              className="w-4 h-4 rounded-full"
                              style={{
                                backgroundColor: clusterColors[cluster.id as keyof typeof clusterColors].color,
                              }}
                            />
                            <div>
                              <p className="text-sm font-medium">{cluster.label}</p>
                              <p className="text-xs text-muted-foreground">
                                {cluster.documents.length} 篇文献
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* 聚类中心可视化 */}
                <TabsContent value="scatter" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">聚类中心分布</CardTitle>
                      <CardDescription>各聚类的中心位置和大小</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={400}>
                        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(59, 130, 246, 0.1)" />
                          <XAxis type="number" dataKey="x" name="X" hide />
                          <YAxis type="number" dataKey="y" name="Y" hide />
                          <Tooltip content={<CentroidTooltip />} />
                          {results.map((cluster) => (
                            <Scatter
                              key={cluster.id}
                              name={cluster.label}
                              data={scatterData.filter((d) => d.clusterId === cluster.id)}
                              fill={clusterColors[cluster.id as keyof typeof clusterColors].color}
                            />
                          ))}
                        </ScatterChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">聚类详细信息</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {results.map((cluster) => (
                          <div
                            key={cluster.id}
                            className="p-4 border rounded-lg"
                            style={{
                              borderColor: clusterColors[cluster.id as keyof typeof clusterColors].color,
                            }}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold">{cluster.label}</h4>
                              <Badge>{cluster.documents.length} 篇</Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div>
                                <span className="text-muted-foreground">密度：</span>
                                <span className="font-semibold">
                                  {(cluster.density * 100).toFixed(0)}%
                                </span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">中心：</span>
                                <span className="font-semibold">
                                  ({cluster.centroid[0].toFixed(2)}, {cluster.centroid[1].toFixed(2)})
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* 文档列表 */}
                <TabsContent value="list" className="space-y-4">
                  {results.map((cluster) => (
                    <Card key={cluster.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-4 h-4 rounded-full"
                              style={{
                                backgroundColor: clusterColors[cluster.id as keyof typeof clusterColors].color,
                              }}
                            />
                            <CardTitle className="text-base">{cluster.label}</CardTitle>
                          </div>
                          <Badge>{cluster.documents.length} 篇文献</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {cluster.documents.map((doc) => (
                            <div
                              key={doc.id}
                              className="p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                            >
                              <div className="flex items-start gap-2">
                                <FileText className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                                <div className="flex-1">
                                  <p className="text-sm font-medium mb-1">{doc.title}</p>
                                  <p className="text-xs text-muted-foreground line-clamp-2">
                                    {doc.abstract}
                                  </p>
                                  <div className="flex flex-wrap gap-1 mt-2">
                                    {doc.keywords.slice(0, 3).map((keyword, index) => (
                                      <Badge
                                        key={index}
                                        variant="secondary"
                                        className="text-xs"
                                      >
                                        {keyword}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>
              </Tabs>

              {/* 统计信息 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">统计信息</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">聚类数</p>
                      <p className="text-2xl font-bold">{results.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">文档总数</p>
                      <p className="text-2xl font-bold">
                        {results.reduce((sum, c) => sum + c.documents.length, 0)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">平均密度</p>
                      <p className="text-2xl font-bold">
                        {(results.reduce((sum, c) => sum + c.density, 0) / results.length * 100).toFixed(0)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">最大聚类</p>
                      <p className="text-2xl font-bold">
                        {Math.max(...results.map(c => c.documents.length))} 篇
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
