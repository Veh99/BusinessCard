import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: ReactNode;
};

export const Button = forwardRef<HTMLAnchorElement, ButtonProps>(function Button(
  { variant = 'primary', className, children, ...props },
  ref,
) {
  return (
    <a ref={ref} className={cn('button', `button--${variant}`, className)} {...props}>
      {children}
    </a>
  );
});
