import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp,
  Flame,
  Clock,
  Zap,
  BrainCircuit,
  Code2,
  Image,
  MessageSquare,
  ExternalLink,
  Activity
} from 'lucide-react';

const trends = [
  {
    id: 1,
    title: '大语言模型性能持续突破',
    description: 'GPT-5、Claude 4等新一代模型在推理能力和上下文理解上取得重大进展',
    category: '大模型',
    trend: 'up',
    change: '+45%',
    time: '2小时前',
    icon: BrainCircuit,
  },
  {
    id: 2,
    title: '多模态AI应用爆发',
    description: '文生图、文生视频等多模态技术广泛应用于创意和内容生产',
    category: '多模态',
    trend: 'up',
    change: '+78%',
    time: '4小时前',
    icon: Image,
  },
  {
    id: 3,
    title: 'AI编程助手成为标配',
    description: 'GitHub Copilot、Cursor等工具大幅提升开发效率，AI编程助手普及率快速提升',
    category: 'AI工具',
    trend: 'up',
    change: '+62%',
    time: '6小时前',
    icon: Code2,
  },
  {
    id: 4,
    title: '对话式AI进入企业级应用',
    description: '企业开始大规模部署智能客服和知识助手，对话式AI商业化加速',
    category: '企业应用',
    trend: 'up',
    change: '+55%',
    time: '8小时前',
    icon: MessageSquare,
  },
];

const hotTopics = [
  {
    title: 'GPT-5发布时间',
    mentions: '12.5K',
    growth: '+23%',
  },
  {
    title: 'AI Agent架构',
    mentions: '9.8K',
    growth: '+18%',
  },
  {
    title: 'Prompt工程',
    mentions: '8.2K',
    growth: '+15%',
  },
  {
    title: '多模态大模型',
    mentions: '7.6K',
    growth: '+32%',
  },
  {
    title: 'AI算力优化',
    mentions: '6.9K',
    growth: '+12%',
  },
  {
    title: '开源模型生态',
    mentions: '6.3K',
    growth: '+28%',
  },
];

const recentUpdates = [
  {
    title: 'OpenAI发布GPT-5预览版',
    summary: '最新模型在复杂推理任务中表现优异，上下文窗口提升至200K tokens',
    source: 'OpenAI',
    time: '1小时前',
  },
  {
    title: 'Google推出Gemini Ultra',
    summary: '多模态能力全面升级，支持长文本理解和跨模态推理',
    source: 'Google',
    time: '3小时前',
  },
  {
    title: 'Meta发布Llama 3',
    summary: '开源大模型性能跃升，在多项基准测试中达到商用水平',
    source: 'Meta',
    time: '5小时前',
  },
  {
    title: 'Anthropic推出Claude 4',
    summary: '专注于安全和可控性，增强了对复杂指令的理解能力',
    source: 'Anthropic',
    time: '7小时前',
  },
];

export default function AIPulsePage() {
  return (
    <div className="min-h-screen bg-background bg-grid">
      {/* Header */}
      <div className="pt-8 pb-12">
        <div className="container px-8">
          <div className="max-w-2xl">
            <div className="mb-4">
              <Badge className="hero-badge">
                <Activity className="h-3.5 w-3.5 text-primary" />
                <span>实时追踪</span>
              </Badge>
            </div>
            <h1 className="text-4xl font-bold tracking-tight mb-4 flex items-center gap-3">
              <Activity className="h-10 w-10 text-primary" />
              AI Pulse
            </h1>
            <p className="text-lg text-muted-foreground">
              追踪AI领域的最新动态和趋势，把握行业发展脉搏，了解前沿技术
            </p>
          </div>
        </div>
      </div>

      <div className="container px-8 py-8">
        {/* Main Trend */}
        <div className="mb-8">
          <div className="mb-6 flex items-center gap-2">
            <Flame className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-semibold">热门趋势</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {trends.map((trend) => {
              const Icon = trend.icon;
              return (
                <Card key={trend.id} className="card-tech">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <Badge className="mb-2">{trend.category}</Badge>
                          <CardTitle className="text-lg">{trend.title}</CardTitle>
                          <CardDescription className="mt-2">{trend.description}</CardDescription>
                        </div>
                      </div>
                      <div className={`flex items-center gap-1 text-sm font-medium ${trend.trend === 'up' ? 'text-primary' : 'text-destructive'}`}>
                        <TrendingUp className="h-4 w-4" />
                        {trend.change}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {trend.time}
                      </div>
                      <Button variant="ghost" size="sm">
                        了解更多
                        <ExternalLink className="ml-2 h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Hot Topics */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <h2 className="text-2xl font-semibold">热门话题</h2>
            </div>
            <Card className="card-tech">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {hotTopics.map((topic, index) => (
                    <div key={topic.title} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div className="flex items-center gap-4">
                        <div className={`flex h-8 w-8 items-center justify-center rounded text-sm font-bold ${
                          index < 3 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium">{topic.title}</div>
                          <div className="text-sm text-muted-foreground">
                            {topic.mentions} 次提及
                          </div>
                        </div>
                      </div>
                      <Badge variant={parseInt(topic.growth) > 20 ? 'default' : 'secondary'}>
                        {topic.growth}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Updates */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <h2 className="text-2xl font-semibold">最新更新</h2>
            </div>
            <div className="space-y-4">
              {recentUpdates.map((update) => (
                <Card key={update.title} className="card-tech">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">{update.title}</CardTitle>
                    <CardDescription className="text-sm">{update.summary}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between text-sm">
                      <Badge variant="outline">{update.source}</Badge>
                      <span className="text-muted-foreground">{update.time}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
