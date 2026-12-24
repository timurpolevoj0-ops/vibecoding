import type { Prompt } from '../types';
import raw from './prompts.json';

export const PROMPT_TYPE_LABELS: Record<string, string> = {
  shop: 'Интернет-магазин',
  cashback: 'Сервис кешбэка',
  saas: 'SaaS-платформа',
  finance: 'Финансовый дашборд',
  portfolio: 'Портфолио',
  game2d: '2D-игра',
  strategy: 'Стратегия',
  aibot: 'ИИ-бот',
  tgbot: 'Магазин в Telegram',
  habits: 'Трекер привычек',
  'finance-manager': 'Финансовый менеджер',
  'landing': 'Лендинг',
  'visiting-card': 'Сайт-визитка',
  'corporate': 'Корпоративный сайт',
  'blog': 'Блог',
  'food-delivery': 'Доставка еды',
  'crm': 'CRM-система',
};

export const PROMPTS = raw as unknown as Prompt[];

export function findPrompt(id: string | undefined): Prompt | undefined {
  if (!id) return undefined;
  return PROMPTS.find((prompt) => prompt.id === id);
}

export function promptTypeLabel(type: string): string {
  return PROMPT_TYPE_LABELS[type] ?? type;
}
