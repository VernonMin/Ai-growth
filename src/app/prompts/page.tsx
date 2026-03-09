'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare,
  Copy,
  Check,
  Search,
  Sparkles,
  Code2,
  PenTool,
  Image as ImageIcon,
  FileText,
  Briefcase,
  GraduationCap
} from 'lucide-react';

const promptCategories = [
  { name: '全部', count: 256 },
  { name: '代码生成', icon: Code2, count: 65 },
  { name: '内容创作', icon: PenTool, count: 58 },
  { name: '图像提示', icon: ImageIcon, count: 45 },
  { name: '文档处理', icon: FileText, count: 38 },
  { name: '商业应用', icon: Briefcase, count: 28 },
  { name: '教育学习', icon: GraduationCap, count: 22 },
];

const prompts = [
  {
    id: 1,
    title: '代码重构专家',
    category: '代码生成',
    description: '优化代码质量，提高代码可读性和性能',
    icon: Code2,
    template: `你是一位资深的软件工程师，擅长代码重构和优化。请按照以下要求重构代码：

代码内容：
[粘贴你的代码]

重构要求：
1. 提高代码可读性和可维护性
2. 优化性能和效率
3. 遵循最佳实践和设计模式
4. 添加必要的注释

请提供重构后的代码，并说明改进点。`,
    usage: '12.5K',
    isHot: true,
  },
  {
    id: 2,
    title: '文章写作助手',
    category: '内容创作',
    description: '生成高质量的文章和博客内容',
    icon: PenTool,
    template: `你是一位专业的内容创作者，擅长撰写引人入胜的文章。请根据以下要求撰写一篇文章：

主题：[文章主题]
目标受众：[目标读者]
字数要求：[字数]
风格：[正式/轻松/专业]

文章要求：
1. 结构清晰，逻辑连贯
2. 内容有价值，见解独到
3. 语言流畅，易于理解
4. 适当使用实例和数据支持

请开始撰写文章。`,
    usage: '9.8K',
    isHot: true,
  },
  {
    id: 3,
    title: 'AI绘画提示词',
    category: '图像提示',
    description: '生成高质量的AI绘画提示词',
    icon: ImageIcon,
    template: `你是一位专业的AI绘画提示词工程师。请根据以下描述生成详细的AI绘画提示词：

画面描述：[画面内容描述]
艺术风格：[如：赛博朋克、油画、水彩、摄影等]
构图要求：[如：特写、全景、三分法等]
细节要求：[需要强调的细节]

提示词格式：
请包含以下元素：
- 主体描述
- 风格标签
- 质量修饰词
- 构图指示
- 光影效果

请提供英文提示词，适合Midjourney或Stable Diffusion使用。`,
    usage: '8.2K',
    isHot: true,
  },
  {
    id: 4,
    title: '技术文档生成',
    category: '文档处理',
    description: '自动生成专业的技术文档',
    icon: FileText,
    template: `你是一位技术文档专家，擅长撰写清晰、准确的技术文档。请根据以下信息生成技术文档：

文档类型：[API文档/用户手册/开发指南]
项目/产品名称：[名称]
功能描述：[功能简介]
目标读者：[开发者/用户]

文档要求：
1. 结构完整，包含必要章节
2. 内容准确，术语统一
3. 提供示例和最佳实践
4. 便于阅读和查找

请生成完整的技术文档。`,
    usage: '6.5K',
    isHot: false,
  },
  {
    id: 5,
    title: '商业计划书生成',
    category: '商业应用',
    description: '创建专业的商业计划书',
    icon: Briefcase,
    template: `你是一位经验丰富的商业顾问，擅长撰写商业计划书。请根据以下信息生成商业计划书：

项目名称：[项目名称]
行业领域：[所属行业]
核心产品/服务：[简要描述]
目标市场：[市场定位]

商业计划书应包含：
1. 执行摘要
2. 市场分析
3. 产品/服务介绍
4. 商业模式
5. 竞争分析
6. 营销策略
7. 财务预测
8. 风险分析

请提供专业的商业计划书框架和内容。`,
    usage: '4.8K',
    isHot: false,
  },
  {
    id: 6,
    title: '学习计划制定',
    category: '教育学习',
    description: '个性化的学习路径规划',
    icon: GraduationCap,
    template: `你是一位专业的学习规划师，擅长制定个性化的学习计划。请根据以下信息制定学习计划：

学习目标：[你想达成的目标]
当前水平：[你的基础情况]
可用时间：[每天/每周可投入的时间]
学习期限：[期望完成时间]

学习计划要求：
1. 分阶段设定学习目标
2. 推荐具体的学习资源
3. 安排合理的学习进度
4. 设计实践项目和练习
5. 设置检查点和评估标准

请制定详细的学习计划。`,
    usage: '5.2K',
    isHot: true,
  },
  {
    id: 7,
    title: 'Bug诊断助手',
    category: '代码生成',
    description: '帮助诊断和解决代码问题',
    icon: Code2,
    template: `你是一位资深的软件调试专家，擅长快速定位和解决代码问题。请帮助诊断以下代码问题：

代码内容：
[粘贴你的代码]

遇到的问题：
[描述错误信息或异常行为]

请提供：
1. 问题原因分析
2. 详细的解决方案
3. 防止类似问题的建议
4. 修复后的完整代码

请逐步解释你的思考过程。`,
    usage: '7.6K',
    isHot: true,
  },
  {
    id: 8,
    title: '营销文案创作',
    category: '内容创作',
    description: '撰写吸引人的营销文案',
    icon: PenTool,
    template: `你是一位资深的营销文案专家，擅长创作有说服力的营销内容。请根据以下信息创作营销文案：

产品/服务：[名称]
核心卖点：[独特优势]
目标客户：[目标人群]
文案类型：[广告/社交媒体/邮件]
字数要求：[字数]

文案要求：
1. 抓住注意力，引发兴趣
2. 突出产品价值和优势
3. 激发行动欲望
4. 符合目标受众语言习惯

请创作具有转化力的营销文案。`,
    usage: '6.3K',
    isHot: false,
  },
];

