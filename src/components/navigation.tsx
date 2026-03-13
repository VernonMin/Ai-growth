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
  Zap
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
    title: 'AI_PULSE',
    href: '/ai-pulse',
    icon: Activity,
    badge: 'NEW',
  },
  {
    title: '资讯',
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
    title: 'PROMPTS',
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
          <Link href="/" className="flex items-center gap-3 group">
            {/* Cyberpunk logo */}
            <div className="relative flex h-10 w-10 items-center justify-center border border-cyan-400/40 bg-cyan-400/08 text-cyan-400 font-bold text-lg font-mono"
              style={{
                boxShadow: '0 0 12px rgba(0,255,255,0.25), inset 0 0 12px rgba(0,255,255,0.05)',
                clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))',
              }}
            >
              <Zap className="h-5 w-5" style={{ filter: 'drop-shadow(0 0 6px #00ffff)' }} />
              {/* Corner accent */}
              <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-cyan-400/80" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-widest font-mono"
                style={{ color: '#00ffff', textShadow: '0 0 12px rgba(0,255,255,0.6)' }}
              >
                知径
              </span>
              <span className="text-[10px] tracking-[0.2em] font-mono uppercase"
                style={{ color: 'rgba(0,255,255,0.4)' }}
              >
                PATHWISE_v2.0
              </span>
            </div>
          </Link>

          {/* Center: Navigation Menu */}
          <div className="hidden lg:flex items-center gap-0.5">
            <ul className="flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        'nav-item flex items-center gap-1.5',
                        isActive ? 'active' : ''
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.title}</span>
                      {item.badge && (
                        <span className="ml-0.5 px-1 py-0.5 text-[9px] font-bold font-mono tracking-wider"
                          style={{
                            background: 'rgba(255,0,255,0.15)',
                            border: '1px solid rgba(255,0,255,0.5)',
                            color: '#ff00ff',
                            boxShadow: '0 0 6px rgba(255,0,255,0.3)',
                          }}
                        >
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
            <Search className="h-3.5 w-3.5 flex-shrink-0" />
            <input type="text" placeholder="SEARCH_SYSTEM..." />
          </div>
        </div>
      </div>
    </nav>
  );
}
