import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Cpu,
  Star,
  ExternalLink,
  Code,
  MessageSquare,
  Image,
  Video,
  Music,
  Database,
  Brain,
  Zap
} from 'lucide-react';

const modelCategories = [
  { name: '全部', count: 128 },
  { name: '语言模型', count: 45 },
  { name: '多模态', count: 28 },
  { name: '图像生成', count: 22 },
  { name: '视频生成', count: 12 },
  { name: '音频处理', count: 10 },
  { name: '专用模型', count: 11 },
];

const models = [
  {
    id: 1,
    name: 'GPT-5',
    provider: 'OpenAI',
    description: '最新一代大语言模型，强大的推理能力和长上下文理解',
    category: '语言模型',
    icon: Brain,
    parameters: '1.8T',
    contextWindow: '200K',
    rating: 4.9,
    isHot: true,
    isPaid: true,
    features: ['多轮对话', '代码生成', '复杂推理', '文档分析'],
  },
  {
    id: 2,
    name: 'Claude 4',
    provider: 'Anthropic',
    description: '专注于安全和可控性的AI助手，支持长文本处理',
    category: '语言模型',
    icon: MessageSquare,
    parameters: '1.5T',
    contextWindow: '200K',
    rating: 4.8,
    isHot: true,
    isPaid: true,
    features: ['安全可控', '长文本理解', '多语言支持', '代码生成'],
  },
  {
    id: 3,
    name: 'Gemini Ultra',
    provider: 'Google',
    description: '多模态大模型，支持文本、图像、视频等多种输入',
    category: '多模态',
    icon: Zap,
    parameters: '2.0T',
    contextWindow: '1M',
    rating: 4.8,
    isHot: true,
    isPaid: true,
    features: ['多模态理解', '跨模态推理', '长上下文', '实时处理'],
  },
  {
    id: 4,
    name: 'DALL-E 4',
    provider: 'OpenAI',
    description: '最先进的文本到图像生成模型，创建高质量艺术作品',
    category: '图像生成',
    icon: Image,
    parameters: '12B',
    contextWindow: '-',
    rating: 4.7,
    isHot: true,
    isPaid: true,
    features: ['高分辨率', '风格多样', '精确控制', '批量生成'],
  },
  {
    id: 5,
    name: 'Llama 3',
    provider: 'Meta',
    description: '开源大语言模型，性能媲美商用模型',
    category: '语言模型',
    icon: Code,
    parameters: '400B',
    contextWindow: '128K',
    rating: 4.6,
    isHot: false,
    isPaid: false,
    features: ['开源', '高性能', '本地部署', '可定制'],
  },
  {
    id: 6,
    name: 'Sora',
    provider: 'OpenAI',
    description: '革命性的文本到视频生成模型，创建电影级视频',
    category: '视频生成',
    icon: Video,
    parameters: '3B',
    contextWindow: '-',
    rating: 4.7,
    isHot: true,
    isPaid: true,
    features: ['电影级质量', '长视频生成', '物理准确', '风格多样'],
  },
  {
    id: 7,
    name: 'Stable Diffusion XL',
    provider: 'Stability AI',
    description: '开源图像生成模型，支持多种风格和高质量输出',
    category: '图像生成',
    icon: Image,
    parameters: '6.6B',
    contextWindow: '-',
    rating: 4.5,
    isHot: false,
    isPaid: false,
    features: ['开源', '高分辨率', '风格可控', '本地运行'],
  },
  {
    id: 8,
    name: 'Whisper v3',
    provider: 'OpenAI',
    description: '强大的语音识别模型，支持多语言和音频转写',
    category: '音频处理',
    icon: Music,
    parameters: '1.5B',
    contextWindow: '-',
    rating: 4.6,
    isHot: false,
    isPaid: false,
    features: ['多语言', '高精度', '实时转写', '说话人识别'],
  },
  {
    id: 9,
    name: 'Mistral Large',
    provider: 'Mistral AI',
    description: '高性能大语言模型，擅长多语言和复杂推理',
    category: '语言模型',
    icon: Brain,
    parameters: '176B',
    contextWindow: '128K',
    rating: 4.5,
    isHot: false,
    isPaid: true,
    features: ['多语言', '高效推理', '长上下文', '性价比高'],
  },
  {
    id: 10,
    name: 'Pika-1.0',
    provider: 'Pika Labs',
    description: '文本到视频生成，创建高质量短视频内容',
    category: '视频生成',
    icon: Video,
    parameters: '2B',
    contextWindow: '-',
    rating: 4.4,
    isHot: false,
    isPaid: false,
    features: ['快速生成', '多种风格', '易于使用', '免费试用'],
  },
  {
    id: 11,
    name: 'Code Llama',
    provider: 'Meta',
    description: '专为代码优化的语言模型，支持多种编程语言',
    category: '语言模型',
    icon: Code,
    parameters: '34B',
    contextWindow: '100K',
    rating: 4.4,
    isHot: false,
    isPaid: false,
    features: ['代码生成', '代码补全', '调试支持', '多语言'],
  },
  {
    id: 12,
    name: 'Jukebox',
    provider: 'OpenAI',
    description: '音乐生成模型，创造原创音乐作品',
    category: '音频处理',
    icon: Music,
    parameters: '5B',
    contextWindow: '-',
    rating: 4.2,
    isHot: false,
    isPaid: false,
    features: ['音乐生成', '多种风格', '高质量', '可定制'],
  },
];

