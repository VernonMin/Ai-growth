import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Play,
  MapPin,
  Sparkles,
  TrendingUp,
  BarChart2,
  Zap,
  BookOpen,
  Code
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="max-w-4xl mx-auto">
          {/* Progress Badge */}
          <div className="flex justify-center mb-6">
            <div className="progress-card">
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm">正在学习：7天入门之旅</span>
              </div>
              <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                <div className="h-full w-3/5 bg-gradient-to-r from-primary to-primary/80 rounded-full" />
              </div>
              <span className="text-xs text-muted-foreground">60%</span>
            </div>
          </div>

          {/* Hero Badge */}
          <div className="flex justify-center mb-8">
            <Badge className="hero-badge">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>面向AI从业者·帮你找到学习方向</span>
            </Badge>
          </div>

          {/* Hero Title */}
          <h1 className="hero-title">
            从好奇出发，到从容驾驭
          </h1>

          {/* Hero Subtitle */}
          <p className="hero-subtitle">
            知径（Pathwise）致力于为AI从业者提供系统化的学习路径、实用的工具资源和前沿的行业动态，帮助你在AI时代快速成长。
          </p>

          {/* Hero Actions */}
          <div className="hero-actions">
            <button className="btn-primary-gradient flex items-center gap-2">
              <Play className="h-4 w-4 fill-current" />
              找到我的起点
            </button>
            <button className="btn-secondary-outline flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              按岗位探索
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container px-8 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="card-tech">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <BarChart2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">数据驱动</h3>
                  <p className="text-sm text-muted-foreground">
                    基于真实岗位需求构建学习路径
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-tech">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">实时更新</h3>
                  <p className="text-sm text-muted-foreground">
                    追踪AI领域最新动态和趋势
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-tech">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">高效工具</h3>
                  <p className="text-sm text-muted-foreground">
                    精选50+实用工具提升工作效率
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-tech">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <Code className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">实战导向</h3>
                  <p className="text-sm text-muted-foreground">
                    丰富的实战项目和案例教程
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Learning Paths Preview */}
      <div className="container px-8 pb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">热门学习路径</h2>
          <p className="text-muted-foreground text-lg">
            选择适合你的职业发展路线，系统化提升AI技能
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="card-tech">
            <CardContent className="p-6">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80">
                <BookOpen className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI工程师</h3>
              <p className="text-muted-foreground text-sm mb-4">
                掌握机器学习、深度学习核心技能，成为优秀的AI工程师
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">12个阶段</span>
                <span className="text-primary font-medium">30天完成</span>
              </div>
            </CardContent>
          </Card>

          <Card className="card-tech">
            <CardContent className="p-6">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent/80">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">提示词工程师</h3>
              <p className="text-muted-foreground text-sm mb-4">
                学习Prompt工程最佳实践，提升AI交互效率
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">8个阶段</span>
                <span className="text-primary font-medium">14天完成</span>
              </div>
            </CardContent>
          </Card>

          <Card className="card-tech">
            <CardContent className="p-6">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80">
                <Zap className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI产品经理</h3>
              <p className="text-muted-foreground text-sm mb-4">
                理解AI技术原理，打造成功的AI产品
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">10个阶段</span>
                <span className="text-primary font-medium">21天完成</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
