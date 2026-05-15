import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { cn } from '../../lib/cn';
import { useReducedMotionSafe } from './useReducedMotionSafe';

type StickyHorizontalProps = {
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
  compact?: boolean;
};

export function StickyHorizontal({ label, title, children, className, compact }: StickyHorizontalProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [distance, setDistance] = useState(0);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const rawX = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const x = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.35 });

  useEffect(() => {
    const update = () => {
      const frame = frameRef.current;
      const track = trackRef.current;
      if (!frame || !track) return;
      setDistance(Math.max(track.scrollWidth - frame.clientWidth, 0));
    };

    update();
    const observer = new ResizeObserver(update);
    if (frameRef.current) observer.observe(frameRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [children]);

  return (
    <section
      ref={sectionRef}
      className={cn('sticky-horizontal', compact && 'sticky-horizontal--compact', className)}
      style={{ '--sticky-distance': `${distance}px` } as React.CSSProperties}
    >
      <div ref={frameRef} className="sticky-horizontal__frame">
        <div className="sticky-horizontal__header">
          <p className="section-label">{label}</p>
          <h2>{title}</h2>
        </div>
        <motion.div ref={trackRef} className="sticky-horizontal__track" style={{ x: reduced ? 0 : x }}>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
