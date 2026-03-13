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
  Code,
  ChevronRight,
  Terminal,
  Cpu,
  Shield,
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="max-w-4xl mx-auto">

          {/* System status HUD */}
          <div className="flex justify-center mb-6">
            <div className="progress-card">
              <div className="flex items-center gap-2" style={{ color: 'rgba(0,255,255,0.6)' }}>
                <span className="inline-block h-2 w-2 rounded-full bg-green-400 animate-pulse"
                  style={{ boxShadow: '0 0 6px #00ff41' }}
                />
                <span className="text-xs font-mono tracking-wider uppercase">
                  SYS_ONLINE · 学习进度
                </span>
              </div>
              <div className="neon-progress w-28">
                <div className="neon-progress-fill" style={{ width: '60%' }} />
              </div>
              <span className="text-xs font-mono" style={{ color: '#00ffff' }}>60%</span>
            </div>
          </div>

          {/* Hero Badge */}
          <div className="flex justify-center mb-8">
            <div className="hero-badge">
              <Terminal className="h-3.5 w-3.5" />
              <span>// AI_GROWTH_SYSTEM · 为AI从业者设计</span>
            </div>
          </div>

          {/* Decorative corner elements */}
          <div className="relative inline-block w-full">
            {/* Corner decorations */}
            <span className="absolute top-0 left-6 w-6 h-6 border-t-2 border-l-2 border-cyan-400/40 pointer-events-none" />
            <span className="absolute top-0 right-6 w-6 h-6 border-t-2 border-r-2 border-cyan-400/40 pointer-events-none" />
            <span className="absolute bottom-0 left-6 w-6 h-6 border-b-2 border-l-2 border-fuchsia-400/40 pointer-events-none" />
            <span className="absolute bottom-0 right-6 w-6 h-6 border-b-2 border-r-2 border-fuchsia-400/40 pointer-events-none" />

            {/* Hero Title */}
            <h1 className="hero-title px-10 py-4">
              从好奇出发，到从容驾驭
            </h1>
          </div>

          {/* Hero Subtitle */}
          <p className="hero-subtitle">
            知径（Pathwise）致力于为AI从业者提供系统化的学习路径、<br />
            实用的工具资源和前沿的行业动态，帮助你在AI时代快速成长。
          </p>

          {/* Hero Actions */}
          <div className="hero-actions">
            <button className="btn-primary-gradient flex items-center gap-2">
              <Play className="h-4 w-4 fill-current" />
              INIT_LEARNING
            </button>
            <button className="btn-secondary-outline flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              EXPLORE_PATHS
            </button>
          </div>

          {/* Decorative stat strip */}
          <div className="flex items-center justify-center gap-8 mt-10 text-xs font-mono">
            {[
              { label: 'CAREER_PATHS', value: '06' },
              { label: 'AI_TOOLS', value: '52+' },
              { label: 'AI_MODELS', value: '128+' },
              { label: 'GUIDES', value: '45+' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span className="text-xl font-bold"
                  style={{ color: '#00ffff', textShadow: '0 0 12px rgba(0,255,255,0.6)' }}
                >
                  {stat.value}
                </span>
                <span style={{ color: 'rgba(0,255,255,0.35)', letterSpacing: '0.1em' }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Neon divider */}
      <div className="container px-8">
        <hr className="neon-divider" />
      </div>

      {/* Features Grid */}
      <div className="container px-8 py-12">
        {/* Section label */}
        <div className="mb-8">
          <span className="cyber-tag">CORE_FEATURES</span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* Card 1 */}
          <Card className="card-tech">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="icon-neon-cyan h-12 w-12 flex-shrink-0">
                  <BarChart2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="cyber-tag mb-2">DATA_DRIVEN</div>
                  <h3 className="font-semibold mb-1 font-mono text-sm tracking-wide"
                    style={{ color: 'rgba(200,235,240,0.9)' }}
                  >
                    数据驱动
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(150,190,200,0.5)' }}>
                    基于真实岗位需求构建学习路径
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card 2 */}
          <Card className="card-tech">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="icon-neon-magenta h-12 w-12 flex-shrink-0">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <div className="cyber-tag-magenta mb-2">REALTIME</div>
                  <h3 className="font-semibold mb-1 font-mono text-sm tracking-wide"
                    style={{ color: 'rgba(200,235,240,0.9)' }}
                  >
                    实时更新
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(150,190,200,0.5)' }}>
                    追踪AI领域最新动态和趋势
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card 3 */}
          <Card className="card-tech">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="icon-neon-cyan h-12 w-12 flex-shrink-0">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <div className="cyber-tag mb-2">EFFICIENCY</div>
                  <h3 className="font-semibold mb-1 font-mono text-sm tracking-wide"
                    style={{ color: 'rgba(200,235,240,0.9)' }}
                  >
                    高效工具
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(150,190,200,0.5)' }}>
                    精选50+实用工具提升工作效率
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card 4 */}
          <Card className="card-tech">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="icon-neon-magenta h-12 w-12 flex-shrink-0">
                  <Code className="h-5 w-5" />
                </div>
                <div>
                  <div className="cyber-tag-magenta mb-2">PRACTICE</div>
                  <h3 className="font-semibold mb-1 font-mono text-sm tracking-wide"
                    style={{ color: 'rgba(200,235,240,0.9)' }}
                  >
                    实战导向
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(150,190,200,0.5)' }}>
                    丰富的实战项目和案例教程
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Neon divider */}
      <div className="container px-8">
        <hr className="neon-divider" />
      </div>

      {/* Learning Paths Preview */}
      <div className="container px-8 pb-16">
        <div className="mb-10">
          <span className="cyber-tag mb-3 inline-block">CAREER_PATHS</span>
          <h2 className="text-2xl font-bold font-mono tracking-wide mt-3"
            style={{ color: 'rgba(200,235,240,0.95)' }}
          >
            <span style={{ color: 'rgba(0,255,255,0.4)', marginRight: '0.5rem', fontWeight: 400 }}>//</span>
            热门学习路径
          </h2>
          <p className="text-sm mt-2 font-mono" style={{ color: 'rgba(150,190,200,0.5)' }}>
            选择适合你的职业发展路线，系统化提升AI技能
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {/* Path 1 */}
          <Card className="card-tech group">
            <CardContent className="p-6">
              {/* Path icon */}
              <div className="mb-5 flex h-14 w-14 items-center justify-center border border-cyan-400/30 bg-cyan-400/08"
                style={{
                  boxShadow: '0 0 12px rgba(0,255,255,0.15)',
                  clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)',
                }}
              >
                <BookOpen className="h-6 w-6" style={{ color: '#00ffff', filter: 'drop-shadow(0 0 6px #00ffff)' }} />
              </div>
              <div className="cyber-tag mb-3">PATH_001</div>
              <h3 className="text-lg font-semibold mb-2 font-mono tracking-wide"
                style={{ color: 'rgba(200,235,240,0.95)' }}
              >
                AI工程师
              </h3>
              <p className="text-xs leading-relaxed mb-5" style={{ color: 'rgba(150,190,200,0.5)' }}>
                掌握机器学习、深度学习核心技能，成为优秀的AI工程师
              </p>
              <div className="flex items-center justify-between text-xs font-mono">
                <span style={{ color: 'rgba(0,255,255,0.4)' }}>12_STAGES</span>
                <span style={{ color: '#00ffff', textShadow: '0 0 6px rgba(0,255,255,0.6)' }}>
                  30D_COMPLETE
                </span>
              </div>
              {/* Progress bar */}
              <div className="neon-progress mt-3">
                <div className="neon-progress-fill" style={{ width: '45%' }} />
              </div>
            </CardContent>
          </Card>

          {/* Path 2 */}
          <Card className="card-tech group">
            <CardContent className="p-6">
              <div className="mb-5 flex h-14 w-14 items-center justify-center border border-fuchsia-400/30 bg-fuchsia-400/08"
                style={{
                  boxShadow: '0 0 12px rgba(255,0,255,0.15)',
                  clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)',
                }}
              >
                <Sparkles className="h-6 w-6" style={{ color: '#ff00ff', filter: 'drop-shadow(0 0 6px #ff00ff)' }} />
              </div>
              <div className="cyber-tag-magenta mb-3">PATH_002</div>
              <h3 className="text-lg font-semibold mb-2 font-mono tracking-wide"
                style={{ color: 'rgba(200,235,240,0.95)' }}
              >
                提示词工程师
              </h3>
              <p className="text-xs leading-relaxed mb-5" style={{ color: 'rgba(150,190,200,0.5)' }}>
                学习Prompt工程最佳实践，提升AI交互效率
              </p>
              <div className="flex items-center justify-between text-xs font-mono">
                <span style={{ color: 'rgba(255,0,255,0.4)' }}>08_STAGES</span>
                <span style={{ color: '#ff00ff', textShadow: '0 0 6px rgba(255,0,255,0.6)' }}>
                  14D_COMPLETE
                </span>
              </div>
              <div className="neon-progress mt-3">
                <div className="neon-progress-fill" style={{ width: '65%' }} />
              </div>
            </CardContent>
          </Card>

          {/* Path 3 */}
          <Card className="card-tech group">
            <CardContent className="p-6">
              <div className="mb-5 flex h-14 w-14 items-center justify-center border border-cyan-400/30 bg-cyan-400/08"
                style={{
                  boxShadow: '0 0 12px rgba(0,255,255,0.15)',
                  clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)',
                }}
              >
                <Cpu className="h-6 w-6" style={{ color: '#00ffff', filter: 'drop-shadow(0 0 6px #00ffff)' }} />
              </div>
              <div className="cyber-tag mb-3">PATH_003</div>
              <h3 className="text-lg font-semibold mb-2 font-mono tracking-wide"
                style={{ color: 'rgba(200,235,240,0.95)' }}
              >
                AI产品经理
              </h3>
              <p className="text-xs leading-relaxed mb-5" style={{ color: 'rgba(150,190,200,0.5)' }}>
                理解AI技术原理，打造成功的AI产品
              </p>
              <div className="flex items-center justify-between text-xs font-mono">
                <span style={{ color: 'rgba(0,255,255,0.4)' }}>10_STAGES</span>
                <span style={{ color: '#00ffff', textShadow: '0 0 6px rgba(0,255,255,0.6)' }}>
                  21D_COMPLETE
                </span>
              </div>
              <div className="neon-progress mt-3">
                <div className="neon-progress-fill" style={{ width: '30%' }} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* View all link */}
        <div className="mt-8 flex justify-center">
          <Link href="/career-path"
            className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase transition-all hover:gap-3"
            style={{ color: 'rgba(0,255,255,0.5)' }}
          >
            <span style={{ color: 'rgba(0,255,255,0.25)' }}>[</span>
            VIEW_ALL_PATHS
            <ChevronRight className="h-3.5 w-3.5" />
            <span style={{ color: 'rgba(0,255,255,0.25)' }}>]</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
