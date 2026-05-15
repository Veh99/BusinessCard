import type { CSSProperties } from 'react';
import { cn } from '../../lib/cn';

type CinematicImageProps = {
  src: string;
  alt: string;
  className?: string;
  variant?: 'dashboard' | 'pipeline' | 'automation' | 'case' | 'hero';
};

export function CinematicImage({ src, alt, className, variant = 'dashboard' }: CinematicImageProps) {
  return (
    <div className={cn('cinematic-image', `cinematic-image--${variant}`, className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
      <div className="cinematic-image__fallback" aria-hidden="true">
        <span />
        <span />
        <span />
        <i />
      </div>
    </div>
  );
}

export function SceneMock({ variant = 'dashboard' }: { variant?: string }) {
  return (
    <div className={cn('scene-mock', `scene-mock--${variant}`)} style={{ '--v': variant } as CSSProperties}>
      <div className="scene-mock__bar">
        <span />
        <span />
        <span />
      </div>
      <div className="scene-mock__grid">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="scene-mock__stream">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
