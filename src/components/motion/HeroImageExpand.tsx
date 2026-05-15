import { motion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { CinematicImage } from '../ui/CinematicImage';
import { useReducedMotionSafe } from './useReducedMotionSafe';

type HeroImageExpandProps = {
  src: string;
  progress: MotionValue<number>;
};

export function HeroImageExpand({ src, progress }: HeroImageExpandProps) {
  const reduced = useReducedMotionSafe();
  const scale = useTransform(progress, [0, 0.82], reduced ? [0.28, 0.28] : [0.28, 1]);
  const y = useTransform(progress, [0, 0.82], reduced ? [0, 0] : [255, 0]);
  const opacity = useTransform(progress, [0, 0.88, 1], [1, 1, 0]);
  const frameOpacity = useTransform(progress, [0, 0.54], reduced ? [1, 1] : [1, 0]);
  const imageRadius = useTransform(progress, [0, 0.82], reduced ? [26, 26] : [26, 0]);
  const captionY = useTransform(progress, [0.5, 0.78], reduced ? [0, 0] : [24, 0]);
  const captionOpacity = useTransform(progress, [0.5, 0.7], [0, 1]);
  const leftWordX = useTransform(progress, [0.18, 0.58], reduced ? ['-62vw', '-62vw'] : ['-62vw', '0vw']);
  const rightWordX = useTransform(progress, [0.18, 0.58], reduced ? ['62vw', '62vw'] : ['62vw', '0vw']);

  return (
    <motion.div className="hero-expand" style={{ opacity, y }}>
      <motion.div className="hero-expand__visual" style={{ scale, borderRadius: imageRadius }}>
        <motion.div className="hero-expand__frame" style={{ opacity: frameOpacity }} />
        <CinematicImage src={src} alt="Системный интерфейс и workflow" variant="hero" />
        <div className="hero-expand__words" aria-hidden="true">
          <motion.span className="hero-expand__word hero-expand__word--left" style={{ x: leftWordX }}>
            системы
          </motion.span>
          <motion.span className="hero-expand__word hero-expand__word--right" style={{ x: rightWordX }}>
            работают
          </motion.span>
        </div>
      </motion.div>
      <motion.div className="hero-expand__caption" style={{ opacity: captionOpacity, y: captionY }}>
        <span>Realtime system view</span>
        <strong>Сначала виден продукт. Затем раскрывается система.</strong>
      </motion.div>
    </motion.div>
  );
}
