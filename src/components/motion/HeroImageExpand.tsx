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
  const scale = useTransform(
  progress,
  [0, 0.38, 1],
  reduced ? [0.28, 0.28, 0.28] : [0.28, 1, 1]
);

const y = useTransform(
  progress,
  [0, 0.32, 1],
  reduced ? [0, 0, 0] : [180, 0, 0]
);

const opacity = useTransform(
  progress,
  [0, 0.82, 1],
  [1, 1, 0]
);

const frameOpacity = useTransform(
  progress,
  [0, 0.24],
  reduced ? [1, 1] : [1, 0]
);

const imageRadius = useTransform(
  progress,
  [0, 0.38],
  reduced ? [26, 26] : [26, 0]
);

const captionY = useTransform(
  progress,
  [0.28, 0.42],
  reduced ? [0, 0] : [24, 0]
);

const captionOpacity = useTransform(
  progress,
  [0.28, 0.38, 0.78, 0.9],
  [0, 1, 1, 0]
);

const wordsOpacity = useTransform(
  progress,
  [0, 0.18, 0.28, 0.72, 0.84],
  [0, 0, 1, 1, 0]
);

const leftWordX = useTransform(
  progress,
  [0.12, 0.34],
  reduced ? ['-62vw', '-62vw'] : ['-62vw', '0vw']
);

const rightWordX = useTransform(
  progress,
  [0.12, 0.34],
  reduced ? ['62vw', '62vw'] : ['62vw', '0vw']
);

  return (
    <motion.div className="hero-expand" style={{ opacity, y }}>
      <motion.div className="hero-expand__visual" style={{ scale, borderRadius: imageRadius }}>
        <motion.div className="hero-expand__frame" style={{ opacity: frameOpacity }} />
        <CinematicImage src={src} alt="Системный интерфейс и workflow" variant="hero" />
        <div className="hero-expand__words" aria-hidden="true">
          <motion.span className="hero-expand__word hero-expand__word--left" style={{ x: leftWordX }}>
            логика
          </motion.span>
          <motion.span className="hero-expand__word hero-expand__word--right" style={{ x: rightWordX }}>
            красота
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
