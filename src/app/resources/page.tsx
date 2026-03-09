import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Database,
  Book,
  Video,
  FileText,
  ExternalLink,
  Download,
  Star,
  Clock,
  Users,
  Search,
  Filter,
  Code2,
  GraduationCap,
  Briefcase,
  Newspaper
} from 'lucide-react';

const resourceCategories = [
  { name: '全部', count: 520 },
  { name: '学习文档', icon: Book, count: 156 },
  { name: '视频教程', icon: Video, count: 128 },
  { name: '技术论文', icon: FileText, count: 95 },
  { name: '开源项目', icon: Code2, count: 85 },
  { name: '课程资源', icon: GraduationCap, count: 35 },
  { name: '行业报告', icon: Briefcase, count: 21 },
];

const resources = [
  {
    id: 1,
    title: 'Transformer架构详解',
    type: '学习文档',
    description: '深入理解Transformer的核心原理和应用',
    icon: Book,
    author: 'AI实验室',
    publishTime: '2024-01-15',
    views: '15.2K',
    downloads: '8.5K',
    rating: 4.9,
    isHot: true,
    fileFormat: 'PDF',
    fileSize: '2.3MB',
  },
  {
    id: 2,
    title: '深度学习入门到精通',
    type: '视频教程',
    description: '从基础概念到实际应用的完整教程',
    icon: Video,
    author: '技术大学',
    publishTime: '2024-01-10',
    views: '22.8K',
    downloads: '-',
    rating: 4.8,
    isHot: true,
    fileFormat: 'MP4',
    fileSize: '1.2GB',
  },
  {
    id: 3,
    title: 'GPT-4技术报告',
    type: '技术论文',
    description: 'OpenAI官方发布的技术白皮书',
    icon: FileText,
    author: 'OpenAI',
    publishTime: '2024-01-08',
    views: '18.5K',
    downloads: '12.3K',
    rating: 4.9,
    isHot: true,
    fileFormat: 'PDF',
    fileSize: '5.8MB',
  },
  {
    id: 4,
    title: 'AI聊天机器人开源项目',
    type: '开源项目',
    description: '基于大语言模型的智能对话系统',
    icon: Code2,
    author: '开源社区',
    publishTime: '2024-01-05',
    views: '9.6K',
    downloads: '-',
    rating: 4.7,
    isHot: false,
    fileFormat: 'GitHub',
    fileSize: '-',
  },
  {
    id: 5,
    title: '机器学习基础课程',
    type: '课程资源',
    description: '斯坦福大学机器学习课程资料',
    icon: GraduationCap,
    author: 'Stanford',
    publishTime: '2024-01-03',
    views: '12.3K',
    downloads: '6.8K',
    rating: 4.8,
    isHot: true,
    fileFormat: 'ZIP',
    fileSize: '450MB',
  },
  {
    id: 6,
    title: '2024年AI行业发展趋势报告',
    type: '行业报告',
    description: '全面分析AI行业的发展现状和未来趋势',
    icon: Briefcase,
    author: '研究机构',
    publishTime: '2024-01-01',
    views: '8.9K',
    downloads: '4.2K',
    rating: 4.6,
    isHot: false,
    fileFormat: 'PDF',
    fileSize: '3.2MB',
  },
  {
    id: 7,
    title: 'PyTorch实战指南',
    type: '学习文档',
    description: '使用PyTorch构建深度学习模型',
    icon: Book,
    author: '技术团队',
    publishTime: '2023-12-28',
    views: '11.4K',
    downloads: '7.2K',
    rating: 4.7,
    isHot: false,
    fileFormat: 'PDF',
    fileSize: '1.8MB',
  },
  {
    id: 8,
    title: '计算机视觉入门',
    type: '视频教程',
    description: '图像处理和目标识别基础',
    icon: Video,
    author: '视觉实验室',
    publishTime: '2023-12-25',
    views: '7.8K',
    downloads: '-',
    rating: 4.5,
    isHot: false,
    fileFormat: 'MP4',
    fileSize: '850MB',
  },
  {
    id: 9,
    title: '自然语言处理论文集',
    type: '技术论文',
    description: 'NLP领域经典论文合集',
    icon: FileText,
    author: 'NLP社区',
    publishTime: '2023-12-22',
    views: '6.5K',
    downloads: '3.9K',
    rating: 4.6,
    isHot: false,
    fileFormat: 'ZIP',
    fileSize: '25MB',
  },
  {
    id: 10,
    title: '强化学习实战项目',
    type: '开源项目',
    description: '游戏AI和机器人控制项目',
    icon: Code2,
    author: 'RL实验室',
    publishTime: '2023-12-20',
    views: '5.6K',
    downloads: '-',
    rating: 4.4,
    isHot: false,
    fileFormat: 'GitHub',
    fileSize: '-',
  },
  {
    id: 11,
    title: '数据科学基础',
    type: '课程资源',
    description: '数据分析和科学计算入门',
    icon: GraduationCap,
    author: '数据学院',
    publishTime: '2023-12-18',
    views: '8.2K',
    downloads: '4.5K',
    rating: 4.5,
    isHot: false,
    fileFormat: 'ZIP',
    fileSize: '320MB',
  },
  {
    id: 12,
    title: 'AI伦理与安全',
    type: '学习文档',
    description: 'AI系统的伦理考量和安全措施',
    icon: Book,
    author: '伦理委员会',
    publishTime: '2023-12-15',
    views: '4.8K',
    downloads: '2.8K',
    rating: 4.3,
    isHot: false,
    fileFormat: 'PDF',
    fileSize: '1.2MB',
  },
];

