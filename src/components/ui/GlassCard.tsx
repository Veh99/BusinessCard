import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

type GlassCardProps = HTMLAttributes<HTMLElement> & {
  as?: 'article' | 'div' | 'li';
  children: ReactNode;
};

export function GlassCard({ as: Tag = 'article', className, children, ...props }: GlassCardProps) {
  return (
    <Tag className={cn('glass-card', className)} {...props}>
      {children}
    </Tag>
  );
}
