import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { cn } from '../../lib/cn';
import { useReducedMotionSafe } from './useReducedMotionSafe';

type ActiveScaleCardProps = {
  children: ReactNode;
  className?: string;
  yOffset?: number;
};

export function ActiveScaleCard({ children, className, yOffset = 20 }: ActiveScaleCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 72%', 'end 28%'] });
  const scaleRaw = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.96]);
  const opacityRaw = useTransform(scrollYProgress, [0, 0.5, 1], [0.42, 1, 0.42]);
  const yRaw = useTransform(scrollYProgress, [0, 0.5, 1], [yOffset, 0, yOffset]);
  const scale = useSpring(scaleRaw, { stiffness: 120, damping: 22, mass: 0.3 });
  const opacity = useSpring(opacityRaw, { stiffness: 120, damping: 22, mass: 0.3 });
  const y = useSpring(yRaw, { stiffness: 120, damping: 22, mass: 0.3 });

  return (
    <motion.article
      ref={ref}
      className={cn('active-scale-card', className)}
      style={{ scale: reduced ? 1 : scale, opacity: reduced ? 1 : opacity, y: reduced ? 0 : y }}
    >
      {children}
    </motion.article>
  );
}