export default function PromptsPage() {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleCopy = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-8 py-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <MessageSquare className="h-8 w-8" />
              Prompts
            </h1>
            <p className="text-muted-foreground">
              高效的提示词模板和最佳实践，优化AI交互体验
            </p>
          </div>
        </div>
      </div>

      <div className="container px-8 py-8">
        {/* Search */}
        <div className="mb-8 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索提示词..."
            className="w-full pl-10 pr-4 py-3 border rounded-lg bg-background"
          />
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {promptCategories.map((category) => {
              const Icon = category.icon || Sparkles;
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

        {/* Hot Prompts */}
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-yellow-500" />
            <h2 className="text-2xl font-semibold">热门提示词</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {prompts.filter(prompt => prompt.isHot).slice(0, 4).map((prompt) => {
              const Icon = prompt.icon;
              return (
                <Card key={prompt.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{prompt.title}</CardTitle>
                          <Badge variant="secondary" className="text-xs mt-1">
                            {prompt.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <CardDescription>{prompt.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-4 bg-muted rounded-lg">
                        <pre className="text-sm whitespace-pre-wrap font-mono overflow-x-auto">
                          {prompt.template.slice(0, 150)}...
                        </pre>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {prompt.usage} 次使用
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCopy(prompt.template, prompt.id)}
                        >
                          {copiedId === prompt.id ? (
                            <>
                              <Check className="mr-2 h-4 w-4" />
                              已复制
                            </>
                          ) : (
                            <>
                              <Copy className="mr-2 h-4 w-4" />
                              复制
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* All Prompts */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">全部提示词</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {prompts.map((prompt) => {
              const Icon = prompt.icon;
              return (
                <Card key={prompt.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-base truncate">{prompt.title}</CardTitle>
                          {prompt.isHot && (
                            <Badge className="bg-red-500 text-xs px-1.5 py-0">热</Badge>
                          )}
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {prompt.category}
                        </Badge>
                      </div>
                    </div>
                    <CardDescription className="text-sm mt-2">
                      {prompt.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{prompt.usage}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(prompt.template, prompt.id)}
                      >
                        {copiedId === prompt.id ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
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
