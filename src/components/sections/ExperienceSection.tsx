import { experienceStories } from '../../data/experience';
import { ActiveScaleCard } from '../motion/ActiveScaleCard';
import { ScrollReveal } from '../motion/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { AccessControlMock } from '../visuals/AccessControlMock';
import { BotMock } from '../visuals/BotMock';
import { IntegrationPipeline } from '../visuals/IntegrationPipeline';
import { StudioDashboardMock } from '../visuals/StudioDashboardMock';

const visualMap = {
  studio: StudioDashboardMock,
  bot: BotMock,
  access: AccessControlMock,
  pipeline: IntegrationPipeline,
};

export default function ExperienceSection() {
  return (
    <section className="experience-section section-grid" id="experience">
      <ScrollReveal className="sticky-copy">
        <SectionHeader
          label="Опыт"
          title="Я работал с системами, где важна логика"
          text="Не только экран: сценарии, роли, события, уведомления и интеграции."
        />
      </ScrollReveal>

      <div className="experience-cards">
        {experienceStories.map((story) => {
          const Visual = visualMap[story.visual as keyof typeof visualMap];
          return (
            <ActiveScaleCard className="experience-story-card" key={story.title}>
              <div>
                <span>{story.index}</span>
                <h3>{story.title}</h3>
                <p>{story.text}</p>
                <ul>
                  {story.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
              <Visual />
            </ActiveScaleCard>
          );
        })}
      </div>
    </section>
  );
}
