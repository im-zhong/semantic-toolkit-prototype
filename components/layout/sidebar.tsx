'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  FileText,
  Tags,
  Key,
  HelpCircle,
  Quote,
  BookOpen,
  MapPin,
  Network,
  Tag,
  GitGraph,
  Home,
  ChevronLeft,
  ChevronRight,
  Menu,
} from 'lucide-react';
import { useState } from 'react';

const navigationItems = [
  { name: '首页', path: '/', icon: Home },
  { name: '语步识别', path: '/tools/rhetorical-steps', icon: FileText },
  { name: '自动分类', path: '/tools/classification', icon: Tags },
  { name: '关键词识别', path: '/tools/keyword', icon: Key },
  { name: '研究问题识别', path: '/tools/research-question', icon: HelpCircle },
  { name: '引用句识别', path: '/tools/citation', icon: Quote },
  { name: '概念定义识别', path: '/tools/concept-definition', icon: BookOpen },
  { name: '命名实体识别', path: '/tools/named-entity', icon: MapPin },
  { name: '深度聚类', path: '/tools/clustering', icon: Network },
  { name: '聚类标签生成', path: '/tools/cluster-label', icon: Tag },
  { name: '结构化自动综述', path: '/tools/structured-summary', icon: GitGraph },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-primary text-primary-foreground rounded-md shadow-lg"
        aria-label="Toggle menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-40 h-screen bg-background border-r border-border transition-all duration-300',
          collapsed ? 'w-20' : 'w-64',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo/Title */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-border">
            {!collapsed && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <GitGraph className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="font-bold text-lg text-primary">语义计算工具箱</h1>
                  <p className="text-xs text-muted-foreground">AI战略咨询平台</p>
                </div>
              </div>
            )}
            {collapsed && (
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mx-auto">
                <GitGraph className="h-5 w-5 text-primary-foreground" />
              </div>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:flex p-1.5 hover:bg-accent rounded-md transition-colors"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1 px-2">
              {navigationItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group',
                        isActive
                          ? 'bg-primary text-primary-foreground font-medium'
                          : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                      )}
                    >
                      <item.icon
                        className={cn(
                          'h-5 w-5 shrink-0',
                          isActive ? 'text-primary-foreground' : 'text-primary group-hover:text-primary'
                        )}
                      />
                      {!collapsed && (
                        <span className="truncate">{item.name}</span>
                      )}
                      {isActive && !collapsed && (
                        <div className="ml-auto w-1.5 h-1.5 bg-primary-foreground rounded-full" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          {!collapsed && (
            <div className="p-4 border-t border-border">
              <div className="text-xs text-muted-foreground text-center">
                <p>© 2026年 AI战略咨询平台</p>
                <p className="mt-1">版本 v1.0.0</p>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
