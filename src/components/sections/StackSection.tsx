import { stackGroups, techStrip } from '../../data/landingContent';
import { ScrollReveal } from '../motion/ScrollReveal';

export default function StackSection() {
  return (
    <section className="stack-section" id="stack">
      <ScrollReveal className="stack-section__header">
        <p className="section-label">Stack</p>
        <h2>Технологии без стены тегов</h2>
      </ScrollReveal>

      <div className="stack-grid">
        {stackGroups.map((group, index) => (
          <ScrollReveal delay={index * 45} key={group.title}>
            <article className={`stack-card stack-card--${index}`}>
              <h3>{group.title}</h3>
              <div>
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      <div className="tech-strip" aria-label="Технологии">
        <div>
          {[...techStrip, ...techStrip].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
