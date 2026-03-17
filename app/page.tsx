'use client';

import { MainContent, PageHeader } from '@/components/layout/main-content';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MainContent as Main } from '@/components/layout/main-content';
import { mockStatistics, mockChartData, toolConfigs } from '@/lib/mock-data';
import {
  FileText,
  Tags,
  Key,
  HelpCircle,
  Quote,
  BookOpen,
  MapPin,
  Network,
  Tag,
  GitGraph,
  ArrowRight,
  TrendingUp,
  FileCheck,
  Zap,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import Link from 'next/link';

const toolIcons = {
  FileText,
  Tags,
  Key,
  HelpCircle,
  Quote,
  BookOpen,
  MapPin,
  Network,
  Tag,
  GitGraph,
};

export default function Home() {
  const tools = [
    { id: 'rhetorical-steps', ...toolConfigs.rhetoricalSteps, path: '/tools/rhetorical-steps' },
    { id: 'classification', ...toolConfigs.classification, path: '/tools/classification' },
    { id: 'keyword', ...toolConfigs.keyword, path: '/tools/keyword' },
    { id: 'research-question', ...toolConfigs.researchQuestion, path: '/tools/research-question' },
    { id: 'citation', ...toolConfigs.citation, path: '/tools/citation' },
    { id: 'concept-definition', ...toolConfigs.conceptDefinition, path: '/tools/concept-definition' },
    { id: 'named-entity', ...toolConfigs.namedEntity, path: '/tools/named-entity' },
    { id: 'clustering', ...toolConfigs.clustering, path: '/tools/clustering' },
    { id: 'cluster-label', ...toolConfigs.clusterLabel, path: '/tools/cluster-label' },
    { id: 'structured-summary', ...toolConfigs.structuredSummary, path: '/tools/structured-summary' },
  ];

  return (
    <Main>
      <PageHeader
        title="AI战略咨询平台 - 语义计算工具箱"
        description="提供10种专业语义计算工具，助力AI战略咨询与学术创新"
      />

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">总文档数</CardTitle>
            <FileCheck className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStatistics.totalDocuments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">已处理文档</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">活跃用户</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStatistics.activeUsers}</div>
            <p className="text-xs text-muted-foreground">本月活跃用户</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">分析准确率</CardTitle>
            <Zap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStatistics.accuracy}%</div>
            <p className="text-xs text-muted-foreground">平均准确率</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">日均分析</CardTitle>
            <Zap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStatistics.dailyAnalyses.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">日均分析次数</p>
          </CardContent>
        </Card>
      </div>

      {/* 图表区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* 工具使用统计 */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>工具使用统计</CardTitle>
            <CardDescription>各工具的使用次数分布</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockChartData.toolUsage}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(59, 130, 246, 0.1)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar
                  dataKey="value"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                  animationDuration={1000}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 准确率趋势 */}
        <Card>
          <CardHeader>
            <CardTitle>准确率趋势</CardTitle>
            <CardDescription>最近6个月的准确率变化</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockChartData.accuracyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(59, 130, 246, 0.1)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="accuracy"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', strokeWidth: 2 }}
                  animationDuration={1000}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* 文档类型分布 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>文档类型分布</CardTitle>
            <CardDescription>各类文档的数量占比</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={mockChartData.documentTypes}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  animationDuration={1000}
                >
                  {mockChartData.documentTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 平台介绍 */}
        <Card>
          <CardHeader>
            <CardTitle>平台介绍</CardTitle>
            <CardDescription>AI战略咨询平台语义计算工具箱</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              本平台为政府机构、高校、科研院所提供专业的语义计算工具，助力科研决策和学术创新。
            </p>
            <div className="space-y-2">
              <h4 className="text-sm font-medium">核心功能：</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• 语步识别：自动识别论文语步结构</li>
                <li>• 自动分类：生成中图法分类号</li>
                <li>• 关键词提取：智能提取重要关键词</li>
                <li>• 深度聚类：发现研究主题关联</li>
                <li>• 结构化综述：生成学术综述</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 工具列表 */}
      <div>
        <h2 className="text-2xl font-bold mb-4">语义分析工具</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool) => {
            const Icon = toolIcons[tool.icon as keyof typeof toolIcons];
            return (
              <Card
                key={tool.id}
                className="hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="p-2 rounded-lg group-hover:scale-110 transition-transform"
                        style={{ backgroundColor: `${tool.color}20` }}
                      >
                        {Icon && <Icon className="h-5 w-5" style={{ color: tool.color }} />}
                      </div>
                      <div>
                        <CardTitle className="text-base">{tool.name}</CardTitle>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      可用
                    </Badge>
                  </div>
                  <CardDescription className="mt-2">{tool.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={tool.path}>
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      开始使用
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </Main>
  );
}
