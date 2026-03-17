'use client';

import { useState } from 'react';
import { MainContent, InputPanel, OutputPanel } from '@/components/layout/main-content';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GitGraph, Play, Loader2, ChevronRight, ChevronDown, BookOpen, FileText } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { mockSummaryTree } from '@/lib/mock-data';
import { SummaryNode } from '@/types';
import { simulateProcessing, getConfidenceColor } from '@/lib/utils';

const nodeTypeColors = {
  'research-question': {
    bg: 'bg-purple-100',
    text: 'text-purple-800',
    border: 'border-purple-300',
    label: '研究问题',
    icon: HelpCircle,
  },
  'method': {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    border: 'border-blue-300',
    label: '方法',
    icon: Settings,
  },
  'progress': {
    bg: 'bg-green-100',
    text: 'text-green-800',
    border: 'border-green-300',
    label: '进展',
    icon: TrendingUp,
  },
  'conclusion': {
    bg: 'bg-orange-100',
    text: 'text-orange-800',
    border: 'border-orange-300',
    label: '结论',
    icon: CheckCircle,
  },
};

import { HelpCircle, Settings, TrendingUp, CheckCircle } from 'lucide-react';

// Recursive component for tree nodes
function TreeNode({
  node,
  level = 0,
  onToggle,
}: {
  node: SummaryNode;
  level?: number;
  onToggle: (nodeId: string) => void;
}) {
  const typeConfig = nodeTypeColors[node.type];
  const Icon = typeConfig.icon;

  return (
    <div className="space-y-2">
      <div
        className="flex items-start gap-3 p-3 rounded-lg border hover:shadow-md transition-shadow"
        style={{
          marginLeft: `${level * 24}px`,
          backgroundColor: `${nodeTypeColors[node.type].bg}20`,
          borderColor: nodeTypeColors[node.type].border,
        }}
      >
        <button
          onClick={() => onToggle(node.id)}
          className="p-1 hover:bg-white rounded transition-colors"
          disabled={!node.children || node.children.length === 0}
        >
          {node.children && node.children.length > 0 ? (
            node.expanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )
          ) : (
            <div className="w-4 h-4" />
          )}
        </button>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className={`p-1.5 rounded ${nodeTypeColors[node.type].bg}`}>
              <Icon className="h-3.5 w-3.5" />
            </div>
            <h4 className="font-semibold text-sm">{node.title}</h4>
            <Badge
              className={nodeTypeColors[node.type].bg + ' ' + nodeTypeColors[node.type].text + ' ' + nodeTypeColors[node.type].border}
            >
              {typeConfig.label}
            </Badge>
          </div>

          <p className="text-xs text-muted-foreground mb-2">{node.content}</p>

          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <FileText className="h-3 w-3" />
              <span className="text-muted-foreground">{node.documentCount} 篇</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-muted-foreground">置信度:</span>
              <span
                className="font-semibold"
                style={{ color: getConfidenceColor(node.confidence) }}
              >
                {(node.confidence * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {node.expanded && node.children && node.children.length > 0 && (
        <div className="space-y-2">
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} level={level + 1} onToggle={onToggle} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function StructuredSummaryPage() {
  const [topic, setTopic] = useState('多模态语义理解');
  const [summaryTree, setSummaryTree] = useState<SummaryNode | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setSummaryTree(null);
    await simulateProcessing(2000);
    setSummaryTree(mockSummaryTree);
    setLoading(false);
  };

  const handleUseExample = () => {
    setSummaryTree(mockSummaryTree);
  };

  const toggleNode = (nodeId: string) => {
    if (!summaryTree) return;

    const toggleNodeRecursive = (node: SummaryNode): SummaryNode => {
      if (node.id === nodeId) {
        return { ...node, expanded: !node.expanded };
      }
      if (node.children && node.children.length > 0) {
        return {
          ...node,
          children: node.children.map(toggleNodeRecursive),
        };
      }
      return node;
    };

    setSummaryTree(toggleNodeRecursive(summaryTree));
  };

  const expandAll = () => {
    if (!summaryTree) return;

    const expandRecursive = (node: SummaryNode): SummaryNode => ({
      ...node,
      expanded: true,
      children: node.children ? node.children.map(expandRecursive) : [],
    });

    setSummaryTree(expandRecursive(summaryTree));
  };

  const collapseAll = () => {
    if (!summaryTree) return;

    const collapseRecursive = (node: SummaryNode): SummaryNode => ({
      ...node,
      expanded: node.id === 'root',
      children: node.children ? node.children.map(collapseRecursive) : [],
    });

    setSummaryTree(collapseRecursive(summaryTree));
  };

  const getNodeStats = (node: SummaryNode) => {
    let count = 1;
    let totalDocs = node.documentCount;
    let totalConfidence = node.confidence;

    if (node.children) {
      node.children.forEach((child) => {
        const stats = getNodeStats(child);
        count += stats.count;
        totalDocs += stats.totalDocs;
        totalConfidence += stats.totalConfidence;
      });
    }

    return { count, totalDocs, totalConfidence };
  };

  const stats = summaryTree ? getNodeStats(summaryTree) : null;

  return (
    <MainContent>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <InputPanel title="综述设置">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">研究主题</label>
              <Textarea
                placeholder="请输入需要生成综述的研究主题..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                rows={3}
              />
            </div>

            <Card className="bg-muted/30 border-dashed">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">文档上传</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center h-24 border-2 border-dashed border-gray-300 rounded-lg">
                  <BookOpen className="h-6 w-6 text-gray-400 mb-2" />
                  <p className="text-xs text-gray-500">点击或拖拽文件上传</p>
                </div>
              </CardContent>
            </Card>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-800">
                <strong>提示：</strong>上传的文献将被用于生成结构化综述，支持PDF、Word、TXT格式
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleGenerate}
                disabled={loading || !topic.trim()}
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
                    生成综述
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

        <OutputPanel loading={loading} title="结构化综述">
          {summaryTree === null && !loading && (
            <div className="flex flex-col items-center justify-center h-96 text-muted-foreground">
              <GitGraph className="h-16 w-16 mb-4 opacity-20" />
              <p>请输入研究主题并点击"生成综述"</p>
            </div>
          )}

          {summaryTree && (
            <div className="space-y-4">
              {/* 操作按钮 */}
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={expandAll}>
                  全部展开
                </Button>
                <Button size="sm" variant="outline" onClick={collapseAll}>
                  全部折叠
                </Button>
              </div>

              {/* 树形结构 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">研究进展结构图</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <TreeNode node={summaryTree} onToggle={toggleNode} />
                  </div>
                </CardContent>
              </Card>

              {/* 统计信息 */}
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">综述统计</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground">节点总数</p>
                        <p className="text-2xl font-bold">{stats?.count || 0}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">文档总数</p>
                        <p className="text-2xl font-bold">{stats?.totalDocs || 0}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">平均置信度</p>
                        <p className="text-2xl font-bold">
                          {stats ? ((stats.totalConfidence / stats.count) * 100).toFixed(0) : 0}%
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">节点类型分布</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {summaryTree && (
                      <div className="space-y-3">
                        {Object.entries(
                          (() => {
                            const counts = {
                              'research-question': 0,
                              'method': 0,
                              'progress': 0,
                              'conclusion': 0,
                            };
                            const countNodes = (node: SummaryNode) => {
                              counts[node.type]++;
                              node.children?.forEach(countNodes);
                            };
                            countNodes(summaryTree);
                            return counts;
                          })()
                        ).map(([type, count]) => (
                          <div key={type} className="flex items-center justify-between">
                            <Badge className={nodeTypeColors[type as keyof typeof nodeTypeColors].bg + ' ' + nodeTypeColors[type as keyof typeof nodeTypeColors].text + ' ' + nodeTypeColors[type as keyof typeof nodeTypeColors].border}>
                              {nodeTypeColors[type as keyof typeof nodeTypeColors].label}
                            </Badge>
                            <span className="font-semibold">{count}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* 总体置信度 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">综述质量评估</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">整体置信度</span>
                        <span className="font-semibold">
                          {stats ? ((stats.totalConfidence / stats.count) * 100).toFixed(0) : 0}%
                        </span>
                      </div>
                      <Progress
                        value={stats ? (stats.totalConfidence / stats.count) * 100 : 0}
                        className="h-2"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">文档覆盖度</span>
                        <span className="font-semibold">
                          {summaryTree ? Math.min((summaryTree.documentCount / 30) * 100, 100).toFixed(0) : 0}%
                        </span>
                      </div>
                      <Progress
                        value={summaryTree ? Math.min((summaryTree.documentCount / 30) * 100, 100) : 0}
                        className="h-2"
                      />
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