const featuredCollections = [
  {
    title: '大语言模型专题',
    description: '深入了解LLM的核心技术和应用',
    icon: FileText,
    resources: 28,
    color: 'bg-blue-500',
  },
  {
    title: '计算机视觉全集',
    description: '图像识别和处理完整资源',
    icon: Video,
    resources: 35,
    color: 'bg-purple-500',
  },
  {
    title: 'AI工具使用指南',
    description: '主流AI工具的使用教程',
    icon: Code2,
    resources: 22,
    color: 'bg-green-500',
  },
];

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-8 py-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Database className="h-8 w-8" />
              资源库
            </h1>
            <p className="text-muted-foreground">
              丰富的学习资料和参考文档，助力你的AI学习之旅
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
              placeholder="搜索资源..."
              className="w-full pl-10 pr-4 py-3 border rounded-lg bg-background"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            筛选
          </Button>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {resourceCategories.map((category) => {
              const Icon = category.icon || Newspaper;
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

        {/* Featured Collections */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">精选合集</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredCollections.map((collection) => {
              const Icon = collection.icon;
              return (
                <Card key={collection.title} className="hover:shadow-lg transition-all duration-300 group">
                  <CardHeader>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${collection.color} text-white mb-4`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">{collection.title}</CardTitle>
                    <CardDescription>{collection.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {collection.resources} 个资源
                      </span>
                      <Button variant="ghost" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground">
                        查看合集
                        <ExternalLink className="ml-2 h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Hot Resources */}
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            <h2 className="text-2xl font-semibold">热门资源</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {resources.filter(resource => resource.isHot).map((resource) => {
              const Icon = resource.icon;
              return (
                <Card key={resource.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        resource.type === '视频教程' ? 'bg-purple-500' :
                        resource.type === '技术论文' ? 'bg-blue-500' :
                        resource.type === '开源项目' ? 'bg-green-500' :
                        resource.type === '课程资源' ? 'bg-orange-500' :
                        'bg-primary'
                      } text-white flex-shrink-0`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-base truncate">{resource.title}</CardTitle>
                          <Badge className="bg-red-500 text-xs px-1.5 py-0">热</Badge>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {resource.type}
                        </Badge>
                      </div>
                    </div>
                    <CardDescription className="text-sm mt-2">
                      {resource.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {resource.views}
                        </div>
                        {resource.downloads !== '-' && (
                          <div className="flex items-center gap-1">
                            <Download className="h-3 w-3" />
                            {resource.downloads}
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-current text-yellow-500" />
                          {resource.rating}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{resource.author}</span>
                        <span>{resource.fileFormat} {resource.fileSize}</span>
                      </div>
                      <Button className="w-full" variant="outline" size="sm">
                        <ExternalLink className="mr-2 h-3 w-3" />
                        查看资源
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* All Resources */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">全部资源</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => {
              const Icon = resource.icon;
              return (
                <Card key={resource.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                        resource.type === '视频教程' ? 'bg-purple-500' :
                        resource.type === '技术论文' ? 'bg-blue-500' :
                        resource.type === '开源项目' ? 'bg-green-500' :
                        resource.type === '课程资源' ? 'bg-orange-500' :
                        'bg-primary/10'
                      } text-white flex-shrink-0`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-sm truncate">{resource.title}</CardTitle>
                          {resource.isHot && (
                            <Badge className="bg-red-500 text-xs px-1 py-0">热</Badge>
                          )}
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {resource.type}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {resource.publishTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-current text-yellow-500" />
                        {resource.rating}
                      </div>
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
