export const caseStudy = {
  title: 'Кейс: цифровая система для танцевальной студии',
  text: 'Сайт, личный кабинет, расписание, роли, абонементы, Telegram-уведомления и email-восстановление.',
  tabs: [
    {
      label: 'Проблема',
      title: 'Разрозненные процессы',
      text: 'Запись, расписание и уведомления были в разных местах.',
      state: 'problem',
    },
    {
      label: 'Решение',
      title: 'Единая система',
      text: 'Сайт + кабинет + backend + уведомления в одном рабочем сценарии.',
      state: 'solution',
    },
    {
      label: 'Архитектура',
      title: 'Поток данных',
      text: 'React → ASP.NET Core API → PostgreSQL → Telegram / SMTP → Docker',
      state: 'architecture',
    },
    {
      label: 'Результат',
      title: 'Операционный инструмент',
      text: 'Студия управляет занятиями, клиентами и коммуникацией в одном месте.',
      state: 'result',
    },
  ],
};
