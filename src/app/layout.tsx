import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// 仅使用最稳定的 Inter 字体，避免冲突
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '每日塔罗 - Mystic Tarot',
  description: '基于伟特塔罗牌的在线占卜工具，探索内心深处的智慧与指引。',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <head>
        {/* 关键：通过链接标签引入魔幻字体，完全绕过 `next/font` 的潜在问题 */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&display=swap" rel="stylesheet" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className={`${inter.className} antialiased min-h-screen`}>
        {/* 装饰性光晕背景 - 使用纯 div 实现 */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-64 -left-64 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-64 -right-64 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl"></div>
        </div>

        {/* 主要内容容器 */}
        <div className="relative z-10">
          {children}
        </div>
        
        {/* 页脚装饰线 */}
        <div className="fixed bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f4d03f]/30 to-transparent"></div>
      </body>
    </html>
  )
}