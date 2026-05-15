import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import type { imageScenes } from '../../data/landingContent';
import { CinematicImage } from '../ui/CinematicImage';
import { useReducedMotionSafe } from '../motion/useReducedMotionSafe';

type Scene = (typeof imageScenes)[number];

export function ImageStorySection({ scene, index }: { scene: Scene; index: number }) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [34, -34]);
  const textY = useTransform(scrollYProgress, [0.25, 0.55], reduced ? [0, 0] : [28, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.22, 0.46], [0, 1]);

  return (
    <section ref={ref} className={`image-story image-story--${scene.align}`} id={scene.id}>
      <motion.div className="image-story__media" style={{ y: imageY }}>
        <CinematicImage src={scene.image} alt={scene.title} variant={index === 1 ? 'pipeline' : index === 2 ? 'automation' : 'dashboard'} />
      </motion.div>
      <motion.div className="image-story__copy" style={{ opacity: textOpacity, y: textY }}>
        <p className="section-label">{scene.label}</p>
        <h2>{scene.title}</h2>
        <p>{scene.text}</p>
      </motion.div>
    </section>
  );
}
