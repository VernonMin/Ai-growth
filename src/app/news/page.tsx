import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Newspaper,
  Clock,
  Eye,
  Share2,
  Bookmark,
  ArrowRight,
  Sparkles,
  Rocket,
  Globe,
  TrendingUp
} from 'lucide-react';

const newsCategories = [
  { name: '全部', count: 156 },
  { name: '大模型', count: 45 },
  { name: 'AI应用', count: 38 },
  { name: '行业动态', count: 32 },
  { name: '技术突破', count: 28 },
  { name: '政策法规', count: 13 },
];

const newsItems = [
  {
    id: 1,
    title: 'OpenAI发布GPT-5预览版：推理能力大幅提升',
    summary: '最新版本在复杂任务处理上表现出色，支持更长上下文窗口，推理速度提升40%',
    category: '大模型',
    image: '/api/placeholder/800/400',
    author: 'TechDaily',
    publishTime: '2小时前',
    views: '12.5K',
    isHot: true,
  },
  {
    id: 2,
    title: '中国AI算力市场规模突破千亿，年增长率达65%',
    summary: '随着大模型应用落地加速，AI算力需求持续爆发，多家企业布局算力基础设施',
    category: '行业动态',
    image: '/api/placeholder/800/400',
    author: '财经时报',
    publishTime: '5小时前',
    views: '8.9K',
    isHot: true,
  },
  {
    id: 3,
    title: 'Meta开源Llama 3：性能媲美商用模型',
    summary: '新一代开源模型在多项基准测试中表现优异，为研究者和开发者提供强大工具',
    category: '技术突破',
    image: '/api/placeholder/800/400',
    author: 'AI前沿',
    publishTime: '8小时前',
    views: '6.7K',
    isHot: false,
  },
  {
    id: 4,
    title: 'AI Agent架构成为新热点，多家科技巨头布局',
    summary: '自主智能体技术快速发展，将AI从对话助手提升到自主行动代理',
    category: 'AI应用',
    image: '/api/placeholder/800/400',
    author: '科技观察',
    publishTime: '12小时前',
    views: '5.3K',
    isHot: false,
  },
  {
    id: 5,
    title: '教育部发文推进AI教育，培养新一代AI人才',
    summary: '多项政策支持AI教育发展，高校纷纷设立AI相关专业，培养复合型人才',
    category: '政策法规',
    image: '/api/placeholder/800/400',
    author: '教育周刊',
    publishTime: '1天前',
    views: '4.2K',
    isHot: false,
  },
  {
    id: 6,
    title: '多模态AI应用爆发，文生视频技术走向商用',
    summary: 'AI视频生成技术快速发展，多家公司推出商用产品，内容生产迎来新变革',
    category: 'AI应用',
    image: '/api/placeholder/800/400',
    author: '数字创意',
    publishTime: '1天前',
    views: '3.8K',
    isHot: false,
  },
];

const featuredNews = [
  {
    title: '2024年AI发展报告：大模型商业化加速',
    description: '深度解析AI行业发展趋势，重点关注技术突破和商业化应用',
    icon: TrendingUp,
  },
  {
    title: '开源AI生态系统蓬勃发展',
    description: '开源模型和工具推动AI技术民主化，降低使用门槛',
    icon: Globe,
  },
  {
    title: 'AI编程助手改变开发方式',
    description: '从GitHub Copilot到Cursor，AI成为开发者的得力助手',
    icon: Rocket,
  },
];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-8 py-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Newspaper className="h-8 w-8" />
              最新资讯
            </h1>
            <p className="text-muted-foreground">
              获取AI行业的最新新闻和重要事件，掌握行业发展动态
            </p>
          </div>
        </div>
      </div>

      <div className="container px-8 py-8">
        {/* Categories */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {newsCategories.map((category) => (
              <Button
                key={category.name}
                variant={category.name === '全部' ? 'default' : 'outline'}
                size="sm"
                className="relative"
              >
                {category.name}
                <span className="ml-2 text-xs opacity-70">{category.count}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Featured News */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-yellow-500" />
              精选专题
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredNews.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full" asChild>
                      <button>
                        阅读专题
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </button>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* News List */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">最新文章</h2>
          </div>
          <div className="space-y-6">
            {newsItems.map((news) => (
              <Card key={news.id} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={news.isHot ? 'default' : 'secondary'}>
                          {news.category}
                        </Badge>
                        {news.isHot && (
                          <Badge className="bg-red-500">热门</Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl mb-2">{news.title}</CardTitle>
                      <CardDescription className="text-base">{news.summary}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {news.publishTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {news.views}
                      </div>
                      <div>{news.author}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Bookmark className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share2 className="h-4 w-4" />
                      </Button>
                      <Button size="sm">
                        阅读全文
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg">
            加载更多
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
