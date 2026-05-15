import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { hero, profile } from '../../data/landingContent';
import { HeroImageExpand } from '../motion/HeroImageExpand';
import { useReducedMotionSafe } from '../motion/useReducedMotionSafe';
import { MagneticButton } from '../ui/MagneticButton';

export function HeroSection() {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const copyOpacity = useTransform(scrollYProgress, [0, 0.12, 0.32], reduced ? [1, 1, 1] : [1, 0.72, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.38], reduced ? [0, 0] : [0, -620]);

  return (
    <section ref={ref} className="hero" id="top">
      <div className="hero__stage">
        <motion.div className="hero__copy" style={{ opacity: copyOpacity, y: copyY }}>
          <p className="section-label">{hero.kicker}</p>
          <h1>{hero.title}</h1>
          <p>{hero.text}</p>
          <div className="hero__actions">
            <MagneticButton href={profile.contacts.telegram} aria-label="Обсудить проект в Telegram">
              {hero.primary}
            </MagneticButton>
            <MagneticButton href="#case-study" variant="secondary" aria-label="Перейти к кейсам">
              {hero.secondary}
            </MagneticButton>
          </div>
        </motion.div>

        <HeroImageExpand src={hero.image} progress={scrollYProgress} />
      </div>
    </section>
  );
}
