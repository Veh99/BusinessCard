import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type SectionHeaderProps = {
  label: string;
  title: string;
  text?: ReactNode;
  className?: string;
  level?: 1 | 2;
};

export function SectionHeader({ label, title, text, className, level = 2 }: SectionHeaderProps) {
  const Heading = level === 1 ? 'h1' : 'h2';

  return (
    <div className={cn('section-header', className)}>
      <p className="section-label">{label}</p>
      <Heading>{title}</Heading>
      {text && <p>{text}</p>}
    </div>
  );
}
