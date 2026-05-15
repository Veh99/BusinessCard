import { expertiseItems } from '../../data/landingContent';
import { ActiveScaleCard } from '../motion/ActiveScaleCard';
import { StickyHorizontal } from '../motion/StickyHorizontal';
import { SceneMock } from '../ui/CinematicImage';

export function ExpertiseSection() {
  return (
    <StickyHorizontal label="Systems" title="Навыки применяются там, где есть процесс" className="expertise-section">
      {expertiseItems.map((item, index) => (
        <ActiveScaleCard className={`horizontal-card horizontal-card--${index % 3}`} key={item.title} yOffset={0}>
          <span>{`0${index + 1}`}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <SceneMock variant={item.visual} />
        </ActiveScaleCard>
      ))}
    </StickyHorizontal>
  );
}
