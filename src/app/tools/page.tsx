import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Wrench,
  Star,
  ExternalLink,
  Search,
  Code,
  Image,
  Video,
  FileText,
  MessageSquare,
  Music,
  Database,
  Globe
} from 'lucide-react';

const toolCategories = [
  { name: '全部', icon: Globe, count: 52 },
  { name: '开发工具', icon: Code, count: 15 },
  { name: '图像处理', icon: Image, count: 12 },
  { name: '视频制作', icon: Video, count: 8 },
  { name: '文本处理', icon: FileText, count: 10 },
  { name: '对话助手', icon: MessageSquare, count: 5 },
  { name: '音频处理', icon: Music, count: 2 },
];

const tools = [
  {
    id: 1,
    name: 'GitHub Copilot',
    description: 'AI编程助手，支持多种编程语言，智能代码补全',
    category: '开发工具',
    icon: Code,
    rating: 4.9,
    users: '500万+',
    pricing: '付费',
    isHot: true,
  },
  {
    id: 2,
    name: 'ChatGPT',
    description: 'OpenAI的对话式AI，支持多轮对话和复杂任务',
    category: '对话助手',
    icon: MessageSquare,
    rating: 4.8,
    users: '1亿+',
    pricing: '免费/付费',
    isHot: true,
  },
  {
    id: 3,
    name: 'Midjourney',
    description: '强大的AI图像生成工具，创建高质量艺术作品',
    category: '图像处理',
    icon: Image,
    rating: 4.7,
    users: '1000万+',
    pricing: '付费',
    isHot: true,
  },
  {
    id: 4,
    name: 'Cursor',
    description: 'AI驱动的代码编辑器，智能编程体验',
    category: '开发工具',
    icon: Code,
    rating: 4.6,
    users: '50万+',
    pricing: '免费/付费',
    isHot: false,
  },
  {
    id: 5,
    name: 'Runway ML',
    description: 'AI视频编辑和生成平台，强大的视频处理能力',
    category: '视频制作',
    icon: Video,
    rating: 4.5,
    users: '200万+',
    pricing: '付费',
    isHot: true,
  },
  {
    id: 6,
    name: 'Jasper',
    description: 'AI内容创作工具，帮助快速生成营销文案',
    category: '文本处理',
    icon: FileText,
    rating: 4.4,
    users: '80万+',
    pricing: '付费',
    isHot: false,
  },
  {
    id: 7,
    name: 'Claude',
    description: 'Anthropic的AI助手，专注于安全和可控性',
    category: '对话助手',
    icon: MessageSquare,
    rating: 4.5,
    users: '500万+',
    pricing: '免费/付费',
    isHot: true,
  },
  {
    id: 8,
    name: 'Stable Diffusion',
    description: '开源图像生成模型，支持本地部署和定制',
    category: '图像处理',
    icon: Image,
    rating: 4.3,
    users: '300万+',
    pricing: '免费',
    isHot: false,
  },
  {
    id: 9,
    name: 'Notion AI',
    description: '集成AI的知识管理工具，智能文档处理',
    category: '文本处理',
    icon: FileText,
    rating: 4.4,
    users: '400万+',
    pricing: '付费',
    isHot: false,
  },
  {
    id: 10,
    name: 'Hugging Face',
    description: 'AI模型和数据集托管平台，丰富的开源资源',
    category: '开发工具',
    icon: Database,
    rating: 4.6,
    users: '200万+',
    pricing: '免费',
    isHot: true,
  },
  {
    id: 11,
    name: 'Pika Labs',
    description: 'AI视频生成工具，文本到视频转换',
    category: '视频制作',
    icon: Video,
    rating: 4.2,
    users: '100万+',
    pricing: '免费/付费',
    isHot: true,
  },
  {
    id: 12,
    name: 'Copy.ai',
    description: 'AI文案生成工具，快速创建营销内容',
    category: '文本处理',
    icon: FileText,
    rating: 4.1,
    users: '150万+',
    pricing: '免费/付费',
    isHot: false,
  },
];

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-8 py-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Wrench className="h-8 w-8" />
              工具库
            </h1>
            <p className="text-muted-foreground">
              精选AI开发工具和实用资源，提升你的工作效率
            </p>
          </div>
        </div>
      </div>

      <div className="container px-8 py-8">
        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索工具..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg bg-background"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {toolCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.name}
                  variant={category.name === '全部' ? 'default' : 'outline'}
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {category.name}
                  <span className="ml-1 text-xs opacity-70">{category.count}</span>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Hot Tools */}
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            <h2 className="text-2xl font-semibold">热门工具</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tools.filter(tool => tool.isHot).slice(0, 6).map((tool) => {
              const Icon = tool.icon;
              return (
                <Card key={tool.id} className="hover:shadow-lg transition-all duration-300 group">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <Badge variant="secondary">{tool.category}</Badge>
                    </div>
                    <CardTitle className="text-lg mt-4">{tool.name}</CardTitle>
                    <CardDescription>{tool.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-current text-yellow-500" />
                          <span className="font-medium">{tool.rating}</span>
                        </div>
                        <span className="text-muted-foreground">{tool.users}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant={tool.pricing === '免费' ? 'default' : 'outline'}>
                          {tool.pricing}
                        </Badge>
                        <Button variant="ghost" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground">
                          访问工具
                          <ExternalLink className="ml-2 h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* All Tools */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">全部工具</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Card key={tool.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <Badge variant="secondary" className="text-xs">{tool.category}</Badge>
                    </div>
                    <CardTitle className="text-base mt-3">{tool.name}</CardTitle>
                    <CardDescription className="text-sm">{tool.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-current text-yellow-500" />
                          {tool.rating}
                        </div>
                        <span>{tool.pricing}</span>
                      </div>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
