import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import { Navigation } from '@/components/navigation';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '知径 Pathwise',
    template: '%s | 知径 Pathwise',
  },
  description:
    '知径 Pathwise - 全方位的AI学习与实践平台',
  keywords: [
    'AI',
    '人工智能',
    '知径',
    'Pathwise',
    '学习',
    '岗位路径',
    '工具库',
    '模型库',
  ],
  authors: [{ name: '知径 Pathwise Team' }],
  generator: '知径 Pathwise',
  openGraph: {
    title: '知径 Pathwise',
    description: '全方位的AI学习与实践平台',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.NODE_ENV === 'development';

  return (
    <html lang="zh-CN">
      <body className={`antialiased`}>
        {isDev && <Inspector />}
        <div className="min-h-screen">
          <Navigation />
          <main className="pt-16">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
