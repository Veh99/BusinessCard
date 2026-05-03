import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sequence } from 'scrambled-text';

const content = {
  ru: {
    nav: {
      about: 'Обо мне',
      portfolio: 'Портфолио',
      contact: 'Контакт',
    },
    hero: {
      eyebrow: 'Лендинг разработчика сайтов',
      titleTop: 'Сайты, которые',
      titleAccentTop: 'выглядят сильно',
      titleBottom: 'и помогают клиенту',
      titleAccentBottom: 'принять решение',
      text: 'Проектирую и собираю сайты, которые выглядят дорого, быстро загружаются и помогают клиенту прийти к заказу без лишних шагов.',
      primary: 'Обсудить проект',
      secondary: 'Посмотреть подход',
      cardPresentation: 'Подача',
      cardPresentationValue: 'Имидж, доверие, конверсия',
      cardStack: 'Стек',
      cardStackValue: 'React / motion / adaptive UX',
    },
    trust: ['Биография', 'Портфолио', 'Продуманная коммуникация', 'Быстрый выход на заказ'],
    bio: {
      eyebrow: 'Часть биографии',
      title: 'Не просто делаю сайт. Проектирую впечатление о специалисте.',
      role: 'Веб-разработчик, который превращает экспертность в сильные сайты',
      paragraphs: [
        'Мне важны не просто красивые экраны, а бизнес-логика сайта: кому он продает, какое доверие должен сформировать и как быстро привести человека к диалогу.',
        'Я соединяю дизайн-мышление, современный фронтенд и продуманную структуру контента. В результате сайт работает как инструмент переговоров, а не как декоративная визитка.',
      ],
      cardTitle: 'Что получает заказчик',
      benefits: [
        'Сильную первую подачу и понятную структуру доверия.',
        'Современный, адаптивный и технически чистый интерфейс.',
        'Простой сценарий связи без трения и перегруза.',
      ],
    },
    pillars: {
      eyebrow: 'Философия работы',
      title: 'Лендинг должен не только впечатлять сам по себе, но и усиливать переговорную позицию.',
      items: [
        {
          value: '01',
          title: 'Стратегия перед пикселями',
          text: 'Сначала определяем, как сайт должен убеждать: что показать, в какой последовательности и где именно должен произойти контакт.',
        },
        {
          value: '02',
          title: 'Имидж без потери скорости',
          text: 'Сильная типографика, motion и атмосфера не должны ломать мобильную версию, SEO и реальную загрузку.',
        },
        {
          value: '03',
          title: 'Чистая инженерная база',
          text: 'Компонентная архитектура, адаптивность, понятная поддержка и готовность проекта к дальнейшему развитию.',
        },
      ],
    },
    showcase: {
      
      slides: [
        {
          step: '01',
          title: 'Диагностика',
          text: 'Сначала выявляю, что именно должен продать сайт: статус, продукт, экспертность или готовый сервис.',
        },
        {
          step: '02',
          title: 'Сценарий доверия',
          text: 'Собираю последовательность экранов так, чтобы следующий блок логично усиливал предыдущий и подводил к контакту.',
        },
        {
          step: '03',
          title: 'Визуальная драматургия',
          text: 'Использую typography-led композицию, ритм, sticky-сцены и motion только там, где они усиливают восприятие.',
        },
        {
          step: '04',
          title: 'Техническая чистота',
          text: 'Вся подача должна оставаться адаптивной, быстрой и поддерживаемой, а не быть красивой только на десктопном макете.',
        },
      ],
    },
    cases: {
      eyebrow: 'Часть портфолио',
      title: 'Показываю не шаблоны, а сценарии, которые работают на доверие и заявку.',
      items: [
        {
          index: '01',
          title: 'Личный бренд эксперта',
          impact: 'Сайт выстраивает доверие, подчеркивает позиционирование и переводит трафик в понятные заявки.',
          stack: 'React / motion UI / SEO-ready structure',
        },
        {
          index: '02',
          title: 'Премиальный продуктовый лендинг',
          impact: 'Scroll-driven подача помогает удерживать внимание и раскрывать ценность продукта по сценарию.',
          stack: 'Narrative layout / sticky scenes / adaptive storytelling',
        },
        {
          index: '03',
          title: 'Портфолио-страница для сервиса',
          impact: 'Сложные услуги упаковываются в ясные блоки: кейсы, процесс, гарантии, CTA и быстрый контакт.',
          stack: 'Conversion-focused UX / modular sections / clean content architecture',
        },
      ],
    },
    projects: {
      eyebrow: 'Разработанные сайты',
      title: 'Показываю живые продукты, где важны не только визуал и верстка, но и рабочая бизнес-логика.',
      featureLabel: 'Что реализовано',
      stackLabel: 'Технологии',
      resultLabel: 'Результат',
      items: [
        {
          index: '01',
          name: 'Valikulo Dance Studio',
          href: 'https://valikulodance.com',
          summary:
            'Веб-платформа для студии танцев с онлайн-записью, личными кабинетами и автоматизацией работы с абонементами.',
          description:
            'Проект разработан как полноценная система для студии, а не просто промо-сайт. На стороне клиента реализованы выбор тренера, услуги, даты и времени записи, отдельные сценарии для индивидуальных и групповых занятий, личный кабинет пользователя и интерфейсы для работы с абонементами. На стороне сервера построена бизнес-логика подтверждения записей, учета доступных слотов, статусов занятий, ограничений на отмену и списания занятий по абонементам.',
          features: [
            'Онлайн-запись на индивидуальные занятия с выбором тренера и свободного времени.',
            'Групповая запись по фиксированному расписанию.',
            'Система абонементов для индивидуальных и групповых занятий.',
            'Личный кабинет пользователя с историей записей и абонементов.',
            'Telegram-уведомления и подтверждение записей через бота.',
            'Автоматическое обновление токена авторизации.',
            'Защита от повторных записей и ошибок в логике списания занятий.',
            'Адаптивный интерфейс для десктопа и мобильных устройств.',
            'Docker-развертывание на сервере.',
          ],
          stack: [
            'Frontend: React, Vite, Ant Design',
            'Backend: ASP.NET Core, Entity Framework Core, PostgreSQL',
            'Интеграции: Telegram Bot API',
            'Инфраструктура: Docker, Nginx',
          ],
          result:
            'Система закрывает ключевые процессы студии в одном продукте: запись клиентов, учет расписания, работу с абонементами, уведомления и базовую операционную автоматизацию. Проект легко масштабируется под другие студии и похожие сервисные бизнесы с бронированием и кабинетной логикой.',
        },
        {
          index: '02',
          name: 'Alina Punk',
          href: 'https://alinapunk.com',
          summary:
            'Имиджевый лендинг для творческого и персонального бренда с акцентом на подачу, настроение и прямую коммуникацию.',
          description:
            'Проект собран как визуально выверенный storytelling-лендинг, где ключевая задача — не только показать услуги или личность автора, но и сразу сформировать доверие через ритм экранов, атмосферу, типографику и аккуратную коммуникацию. Основной упор сделан на эмоциональную подачу, мобильную адаптацию и понятный сценарий выхода на контакт.',
          features: [
            'Крупный editorial-first hero-блок с сильной типографикой.',
            'Сценарная подача контента через последовательность смысловых экранов.',
            'Адаптивная верстка для десктопа и мобильных устройств.',
            'Контактные CTA и короткий путь к коммуникации.',
            'Имиджевая визуальная система с акцентом на персональный бренд.',
            'Оптимизированная структура под landing-page формат.',
          ],
          stack: [
            'Frontend: React / modern UI implementation',
            'Layout: storytelling composition / adaptive design',
            'Interaction: scroll-driven presentation patterns',
            'Focus: brand perception, trust, direct inquiry',
          ],
          result:
            'Лендинг работает как презентация специалиста или бренда: быстро задает тон, показывает уровень, удерживает внимание и подводит пользователя к контакту без лишних развилок.',
        },
      ],
    },
    process: {
      eyebrow: 'Как строится работа',
      title: 'У проекта есть темп, логика и понятные этапы, а не хаотичная сборка экранов.',
      items: [
        'Погружаюсь в продукт, аудиторию и контекст продажи.',
        'Собираю структуру страницы и визуальную драматургию.',
        'Верстаю адаптивный интерфейс с упором на скорость и детализацию.',
        'Довожу CTA, формулировки и контактные сценарии до конверсии.',
      ],
    },
    contact: {
      eyebrow: 'Часть коммуникации',
      title:
        'Если нужен сайт, который выглядит убедительно и помогает продавать экспертность, можно написать мне напрямую.',
    },
  },
  en: {
    nav: {
      about: 'About',
      portfolio: 'Portfolio',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Website developer landing',
      titleTop: 'Websites that',
      titleAccentTop: 'look premium',
      titleBottom: 'and help clients',
      titleAccentBottom: 'make a decision',
      text: 'I design and build websites that feel premium, load fast, and move a client toward a real conversation without unnecessary friction.',
      primary: 'Discuss a project',
      secondary: 'See the approach',
      cardPresentation: 'Outcome',
      cardPresentationValue: 'Positioning, trust, conversion',
      cardStack: 'Stack',
      cardStackValue: 'React / motion / adaptive UX',
    },
    trust: ['Biography', 'Portfolio', 'Thoughtful communication', 'Fast path to inquiry'],
    bio: {
      eyebrow: 'Biography',
      title: 'I do more than build websites. I design the impression of a specialist.',
      role: 'A web developer who turns expertise into strong digital presence',
      paragraphs: [
        'I care not only about beautiful screens, but about business logic: who the site speaks to, what kind of trust it needs to build, and how quickly it should lead a person into a conversation.',
        'I combine design thinking, modern frontend engineering, and deliberate content structure. As a result, the website works as a negotiation tool rather than a decorative business card.',
      ],
      cardTitle: 'What the client gets',
      benefits: [
        'A strong first impression with a clear trust-building structure.',
        'A modern, responsive, technically clean interface.',
        'A simple contact flow without friction or overload.',
      ],
    },
    pillars: {
      eyebrow: 'Work philosophy',
      title: 'A landing page should not be impressive for its own sake. It should strengthen the sales conversation.',
      items: [
        {
          value: '01',
          title: 'Strategy before pixels',
          text: 'We first define how the website should persuade: what to show, in what sequence, and where the conversion moment should happen.',
        },
        {
          value: '02',
          title: 'Brand feel without losing speed',
          text: 'Strong typography, motion, and atmosphere should not break mobile experience, SEO, or real loading performance.',
        },
        {
          value: '03',
          title: 'Clean engineering base',
          text: 'Component architecture, responsiveness, maintainability, and readiness for future growth are part of the product.',
        },
      ],
    },
    showcase: {
      eyebrow: 'Approach slides',
      title: 'While a user scrolls, the story can unfold sideways before the site continues downward.',
      slides: [
        {
          step: '01',
          title: 'Diagnosis',
          text: 'I identify what exactly the website must sell: status, a product, expertise, or a service with a clear funnel.',
        },
        {
          step: '02',
          title: 'Trust scenario',
          text: 'I shape the sequence of screens so each next block strengthens the previous one and moves naturally toward contact.',
        },
        {
          step: '03',
          title: 'Visual dramaturgy',
          text: 'I use typography-led composition, rhythm, sticky scenes, and motion only where they improve perception.',
        },
        {
          step: '04',
          title: 'Technical discipline',
          text: 'The whole experience must stay responsive, fast, and maintainable, not just look good on a desktop mockup.',
        },
      ],
    },
    cases: {
      eyebrow: 'Portfolio',
      title: 'I show not templates, but scenarios that build trust and lead to inquiry.',
      items: [
        {
          index: '01',
          title: 'Expert personal brand',
          impact: 'The site builds trust, sharpens positioning, and turns traffic into clear inbound requests.',
          stack: 'React / motion UI / SEO-ready structure',
        },
        {
          index: '02',
          title: 'Premium product landing',
          impact: 'Scroll-driven storytelling helps retain attention and reveal product value in a controlled sequence.',
          stack: 'Narrative layout / sticky scenes / adaptive storytelling',
        },
        {
          index: '03',
          title: 'Portfolio page for a service',
          impact: 'Complex services are packaged into clear blocks: cases, process, guarantees, CTA, and fast contact.',
          stack: 'Conversion-focused UX / modular sections / clean content architecture',
        },
      ],
    },
    projects: {
      eyebrow: 'Built websites',
      title: 'I show live products where not only design and frontend matter, but also working business logic.',
      featureLabel: 'Implemented',
      stackLabel: 'Technologies',
      resultLabel: 'Result',
      items: [
        {
          index: '01',
          name: 'Valikulo Dance Studio',
          href: 'https://valikulodance.com',
          summary:
            'A web platform for a dance studio with online booking, user accounts, and automation around membership plans.',
          description:
            'The project was developed as a full operating system for the studio, not just a promo website. On the client side it includes coach selection, services, date and time booking, separate flows for individual and group lessons, a user account area, and interfaces for memberships. On the server side I implemented business logic for booking confirmation, slot availability, lesson statuses, cancellation rules, and membership usage deductions.',
          features: [
            'Online booking for individual lessons with coach selection and free time slots.',
            'Group booking based on a fixed schedule.',
            'Membership system for individual and group lessons.',
            'User dashboard with booking history and memberships.',
            'Telegram notifications and booking confirmation via bot.',
            'Automatic authorization token refresh.',
            'Protection from duplicate bookings and logic errors in membership deduction.',
            'Responsive interface for desktop and mobile devices.',
            'Docker-based deployment on the server.',
          ],
          stack: [
            'Frontend: React, Vite, Ant Design',
            'Backend: ASP.NET Core, Entity Framework Core, PostgreSQL',
            'Integrations: Telegram Bot API',
            'Infrastructure: Docker, Nginx',
          ],
          result:
            'The system covers the studio’s key workflows in one product: client booking, schedule management, memberships, notifications, and core operational automation. The architecture is easy to adapt for other studios and similar service businesses with booking and account logic.',
        },
        {
          index: '02',
          name: 'Alina Punk',
          href: 'https://alinapunk.com',
          summary:
            'An image-driven landing page for a creative personal brand with emphasis on mood, positioning, and direct communication.',
          description:
            'This project was built as a visually deliberate storytelling landing page where the main goal is not only to present services or a personality, but to establish trust immediately through pacing, atmosphere, typography, and clean contact paths. The core focus is emotional presentation, mobile responsiveness, and a short route to inquiry.',
          features: [
            'Large editorial-first hero section with strong typography.',
            'Narrative content flow across sequential screens.',
            'Responsive layout for desktop and mobile devices.',
            'Clear CTA blocks and a short path to communication.',
            'Image-led visual system for a personal brand.',
            'Optimized structure for a focused landing-page format.',
          ],
          stack: [
            'Frontend: React / modern UI implementation',
            'Layout: storytelling composition / adaptive design',
            'Interaction: scroll-driven presentation patterns',
            'Focus: brand perception, trust, direct inquiry',
          ],
          result:
            'The landing page works as a brand presentation tool: it quickly sets the tone, communicates quality, keeps attention, and leads a visitor toward contact without unnecessary branching.',
        },
      ],
    },
    process: {
      eyebrow: 'How the work is structured',
      title: 'A project needs rhythm, logic, and clear stages, not a chaotic collection of screens.',
      items: [
        'I immerse into the product, the audience, and the sales context.',
        'I build the page structure and its visual dramaturgy.',
        'I implement a responsive interface with focus on speed and detail.',
        'I refine CTA, messaging, and contact flows toward conversion.',
      ],
    },
    contact: {
      eyebrow: 'Communication',
      title:
        'If you need a website that looks convincing and helps sell expertise, you can message me directly.',
    },
  },
};

