import { navItems, profile } from '../../data/landingContent';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export function Header() {
  const progress = useScrollProgress();

  return (
    <header className="header">
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <a className="brand" href="#top" aria-label="На первый экран">
        <span className="brand__mark">VK</span>
        <span>{profile.name}</span>
      </a>
      <nav className="header__nav" aria-label="Основная навигация">
        {navItems.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header__contact" href={profile.contacts.telegram} aria-label="Написать в Telegram">
        Написать
      </a>
    </header>
  );
}
