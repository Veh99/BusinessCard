import { profile } from '../../data/landingContent';

export function Footer() {
  return (
    <footer className="footer">
      <span>{profile.name}</span>
      <span>Fullstack systems, automation, integrations</span>
    </footer>
  );
}
