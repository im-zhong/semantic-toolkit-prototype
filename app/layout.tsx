import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AI战略咨询平台 - 语义计算工具箱",
  description: "AI战略咨询平台语义计算工具箱，提供语步识别、自动分类、关键词识别等10种语义分析工具",
  keywords: ["语义分析", "自然语言处理", "文献分析", "人工智能", "AI战略"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.variable} antialiased font-sans`}>
        <div className="flex min-h-screen bg-background">
          <Sidebar />
          <div className="flex-1 lg:ml-64 transition-all duration-300">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
