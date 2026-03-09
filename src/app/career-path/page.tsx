import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Code, 
  Database, 
  Brain, 
  Target, 
  ChevronRight,
  GraduationCap,
  Award,
  TrendingUp
} from 'lucide-react';

const careerPaths = [
  {
    id: 1,
    title: 'AI工程师',
    description: '专注于AI模型开发、训练和部署的全栈工程师',
    icon: Code,
    level: '高级',
    duration: '12-18个月',
    skills: ['Python', '深度学习', 'TensorFlow', 'PyTorch', '模型优化'],
    salary: '30K-80K',
    courses: 8,
  },
  {
    id: 2,
    title: '机器学习工程师',
    description: '设计和实现机器学习算法，解决实际业务问题',
    icon: Brain,
    level: '中级',
    duration: '9-12个月',
    skills: ['统计学', '算法设计', 'Scikit-learn', '数据处理'],
    salary: '25K-60K',
    courses: 6,
  },
  {
    id: 3,
    title: '数据科学家',
    description: '从数据中提取洞察，支持商业决策',
    icon: Database,
    level: '中级',
    duration: '10-14个月',
    skills: ['数据分析', 'SQL', '可视化', '业务理解'],
    salary: '20K-50K',
    courses: 7,
  },
  {
    id: 4,
    title: 'AI产品经理',
    description: '连接技术与业务，推动AI产品的落地',
    icon: Target,
    level: '中级',
    duration: '8-12个月',
    skills: ['产品思维', '技术理解', '用户研究', '项目管理'],
    salary: '25K-55K',
    courses: 5,
  },
  {
    id: 5,
    title: '提示词工程师',
    description: '精通提示词设计，优化AI交互体验',
    icon: Brain,
    level: '初级',
    duration: '3-6个月',
    skills: ['自然语言处理', '创意写作', '沟通技巧'],
    salary: '15K-35K',
    courses: 4,
  },
  {
    id: 6,
    title: 'AI解决方案架构师',
    description: '设计AI技术架构，实现企业级AI解决方案',
    icon: Code,
    level: '高级',
    duration: '18-24个月',
    skills: ['系统架构', '云计算', 'DevOps', '性能优化'],
    salary: '40K-100K',
    courses: 10,
  },
];

const learningStages = [
  {
    stage: '基础阶段',
    duration: '1-3个月',
    description: '掌握AI基础知识和编程技能',
    topics: ['Python编程', '数学基础', '机器学习概念'],
  },
  {
    stage: '进阶阶段',
    duration: '4-9个月',
    description: '深入学习专业领域和实战项目',
    topics: ['深度学习', '项目实战', '框架使用'],
  },
  {
    stage: '高级阶段',
    duration: '10-18个月',
    description: '掌握前沿技术和复杂问题解决',
    topics: ['模型优化', '架构设计', '系统实现'],
  },
];

export default function CareerPathPage() {
  return (
    <div className="min-h-screen bg-background bg-grid">
      {/* Header */}
      <div className="pt-8 pb-12">
        <div className="container px-8">
          <div className="max-w-2xl">
            <div className="mb-4">
              <Badge className="hero-badge">
                <GraduationCap className="h-3.5 w-3.5 text-primary" />
                <span>系统化学习</span>
              </Badge>
            </div>
            <h1 className="text-4xl font-bold tracking-tight mb-4">岗位路径</h1>
            <p className="text-lg text-muted-foreground">
              探索AI相关的职业发展路径，找到适合你的方向，系统化提升AI技能
            </p>
          </div>
        </div>
      </div>

      <div className="container px-8 py-8">
        {/* Learning Stages */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">学习阶段</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {learningStages.map((stage, index) => (
              <Card key={stage.stage} className="card-tech relative">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <Badge className="mb-2">阶段 {index + 1}</Badge>
                      <CardTitle>{stage.stage}</CardTitle>
                      <CardDescription className="mt-2">{stage.description}</CardDescription>
                    </div>
                    <div className="text-3xl font-bold text-primary/20">{index + 1}</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="text-sm font-medium mb-2">学习时长</div>
                    <div className="text-lg font-semibold">{stage.duration}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium mb-2">学习内容</div>
                    <ul className="space-y-1">
                      {stage.topics.map((topic) => (
                        <li key={topic} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <ChevronRight className="h-4 w-4" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Career Paths */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">职业路径</h2>
            <p className="text-muted-foreground mt-1">
              选择适合你的职业方向，开始学习之旅
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {careerPaths.map((path) => {
              const Icon = path.icon;
              return (
                <Card key={path.id} className="card-tech">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{path.title}</CardTitle>
                          <CardDescription className="text-xs">{path.description}</CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline">{path.level}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">学习时长</span>
                        <span className="font-medium">{path.duration}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">课程数量</span>
                        <span className="font-medium">{path.courses} 门</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">薪资范围</span>
                        <span className="font-medium text-primary">{path.salary}</span>
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-2">核心技能</div>
                        <div className="flex flex-wrap gap-1">
                          {path.skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button className="w-full btn-tech" asChild>
                        <Link href={`/guide?path=${path.id}`}>
                          开始学习
                          <ChevronRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Career Advice */}
        <div className="mb-12">
          <Card className="card-tech">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                    <TrendingUp className="h-6 w-6" />
                    不确定选择哪个路径？
                  </h3>
                  <p className="text-muted-foreground">
                    我们提供职业测评服务，帮助你找到最适合的AI职业发展方向。了解你的优势，制定个性化的学习计划。
                  </p>
                </div>
                <Button size="lg" className="btn-tech">
                  参加职业测评
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