const profile = {
  name: 'Касилов Вениамин',
  contacts: {
    telegram: 'https://t.me/Veh9ine',
    whatsapp: 'https://wa.me/89064694301',
    email: 'mailto:sasmemologov@gmail.com',
  },
};

function useReveal() {
  const [visibleItems, setVisibleItems] = useState(() => new Set());

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleItems((current) => {
          const next = new Set(current);

          entries.forEach((entry) => {
            const key = entry.target.getAttribute('data-reveal');

            if (entry.isIntersecting && key) {
              next.add(key);
            }
          });

          return next;
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px',
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return visibleItems;
}

function ScrambleText({ as: Tag = 'div', text, className }) {
  const [displayText, setDisplayText] = useState(text);
  const [isAnimating, setIsAnimating] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    setDisplayText(text);
  }, [text]);

  useEffect(() => {
    const node = elementRef.current;

    if (!node) {
      return undefined;
    }

    let timer = null;

    const run = () => {
      if (timer) {
        window.clearInterval(timer);
      }

      setIsAnimating(true);
      const frames = sequence(text, 32, {
        amount: 1,
        sequential: false,
        preserveWhitespace: true,
        preserveCasing: true,
        characterSet:
          'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZабвгдежзийклмнопрстуфхцчшщьыэюяАБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЬЫЭЮЯ0123456789',
      });

      let index = 0;
      setDisplayText(frames[0] || text);

      timer = window.setInterval(() => {
        index += 1;

        if (index >= frames.length) {
          setDisplayText(text);
          setIsAnimating(false);
          window.clearInterval(timer);
          timer = null;
          return;
        }

        setDisplayText(frames[index]);
      }, 62);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
          }
        });
      },
      {
        threshold: 0.45,
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timer) {
        window.clearInterval(timer);
      }
      setIsAnimating(false);
    };
  }, [text]);

  return (
    <Tag
      className={`scramble-text${isAnimating ? ' is-animating' : ''}${className ? ` ${className}` : ''}`}
      ref={elementRef}
      aria-label={text}
    >
      <span className="scramble-text-base" aria-hidden="true">
        {text}
      </span>
      <span className="scramble-text-overlay" aria-hidden="true">
        {displayText || text}
      </span>
    </Tag>
  );
}

