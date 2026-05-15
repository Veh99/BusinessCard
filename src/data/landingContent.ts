export const profile = {
  name: 'Касилов Вениамин',
  role: 'Fullstack-разработчик',
  contacts: {
    telegram: 'https://t.me/Veh9ine',
    whatsapp: 'https://wa.me/89064694301',
    email: 'mailto:sasmemologov@gmail.com',
  },
};

export const navItems = [
  { label: 'Flow', href: '#flow' },
  { label: 'Systems', href: '#systems' },
  { label: 'Case', href: '#case-study' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  kicker: 'Fullstack systems / automation / integrations',
  title: 'Проектирую и собираю цифровые системы для реального бизнеса',
  text: 'Frontend, backend, API, интеграции, боты, CRM и автоматизация — в одном рабочем flow.',
  primary: 'Обсудить проект',
  secondary: 'Смотреть кейсы',
  image: '/images/cover.png',
};

export const imageScenes = [
  {
    id: 'flow',
    label: '01 / Product flow',
    title: 'Системы, которые держат процессы под контролем.',
    text: 'Не просто красивый экран. Dashboard, роли, события, уведомления и API работают как один сценарий.',
    image: '/images/main_page-code.jpg',
    align: 'right',
  },
  {
    id: 'systems',
    label: '02 / Engineering',
    title: 'Frontend, backend и integrations — не по отдельности, а как единый pipeline.',
    text: 'React-интерфейс, ASP.NET Core API, PostgreSQL, боты и deploy собираются вокруг бизнес-логики.',
    image: '/images/programmer.jpg',
    align: 'left',
  },
  {
    id: 'automation',
    label: '03 / Automation',
    title: 'Автоматизация там, где ручные действия начинают тормозить рост.',
    text: 'Заявки, расписания, monitoring, alerts, СКУД и коммуникации превращаются в понятный digital-product.',
    image: '/images/site_example.jpg',
    align: 'right',
  },
];

export const expertiseItems = [
  { title: 'CRM / админки', text: 'Клиенты, роли, статусы, процессы.', visual: 'crm' },
  { title: 'Личные кабинеты', text: 'Запись, расписания, уведомления.', visual: 'cabinet' },
  { title: 'Боты', text: 'Telegram, WhatsApp, VK, заявки и сценарии.', visual: 'bot' },
  { title: 'СКУД / monitoring', text: 'Доступ, события, тревоги, объекты.', visual: 'access' },
  { title: 'Интеграции', text: 'SMTP, SMPP, OPC, REST API, Webhooks.', visual: 'pipeline' },
  { title: 'Онлайн-продажи', text: 'Лендинги, магазины, формы, заявки.', visual: 'commerce' },
];

export const caseStudy = {
  title: 'Кейс: цифровая система для танцевальной студии',
  text: 'Сайт, личный кабинет, расписание, роли, абонементы, Telegram-уведомления и email-восстановление.',
  image: '/images/site_example.jpg',
  tabs: [
    { label: 'Проблема', title: 'Разрозненные процессы', text: 'Запись, расписание и уведомления жили отдельно.' },
    { label: 'Решение', title: 'Единый контур', text: 'Сайт + кабинет + backend + уведомления в одном flow.' },
    { label: 'Архитектура', title: 'System pipeline', text: 'React → ASP.NET Core API → PostgreSQL → Telegram / SMTP → Docker' },
    { label: 'Результат', title: 'Рабочий инструмент', text: 'Студия управляет занятиями, клиентами и коммуникацией из одной системы.' },
  ],
};

export const processSteps = [
  { title: 'Диагностика', text: 'Понимаю процесс, ограничения и точки роста.' },
  { title: 'Архитектура', text: 'Собираю структуру системы, роли и данные.' },
  { title: 'Разработка', text: 'Делаю UI, API и бизнес-логику.' },
  { title: 'Интеграции', text: 'Подключаю ботов, уведомления, API и объекты.' },
  { title: 'Deploy', text: 'Готовлю Docker, окружение и запуск.' },
];

export const techStrip = [
  'React',
  'TypeScript',
  'ASP.NET Core',
  'PostgreSQL',
  'Docker',
  'Telegram API',
  'WhatsApp',
  'SMTP',
  'SMPP',
  'OPC',
  'REST API',
  'Webhooks',
  'Monitoring',
  'CI/CD',
];

export const stackGroups = [
  { title: 'Frontend', items: ['React', 'TypeScript'] },
  { title: 'Backend', items: ['C#', 'ASP.NET Core', 'EF Core'] },
  { title: 'Data', items: ['PostgreSQL', 'migrations', 'transactions'] },
  { title: 'Integrations', items: ['Telegram', 'WhatsApp', 'VK', 'SMTP', 'SMPP', 'OPC'] },
  { title: 'Infrastructure', items: ['Docker', 'Nginx', 'CI/CD'] },
  { title: 'Architecture', items: ['REST API', 'modular structure', 'Clean Architecture'] },
];

export const contact = {
  title: 'Нужна веб-система, кабинет, CRM, бот или автоматизация?',
  text: 'Опишите задачу — я помогу превратить ее в понятную архитектуру и рабочий продукт.',
  chips: ['CRM', 'кабинет', 'бот', 'СКУД', 'интеграция', 'магазин'],
};
