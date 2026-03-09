'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Briefcase, 
  Activity, 
  Newspaper, 
  Wrench, 
  Cpu, 
  BookOpen, 
  MessageSquare, 
  Database,
  Search,
  Sparkles
} from 'lucide-react';

const navItems = [
  {
    title: '总览',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    title: '岗位路径',
    href: '/career-path',
    icon: Briefcase,
  },
  {
    title: 'AI Pulse',
    href: '/ai-pulse',
    icon: Activity,
    badge: '新',
  },
  {
    title: '新',
    href: '/news',
    icon: Newspaper,
  },
  {
    title: '工具库',
    href: '/tools',
    icon: Wrench,
  },
  {
    title: '模型库',
    href: '/models',
    icon: Cpu,
  },
  {
    title: '实战指南',
    href: '/guide',
    icon: BookOpen,
  },
  {
    title: 'Prompts',
    href: '/prompts',
    icon: MessageSquare,
  },
  {
    title: '资源库',
    href: '/resources',
    icon: Database,
  },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="nav-top h-16">
      <div className="flex h-full max-w-7xl mx-auto px-4 items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 text-white font-bold text-lg shadow-lg">
              P
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white">知径</span>
              <span className="text-xs text-muted-foreground font-medium">Pathwise</span>
            </div>
          </Link>

          {/* Center: Navigation Menu */}
          <div className="hidden lg:flex items-center gap-1">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        'nav-item flex items-center gap-2',
                        isActive
                          ? 'active'
                          : ''
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.title}</span>
                      {item.badge && (
                        <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold bg-red-500 text-white rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Right: Search */}
        <div className="flex items-center gap-4">
          <div className="search-box hidden md:flex">
            <Search className="h-4 w-4" />
            <input type="text" placeholder="搜索课程、工具、资源..." />
          </div>
        </div>
      </div>
    </nav>
  );
}