function App() {
  const [lang, setLang] = useState('ru');
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeProject, setActiveProject] = useState(0);
  const [projectDirection, setProjectDirection] = useState('next');
  const visibleItems = useReveal();
  const heroRef = useRef(null);
  const horizontalSectionRef = useRef(null);
  const horizontalTrackRef = useRef(null);
  const horizontalFrameRef = useRef(null);
  const t = useMemo(() => content[lang], [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) {
        return;
      }

      const offset = Math.min(window.scrollY, 500);
      heroRef.current.style.setProperty('--hero-shift', `${offset * 0.12}px`);
      heroRef.current.style.setProperty('--hero-fade', `${1 - offset / 650}`);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = horizontalSectionRef.current;
    const track = horizontalTrackRef.current;
    const frame = horizontalFrameRef.current;

    if (!section || !track || !frame) {
      return undefined;
    }

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add('(min-width: 721px)', () => {
        const slides = gsap.utils.toArray('.horizontal-slide');
        const getDistance = () => Math.max(track.scrollWidth - frame.clientWidth, 0);
        const getSlideIndex = (progress) => {
          if (slides.length <= 1) {
            return 0;
          }

          return Math.min(
            slides.length - 1,
            Math.max(0, Math.round(progress * (slides.length - 1))),
          );
        };

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top top+=104',
            end: () => `+=${getDistance()}`,
            scrub: 1.1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setActiveSlide(getSlideIndex(self.progress));
            },
          },
        });

        return () => {
          setActiveSlide(0);
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(track, { clearProps: 'transform' });
        };
      });

      media.add('(max-width: 720px)', () => {
        setActiveSlide(0);
        gsap.set(track, { clearProps: 'transform' });
      });

      return () => media.revert();
    }, section);

    return () => context.revert();
  }, [lang]);

  useEffect(() => {
    setActiveProject(0);
    setProjectDirection('next');
  }, [lang]);

  const goToProject = (direction) => {
    const total = t.projects.items.length;

    if (total <= 1) {
      return;
    }

    setProjectDirection(direction);
    setActiveProject((current) =>
      direction === 'next' ? (current + 1) % total : (current - 1 + total) % total,
    );
  };

  return (
    <div className="page-shell">
      <div className="ambient-mesh" aria-hidden="true">
        <span className="mesh-orb mesh-orb-a" />
        <span className="mesh-orb mesh-orb-b" />
        <span className="mesh-orb mesh-orb-c" />
      </div>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">/</span>
          <span>{profile.name}</span>
        </div>

        <nav className="topbar-nav">
          <a href="#bio">{t.nav.about}</a>
          <a href="#cases">{t.nav.portfolio}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>

        <div className="lang-switcher" aria-label="Language switcher">
          <button
            type="button"
            className={lang === 'ru' ? 'lang-button is-active' : 'lang-button'}
            onClick={() => setLang('ru')}
          >
            RU
          </button>
          <button
            type="button"
            className={lang === 'en' ? 'lang-button is-active' : 'lang-button'}
            onClick={() => setLang('en')}
          >
            EN
          </button>
        </div>
      </header>

      <main>
        <section className="hero" ref={heroRef}>
          <div className="hero-copy">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>
              {t.hero.titleTop}
              <span> {t.hero.titleAccentTop}</span>
              <br />
              {t.hero.titleBottom}
              <span> {t.hero.titleAccentBottom}</span>
            </h1>
            <p className="hero-text">{t.hero.text}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={profile.contacts.telegram}>
                {t.hero.primary}
              </a>
              <a className="button button-secondary" href="#cases">
                {t.hero.secondary}
              </a>
            </div>
          </div>

          <div className="hero-stage">
            <div className="hero-card hero-card-main">
              <p>{t.hero.cardPresentation}</p>
              <strong>{t.hero.cardPresentationValue}</strong>
            </div>
            <div className="hero-card hero-card-side">
              <p>{t.hero.cardStack}</p>
              <strong>{t.hero.cardStackValue}</strong>
            </div>
            <div className="hero-orbit" />
          </div>
        </section>

        <section className="trust-bar" data-reveal="trust">
          <div className={visibleItems.has('trust') ? 'is-visible' : ''}>
            {t.trust.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        <section className="section bio-section" id="bio">
          <div className="section-heading sticky-column">
            <p className="eyebrow">{t.bio.eyebrow}</p>
            <ScrambleText as="h2" text={t.bio.title} />
          </div>

          <div className="section-content bio-grid">
            <article
              className={`glass-card ${visibleItems.has('bio-1') ? 'is-visible' : ''}`}
              data-reveal="bio-1"
            >
              <span className="card-number">/ 01</span>
              <h3>{t.bio.role}</h3>
              <p>{t.bio.paragraphs[0]}</p>
              <p>{t.bio.paragraphs[1]}</p>
            </article>

            <article
              className={`glass-card ${visibleItems.has('bio-2') ? 'is-visible' : ''}`}
              data-reveal="bio-2"
            >
              <span className="card-number">/ 02</span>
              <h3>{t.bio.cardTitle}</h3>
              <ul className="feature-list">
                {t.bio.benefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="section section-reverse pillars-section">
          <div className="section-heading">
            <p className="eyebrow">{t.pillars.eyebrow}</p>
            <ScrambleText as="h2" text={t.pillars.title} />
          </div>

          <div className="pillars-grid">
            {t.pillars.items.map((pillar) => (
              <article
                key={pillar.value}
                className={`pillar-card ${visibleItems.has(`pillar-${pillar.value}`) ? 'is-visible' : ''}`}
                data-reveal={`pillar-${pillar.value}`}
              >
                <span>{pillar.value}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="horizontal-section" ref={horizontalSectionRef}>
          <div className="horizontal-intro">
            <p className="eyebrow">{t.showcase.eyebrow}</p>
            <ScrambleText as="h2" text={t.showcase.title} />
          </div>

          <div className="horizontal-frame" ref={horizontalFrameRef}>
            <div className="horizontal-track" ref={horizontalTrackRef}>
              {t.showcase.slides.map((slide, index) => (
                <article
                  className={`horizontal-slide ${
                    index === activeSlide
                      ? 'is-current'
                      : index < activeSlide
                        ? 'is-past'
                        : 'is-future'
                  }`}
                  key={slide.step}
                  style={{ zIndex: index + 1 }}
                >
                  <div className="horizontal-slide-meta">
                    <span>{slide.step}</span>
                    <div className="slide-rule" />
                  </div>
                  <h3>{slide.title}</h3>
                  <p>{slide.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section cases-section" id="cases">
          <div className="section-heading sticky-column">
            <p className="eyebrow">{t.cases.eyebrow}</p>
            <ScrambleText as="h2" text={t.cases.title} />
          </div>

          <div className="section-content cases-list">
            {t.cases.items.map((item) => (
              <article
                key={item.index}
                className={`case-card ${visibleItems.has(`case-${item.index}`) ? 'is-visible' : ''}`}
                data-reveal={`case-${item.index}`}
              >
                <div className="case-meta">
                  <span>{item.index}</span>
                  <p>{item.stack}</p>
                </div>
                <div className="case-body">
                  <h3>{item.title}</h3>
                  <p>{item.impact}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-slider-section">
          <div className="projects-slider-intro">
            <div>
              <p className="eyebrow">{t.projects.eyebrow}</p>
              <ScrambleText as="h2" text={t.projects.title} />
            </div>
            <div className="project-controls" aria-label="Project switcher">
              <button
                type="button"
                className="project-control"
                onClick={() => goToProject('prev')}
                aria-label="Previous project"
              >
                <span className="project-control-arrow is-left">{'\u2197'}</span>
              </button>
              <button
                type="button"
                className="project-control"
                onClick={() => goToProject('next')}
                aria-label="Next project"
              >
                <span className="project-control-arrow">{'\u2197'}</span>
              </button>
            </div>
          </div>

          <div className="projects-slider-frame">
            <div className="projects-slider-stack">
              {t.projects.items.map((project, index) => {
                const offset = index - activeProject;
                const normalizedOffset =
                  offset < 0 ? offset + t.projects.items.length : offset;

                return (
                  <article
                    key={project.href}
                    className={`project-slide ${
                      index === activeProject
                        ? 'is-current'
                        : normalizedOffset > 0
                          ? 'is-future'
                          : 'is-past'
                    } ${projectDirection === 'next' ? 'from-next' : 'from-prev'}`}
                    style={{
                      zIndex:
                        index === activeProject
                          ? t.projects.items.length + 2
                          : t.projects.items.length - normalizedOffset,
                    }}
                  >
                    <div className="project-slide-header">
                      <div className="project-slide-meta">
                        <span className="card-number">/ {project.index}</span>
                        <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                          {project.href}
                        </a>
                      </div>
                      <ScrambleText as="h3" text={project.name} />
                      <p className="live-project-summary">{project.summary}</p>
                    </div>

                    <div className="project-slide-body">
                      <p>{project.description}</p>

                      <div className="detail-block">
                        <span>{t.projects.featureLabel}</span>
                        <ul className="feature-list">
                          {project.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="detail-block">
                        <span>{t.projects.stackLabel}</span>
                        <ul className="stack-list">
                          {project.stack.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="detail-block">
                        <span>{t.projects.resultLabel}</span>
                        <p>{project.result}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section process-section">
          <div className="section-heading">
            <p className="eyebrow">{t.process.eyebrow}</p>
            <ScrambleText as="h2" text={t.process.title} />
          </div>

          <div className="timeline">
            {t.process.items.map((item, index) => (
              <div
                key={item}
                className={`timeline-item ${visibleItems.has(`step-${index}`) ? 'is-visible' : ''}`}
                data-reveal={`step-${index}`}
              >
                <span>{`0${index + 1}`}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-panel">
            <div>
              <p className="eyebrow">{t.contact.eyebrow}</p>
              <ScrambleText as="h2" text={t.contact.title} />
            </div>

            <div className="contact-actions">
              <a className="button button-primary" href={profile.contacts.telegram}>
                Telegram
              </a>
              <a className="button button-secondary" href={profile.contacts.whatsapp}>
                WhatsApp
              </a>
              <a className="contact-link" href={profile.contacts.email}>
                hello@example.com
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
