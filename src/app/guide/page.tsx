import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BookOpen,
  PlayCircle,
  Clock,
  Users,
  Star,
  Award,
  TrendingUp,
  ChevronRight,
  Code,
  Brain,
  Target,
  Rocket
} from 'lucide-react';

const guideCategories = [
  { name: '全部', count: 45 },
  { name: '入门教程', count: 15 },
  { name: '进阶实战', count: 18 },
  { name: '项目实战', count: 12 },
];

const learningPaths = [
  {
    id: 1,
    title: 'AI工程师入门路径',
    description: '从零开始，系统学习AI基础知识、核心算法和实战技能',
    level: '初级',
    duration: '3个月',
    courses: 12,
    students: '5000+',
    rating: 4.9,
    color: 'bg-blue-500',
    icon: Code,
  },
  {
    id: 2,
    title: 'Prompt工程精通路径',
    description: '掌握提示词设计技巧，优化AI交互体验',
    level: '中级',
    duration: '1个月',
    courses: 6,
    students: '3000+',
    rating: 4.8,
    color: 'bg-purple-500',
    icon: Brain,
  },
  {
    id: 3,
    title: 'AI产品经理成长路径',
    description: '学习AI产品设计、产品思维和项目管理',
    level: '中级',
    duration: '2个月',
    courses: 8,
    students: '2000+',
    rating: 4.7,
    color: 'bg-green-500',
    icon: Target,
  },
];

const tutorials = [
  {
    id: 1,
    title: 'Python机器学习入门',
    description: '使用Python和Scikit-learn进行机器学习实践',
    category: '入门教程',
    level: '初级',
    duration: '8小时',
    students: '12000',
    rating: 4.8,
    isHot: true,
  },
  {
    id: 2,
    title: '深度学习与TensorFlow实战',
    description: '构建神经网络，实现图像分类和自然语言处理',
    category: '进阶实战',
    level: '中级',
    duration: '12小时',
    students: '8500',
    rating: 4.7,
    isHot: true,
  },
  {
    id: 3,
    title: 'ChatGPT API完整开发指南',
    description: '使用OpenAI API构建智能应用',
    category: '项目实战',
    level: '中级',
    duration: '6小时',
    students: '6800',
    rating: 4.6,
    isHot: true,
  },
  {
    id: 4,
    title: 'AI绘画实战：从零到精通',
    description: '掌握Stable Diffusion和Midjourney的使用技巧',
    category: '入门教程',
    level: '初级',
    duration: '5小时',
    students: '9500',
    rating: 4.5,
    isHot: false,
  },
  {
    id: 5,
    title: '大语言模型微调实践',
    description: '使用LoRA和P-Tuning进行模型微调',
    category: '进阶实战',
    level: '高级',
    duration: '10小时',
    students: '4200',
    rating: 4.7,
    isHot: true,
  },
  {
    id: 6,
    title: 'AI Agent开发实战',
    description: '构建自主智能体，实现自动化任务',
    category: '项目实战',
    level: '高级',
    duration: '15小时',
    students: '3800',
    rating: 4.8,
    isHot: true,
  },
];

const practiceProjects = [
  {
    title: '智能客服系统',
    description: '使用大语言模型构建智能客服',
    difficulty: '中级',
    time: '2周',
  },
  {
    title: 'AI内容生成平台',
    description: '集成多个AI模型的创作工具',
    difficulty: '高级',
    time: '4周',
  },
  {
    title: '图像识别应用',
    description: '基于深度学习的图像分类系统',
    difficulty: '初级',
    time: '1周',
  },
];

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-8 py-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <BookOpen className="h-8 w-8" />
              实战指南
            </h1>
            <p className="text-muted-foreground">
              从入门到精通的实践教程和案例，快速提升AI技能
            </p>
          </div>
        </div>
      </div>

      <div className="container px-8 py-8">
        {/* Categories */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {guideCategories.map((category) => (
              <Button
                key={category.name}
                variant={category.name === '全部' ? 'default' : 'outline'}
                size="sm"
              >
                {category.name}
                <span className="ml-2 text-xs opacity-70">{category.count}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Learning Paths */}
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-2">
            <Award className="h-5 w-5 text-orange-500" />
            <h2 className="text-2xl font-semibold">学习路径</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {learningPaths.map((path) => {
              const Icon = path.icon;
              return (
                <Card key={path.id} className="hover:shadow-lg transition-all duration-300 group">
                  <CardHeader>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${path.color} text-white mb-4`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex items-start justify-between mb-2">
                      <CardTitle className="text-lg">{path.title}</CardTitle>
                      <Badge variant={path.level === '初级' ? 'default' : 'secondary'}>
                        {path.level}
                      </Badge>
                    </div>
                    <CardDescription>{path.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-2 text-center text-sm">
                        <div>
                          <div className="font-medium">{path.duration}</div>
                          <div className="text-xs text-muted-foreground">时长</div>
                        </div>
                        <div>
                          <div className="font-medium">{path.courses} 门</div>
                          <div className="text-xs text-muted-foreground">课程</div>
                        </div>
                        <div>
                          <div className="flex items-center justify-center gap-1">
                            <Star className="h-3 w-3 fill-current text-yellow-500" />
                            <span className="font-medium">{path.rating}</span>
                          </div>
                          <div className="text-xs text-muted-foreground">评分</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {path.students}
                        </div>
                      </div>
                      <Button className="w-full" variant="outline">
                        开始学习
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Tutorials */}
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-2">
            <PlayCircle className="h-5 w-5 text-blue-500" />
            <h2 className="text-2xl font-semibold">教程课程</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {tutorials.map((tutorial) => (
              <Card key={tutorial.id} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant={tutorial.isHot ? 'default' : 'secondary'}>
                        {tutorial.category}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {tutorial.level}
                      </Badge>
                    </div>
                    {tutorial.isHot && (
                      <Badge className="bg-red-500">热门</Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg">{tutorial.title}</CardTitle>
                  <CardDescription>{tutorial.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4 text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {tutorial.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-current text-yellow-500" />
                          {tutorial.rating}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {tutorial.students}
                        </div>
                      </div>
                    </div>
                    <Button className="w-full">
                      <PlayCircle className="mr-2 h-4 w-4" />
                      开始学习
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Practice Projects */}
        <div>
          <div className="mb-6 flex items-center gap-2">
            <Rocket className="h-5 w-5 text-green-500" />
            <h2 className="text-2xl font-semibold">实战项目</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {practiceProjects.map((project) => (
              <Card key={project.title} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <Badge variant="outline">{project.difficulty}</Badge>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {project.time}
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    开始项目
                    <TrendingUp className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
