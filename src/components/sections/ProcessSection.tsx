import { processSteps } from '../../data/landingContent';
import { ActiveScaleCard } from '../motion/ActiveScaleCard';
import { StickyHorizontal } from '../motion/StickyHorizontal';

export function ProcessSection() {
  return (
    <StickyHorizontal label="Process" title="Проект идет как controlled pipeline" className="process-section" compact>
      {processSteps.map((step, index) => (
        <ActiveScaleCard className="process-card" key={step.title} yOffset={0}>
          <span>{`0${index + 1}`}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </ActiveScaleCard>
      ))}
    </StickyHorizontal>
  );
}
