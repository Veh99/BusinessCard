import { MouseEvent, useRef } from 'react';
import { Button } from './Button';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

type MagneticButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function MagneticButton({ children, variant = 'primary', ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <Button
      ref={ref}
      variant={variant}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...props}
    >
      {children}
    </Button>
  );
}
