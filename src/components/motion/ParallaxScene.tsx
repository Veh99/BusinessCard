import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useReducedMotionSafe } from './useReducedMotionSafe';

type ParallaxSceneProps = {
  children: ReactNode;
  speed?: number;
  className?: string;
};

export function ParallaxScene({ children, speed = 24, className }: ParallaxSceneProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rawY = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  const y = useSpring(rawY, { stiffness: 80, damping: 22, mass: 0.4 });

  return (
    <motion.div ref={ref} className={className} style={{ y: reduced ? 0 : y }}>
      {children}
    </motion.div>
  );
}
