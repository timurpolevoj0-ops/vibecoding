import type { ModelId, ProjectType } from '../types';

export interface SiteExample {
  id: string;
  title: string;
  summary: string;
  projectType: ProjectType;
  /** Сценарий для чипов фильтра. */
  niche: 'ecommerce' | 'business' | 'content' | 'service' | 'app';
  stack: string[];
  highlights: string[];
  /** Что показать ИИ, чтобы получить такой результат. */
  brief: string;
  models: ModelId[];
}

export const NICHE_LABELS: Record<SiteExample['niche'], string> = {
  ecommerce: 'Интернет-магазины',
  business: 'Бизнес и услуги',
  content: 'Контент и медиа',
  service: 'Сервисы и доставка',
  app: 'Веб-приложения',
};

export const SITE_EXAMPLES: SiteExample[] = [
  {
    id: 'example-sneaker-shop',
    title: 'Интернет-магазин кроссовок',
    summary: 'Каталог с фильтрами по бренду и размеру, размерная сетка, корзина и оформление заказа.',
    projectType: 'shop',
    niche: 'ecommerce',
    stack: ['React', 'TypeScript', 'Vite', 'CSS-модули'],
    highlights: ['Фильтры по бренду и размеру', 'Размерная сетка и наличие', 'Корзина и оформление'],
    brief:
      'Тёмный премиальный магазин кроссовок: каталог с фильтрами (бренд, размер, цена), карточка товара с размерной сеткой и наличием, корзина в боковой панели, оформление заказа с валидацией. Данные товаров — в отдельном JSON, состояние корзины в localStorage.',
    models: ['claude', 'chatgpt', 'qwen'],
  },
  {
    id: 'example-cashback-service',
    title: 'Сервис кешбэка',
    summary: 'Каталог магазинов с процентами кешбэка, личный баланс и история начислений.',
    projectType: 'cashback',
    niche: 'service',
    stack: ['React', 'TypeScript', 'Vite', 'CSS-модули'],
    highlights: ['Каталог магазинов с процентами', 'Баланс и история начислений', 'Заявка на вывод'],
    brief:
      'Сервис кешбэка: каталог партнёрских магазинов с процентами, поиск и категории, карточка магазина с условиями, личный баланс с историей начислений и заявкой на вывод. Все данные локальные, суммы хранятся в копейках целыми числами.',
    models: ['claude', 'chatgpt', 'deepseek'],
  },
  {
    id: 'example-finance-dashboard',
    title: 'Финансовый дашборд',
    summary: 'Доходы и расходы по категориям, графики динамики и бюджеты на месяц.',
    projectType: 'finance',
    niche: 'app',
    stack: ['React', 'TypeScript', 'Vite', 'SVG-графики'],
    highlights: ['Графики динамики', 'Бюджеты по категориям', 'Фильтры по периодам'],
    brief:
      'Финансовый дашборд: сводка доходов и расходов, кольцевая диаграмма по категориям, линейный график динамики за месяц, лимиты-бюджеты с прогрессом, фильтр по периоду. Чистые функции расчётов, данные в localStorage, тёмная графитовая тема с изумрудным акцентом.',
    models: ['claude', 'chatgpt', 'deepseek'],
  },
  {
    id: 'example-portfolio',
    title: 'Портфолио разработчика',
    summary: 'Кейсы с описанием задачи и результата, стек, опыт и контакты.',
    projectType: 'portfolio',
    niche: 'business',
    stack: ['React', 'TypeScript', 'Vite', 'CSS-модули'],
    highlights: ['Кейсы с результатами', 'Фильтр по технологиям', 'Тёмная минималистичная тема'],
    brief:
      'Портфолио frontend-разработчика: hero с позиционированием, сетка проектов-кейсов с задачей, решением и результатом, фильтр по стеку, блок опыта и контактов. Аккуратная типографика, hover-эффекты, адаптив 3/2/1 колонки.',
    models: ['chatgpt', 'gemini', 'claude'],
  },
  {
    id: 'example-habit-tracker',
    title: 'Трекер привычек',
    summary: 'Привычки по дням недели, серия выполнения и статистика прогресса.',
    projectType: 'habits',
    niche: 'app',
    stack: ['React', 'TypeScript', 'Vite', 'localStorage'],
    highlights: ['Отметки по дням', 'Серии и прогресс', 'Статистика за неделю'],
    brief:
      'Трекер привычек: список привычек с отметками по дням недели, счётчик текущей серии, процент выполнения за месяц и мини-график. Добавление и удаление привычек, всё состояние в localStorage, mobile-first интерфейс с крупными тач-таргетами.',
    models: ['chatgpt', 'claude', 'qwen'],
  },
  {
    id: 'example-food-delivery',
    title: 'Доставка еды',
    summary: 'Меню с категориями и модификаторами блюд, корзина и статус заказа.',
    projectType: 'food-delivery',
    niche: 'service',
    stack: ['React', 'TypeScript', 'Vite', 'CSS-модули'],
    highlights: ['Модификаторы блюд', 'Корзина с расчётом', 'Статус заказа с этапами'],
    brief:
      'Сервис доставки еды: меню с категориями и модификаторами (размер, добавки), выезжающая корзина с расчётом суммы и доставки, оформление заказа, экран статуса с этапами и таймером, промокоды. Состояние корзины через reducer, данные меню в JSON.',
    models: ['chatgpt', 'claude', 'deepseek'],
  },
  {
    id: 'example-crm',
    title: 'CRM-панель',
    summary: 'Клиенты, сделки на канбане, воронка продаж и базовые метрики.',
    projectType: 'crm',
    niche: 'app',
    stack: ['React', 'TypeScript', 'Vite', 'CSS-модули'],
    highlights: ['Канбан сделок', 'Карточка клиента', 'Метрики воронки'],
    brief:
      'CRM для малого бизнеса: таблица клиентов с поиском и фильтрами, карточка клиента с историей, канбан-воронка сделок с перетаскиванием, форма сделки с валидацией, дашборд с метриками (выручка, конверсия, средний чек), экспорт в CSV. Слой хранения отделён от UI.',
    models: ['claude', 'chatgpt', 'deepseek'],
  },
  {
    id: 'example-blog',
    title: 'Блог-платформа',
    summary: 'Статьи из Markdown с категориями, поиском и оглавлением.',
    projectType: 'blog',
    niche: 'content',
    stack: ['React', 'TypeScript', 'Vite', 'Markdown'],
    highlights: ['Поиск по статьям', 'Оглавление статьи', 'Похожие материалы'],
    brief:
      'Блог о технологиях: список статей карточками (обложка, категория, время чтения), поиск по заголовкам и тегам, фильтр по категориям, страница статьи с оглавлением и подсветкой активного раздела, блок похожих статей. Статьи в Markdown, индекс поиска готовится при сборке.',
    models: ['claude', 'gemini', 'qwen'],
  },
  {
    id: 'example-landing',
    title: 'Лендинг SaaS-продукта',
    summary: 'Оффер, выгоды, тарифы и форма заявки на демо.',
    projectType: 'landing',
    niche: 'business',
    stack: ['React', 'TypeScript', 'Vite', 'CSS-модули'],
    highlights: ['Тарифы с рекомендацией', 'FAQ-аккордеон', 'Форма заявки с валидацией'],
    brief:
      'Лендинг SaaS-сервиса аналитики: первый экран с оффером и двумя CTA, блок соцдоказательства, «как это работает» из трёх шагов, сравнение трёх тарифов, FAQ-аккордеон и форма заявки с валидацией. Тёмная графитовая палитра с изумрудным акцентом, микроанимации при прокрутке.',
    models: ['claude', 'chatgpt', 'copilot'],
  },
  {
    id: 'example-corporate',
    title: 'Корпоративный сайт',
    summary: 'Услуги, кейсы, команда, вакансии и контакты в едином стиле.',
    projectType: 'corporate',
    niche: 'business',
    stack: ['React', 'TypeScript', 'Vite', 'hash-роутинг'],
    highlights: ['Многостраничная структура', 'Кейсы с фильтром', 'Форма отклика на вакансию'],
    brief:
      'Корпоративный сайт инженерной компании: главная с оффером и услугами, страница услуг с фильтром, проекты и страница кейса, команда, карьера с вакансиями и формой отклика, контакты. Единая оболочка с шапкой и футером, контент в data-файлах, SEO-мета на каждой странице.',
    models: ['claude', 'chatgpt', 'deepseek'],
  },
  {
    id: 'example-tg-shop',
    title: 'Магазин в Telegram',
    summary: 'Витрина товаров внутри Telegram-бота с корзиной и заявкой.',
    projectType: 'tgbot',
    niche: 'ecommerce',
    stack: ['TypeScript', 'Telegram Bot API', 'Node.js'],
    highlights: ['Витрина с категориями', 'Корзина в чате', 'Заявка менеджеру'],
    brief:
      'Магазин в Telegram: бот-витрина с категориями и карточками товаров (фото, цена, описание), inline-кнопки для добавления в корзину, просмотр корзины и оформление заявки, отправка заказа менеджеру. Состояние пользователей в памяти с обработкой ошибок, токен только в переменных окружения.',
    models: ['chatgpt', 'deepseek', 'claude'],
  },
  {
    id: 'example-2d-game',
    title: '2D-игра в браузере',
    summary: 'Аркада на canvas: управление, очки, уровни и рекорд.',
    projectType: 'game2d',
    niche: 'content',
    stack: ['React', 'TypeScript', 'Canvas API', 'Vite'],
    highlights: ['Игровой цикл на canvas', 'Очки и уровни', 'Рекорд в localStorage'],
    brief:
      'Браузерная 2D-аркада на canvas: игровой цикл с requestAnimationFrame, управление с клавиатуры и тача, столкновения, система очков и уровней, пауза и рестарт, рекорд в localStorage. Чистое разделение логики игры и рендера, адаптивный canvas под экран.',
    models: ['claude', 'chatgpt', 'qwen'],
  },
];

export function findExample(id: string | undefined): SiteExample | undefined {
  if (!id) return undefined;
  return SITE_EXAMPLES.find((example) => example.id === id);
}
