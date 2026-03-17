import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MainContentProps {
  children: ReactNode;
  className?: string;
}

export function MainContent({ children, className }: MainContentProps) {
  return (
    <main className={cn('flex-1 min-h-screen bg-background', className)}>
      <div className="container mx-auto px-4 py-6 lg:px-8 lg:py-8">
        {children}
      </div>
    </main>
  );
}

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: ReactNode;
}

export function PageHeader({ title, description, icon }: PageHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        {icon && (
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            {icon}
          </div>
        )}
        <h1 className="text-3xl font-bold text-foreground">{title}</h1>
      </div>
      {description && (
        <p className="text-lg text-muted-foreground ml-11">{description}</p>
      )}
    </div>
  );
}

interface ToolLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
  icon?: ReactNode;
}

export function ToolLayout({ children, title, description, icon }: ToolLayoutProps) {
  return (
    <MainContent>
      <PageHeader title={title} description={description} icon={icon} />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {children}
      </div>
    </MainContent>
  );
}

interface InputPanelProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

export function InputPanel({ children, title = '输入', className }: InputPanelProps) {
  return (
    <div className={cn('lg:col-span-2 space-y-4', className)}>
      <div className="bg-card rounded-lg border border-border shadow-sm">
        <div className="px-4 py-3 border-b border-border bg-muted/30">
          <h2 className="font-semibold text-foreground">{title}</h2>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

interface OutputPanelProps {
  children: ReactNode;
  title?: string;
  loading?: boolean;
  className?: string;
}

export function OutputPanel({ children, title = '输出结果', loading = false, className }: OutputPanelProps) {
  return (
    <div className={cn('lg:col-span-3 space-y-4', className)}>
      <div className="bg-card rounded-lg border border-border shadow-sm min-h-[500px]">
        <div className="px-4 py-3 border-b border-border bg-muted/30 flex items-center justify-between">
          <h2 className="font-semibold text-foreground">{title}</h2>
          {loading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span>处理中...</span>
            </div>
          )}
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
