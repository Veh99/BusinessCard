import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type MockWindowProps = {
  title?: string;
  children: ReactNode;
  className?: string;
};

export function MockWindow({ title, children, className }: MockWindowProps) {
  return (
    <div className={cn('mock-window', className)}>
      <div className="mock-window__bar">
        <span />
        <span />
        <span />
        {title && <strong>{title}</strong>}
      </div>
      {children}
    </div>
  );
}