export default function ModelsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-8 py-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Cpu className="h-8 w-8" />
              模型库
            </h1>
            <p className="text-muted-foreground">
              探索各类AI模型及其应用场景，选择最适合的模型
            </p>
          </div>
        </div>
      </div>

      <div className="container px-8 py-8">
        {/* Categories */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {modelCategories.map((category) => (
              <Button
                key={category.name}
                variant={category.name === '全部' ? 'default' : 'outline'}
                size="sm"
                className="flex items-center gap-2"
              >
                <Database className="h-4 w-4" />
                {category.name}
                <span className="ml-1 text-xs opacity-70">{category.count}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Hot Models */}
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            <h2 className="text-2xl font-semibold">热门模型</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {models.filter(model => model.isHot).slice(0, 6).map((model) => {
              const Icon = model.icon;
              return (
                <Card key={model.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{model.name}</CardTitle>
                          <CardDescription className="text-xs">{model.provider}</CardDescription>
                        </div>
                      </div>
                      <Badge variant="secondary">{model.category}</Badge>
                    </div>
                    <CardDescription>{model.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-2 text-center text-sm">
                        <div>
                          <div className="font-medium">{model.parameters}</div>
                          <div className="text-xs text-muted-foreground">参数量</div>
                        </div>
                        <div>
                          <div className="font-medium">{model.contextWindow}</div>
                          <div className="text-xs text-muted-foreground">上下文</div>
                        </div>
                        <div>
                          <div className="flex items-center justify-center gap-1">
                            <Star className="h-3 w-3 fill-current text-yellow-500" />
                            <span className="font-medium">{model.rating}</span>
                          </div>
                          <div className="text-xs text-muted-foreground">评分</div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {model.features.slice(0, 3).map((feature) => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <Button className="w-full" variant={model.isPaid ? "default" : "outline"}>
                        {model.isPaid ? '访问模型' : '免费使用'}
                        <ExternalLink className="ml-2 h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* All Models */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">全部模型</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {models.map((model) => {
              const Icon = model.icon;
              return (
                <Card key={model.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-base">{model.name}</CardTitle>
                          <CardDescription className="text-xs">{model.provider}</CardDescription>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-xs">{model.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-current text-yellow-500" />
                          {model.rating}
                        </div>
                        <span>{model.parameters}</span>
                        {model.isPaid ? <span className="text-green-600">付费</span> : <span className="text-blue-600">免费</span>}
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
