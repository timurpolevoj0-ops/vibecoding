export interface NavItem {
  id: string;
  label: string;
  description: string;
  icon: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'catalog', label: 'Нейросети', description: 'Каталог моделей с фильтрами', icon: 'Sparkles', href: '#/catalog' },
  { id: 'prompts', label: 'Промпты', description: 'Готовые ТЗ для проектов', icon: 'Library', href: '#/prompts' },
  { id: 'learn', label: 'Обучение', description: 'Практика промптинга', icon: 'GraduationCap', href: '#/learn' },
  { id: 'examples', label: 'Примеры сайтов', description: 'Готовые брифы типовых проектов', icon: 'LayoutTemplate', href: '#/examples' },
  { id: 'builder', label: 'Конструктор', description: 'Собери промпт под задачу', icon: 'Wand2', href: '#/builder' },
  { id: 'compare', label: 'Сравнение', description: 'Модели рядом', icon: 'GitCompareArrows', href: '#/compare' },
];

export const FOOTER_ITEMS: NavItem[] = [
  { id: 'favorites', label: 'Избранное', description: 'Сохранённые материалы', icon: 'Heart', href: '#/favorites' },
  { id: 'recent', label: 'Недавние', description: 'История просмотров', icon: 'History', href: '#/recent' },
];
