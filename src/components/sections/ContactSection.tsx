import { contact, profile } from '../../data/landingContent';
import { ScrollReveal } from '../motion/ScrollReveal';
import { MagneticButton } from '../ui/MagneticButton';

export function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <ScrollReveal className="contact-card">
        <div>
          <p className="section-label">Next step</p>
          <h2>{contact.title}</h2>
          <p>{contact.text}</p>
        </div>
        <div className="contact-chips" aria-label="Быстрые варианты проекта">
          {contact.chips.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <MagneticButton href={profile.contacts.telegram} aria-label="Написать в Telegram">
          Написать мне
        </MagneticButton>
      </ScrollReveal>
    </section>
  );
}
