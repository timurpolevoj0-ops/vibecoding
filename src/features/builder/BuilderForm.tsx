import { Check } from 'lucide-react';
import { Select } from '../../components/ui/Select';
import { Card } from '../../components/ui/Card';
import type { BuilderAnswers } from './buildPrompt';
import styles from './BuilderPage.module.css';

const MODEL_OPTIONS = [
  { value: 'claude', label: 'Claude' },
  { value: 'chatgpt', label: 'ChatGPT' },
  { value: 'gemini', label: 'Gemini' },
  { value: 'deepseek', label: 'DeepSeek' },
  { value: 'grok', label: 'Grok' },
  { value: 'mistral', label: 'Mistral' },
  { value: 'perplexity', label: 'Perplexity' },
];

const TYPE_OPTIONS = [
  { value: 'website', label: 'Сайт / лендинг' },
  { value: 'shop', label: 'Интернет-магазин' },
  { value: 'game', label: 'Игра' },
  { value: 'bot', label: 'Telegram-бот' },
  { value: 'app', label: 'Веб-приложение' },
  { value: 'automation', label: 'Автоматизация' },
  { value: 'design', label: 'Дизайн' },
];

const DESIGN_OPTIONS = [
  { value: 'dark', label: 'Тёмная графитовая' },
  { value: 'light', label: 'Светлая минималистичная' },
  { value: 'premium', label: 'Премиальный SaaS' },
  { value: 'minimal', label: 'Строгий минимализм' },
];

const STACK_OPTIONS = [
  { value: 'react', label: 'React + TypeScript + Vite' },
  { value: 'next', label: 'Next.js + TypeScript' },
  { value: 'vanilla', label: 'HTML + CSS + JS' },
  { value: 'node', label: 'Node.js + PostgreSQL' },
];

const FEATURE_OPTIONS = [
  'Авторизация и личный кабинет',
  'Каталог с фильтрами и поиском',
  'Корзина и оформление заказа',
  'Панель администратора',
  'Графики и статистика',
  'Тёмная и светлая темы',
  'Уведомления и напоминания',
  'Сохранение данных локально',
  'Адаптив под мобильные',
  'SEO и метатеги',
];

interface BuilderFormProps {
  answers: BuilderAnswers;
  onChange: (partial: Partial<BuilderAnswers>) => void;
}

/** Left column of the builder: selects, goal, features, design, stack, extras. */
export function BuilderForm({ answers, onChange }: BuilderFormProps) {
  const toggleFeature = (feature: string) => {
    onChange({
      features: answers.features.includes(feature)
        ? answers.features.filter((item) => item !== feature)
        : [...answers.features, feature],
    });
  };

  return (
    <Card className={styles.form}>
      <div className={styles.row}>
        <Select
          label="Нейросеть"
          value={answers.model}
          options={MODEL_OPTIONS}
          onChange={(value) => onChange({ model: value })}
        />
        <Select
          label="Тип проекта"
          value={answers.projectType}
          options={TYPE_OPTIONS}
          onChange={(value) => onChange({ projectType: value })}
        />
      </div>

      <div>
        <label className={styles.fieldLabel} htmlFor="builder-goal">
          Цель проекта
        </label>
        <textarea
          id="builder-goal"
          className={styles.textarea}
          placeholder="Например: продавать курсы по фотографии и собирать заявки на обучение."
          value={answers.goal}
          onChange={(event) => onChange({ goal: event.target.value })}
        />
      </div>

      <div>
        <span className={styles.fieldLabel}>Функции</span>
        <div className={styles.checks}>
          {FEATURE_OPTIONS.map((feature) => {
            const active = answers.features.includes(feature);
            return (
              <button
                key={feature}
                type="button"
                className={[styles.check, active && styles.checkOn].filter(Boolean).join(' ')}
                onClick={() => toggleFeature(feature)}
                aria-pressed={active}
              >
                {active ? <Check size={13} /> : null}
                {feature}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.row}>
        <Select
          label="Дизайн"
          value={answers.design}
          options={DESIGN_OPTIONS}
          onChange={(value) => onChange({ design: value })}
        />
        <Select
          label="Технологии"
          value={answers.stack}
          options={STACK_OPTIONS}
          onChange={(value) => onChange({ stack: value })}
        />
      </div>

      <div>
        <label className={styles.fieldLabel} htmlFor="builder-extras">
          Дополнительные требования
        </label>
        <textarea
          id="builder-extras"
          className={styles.textarea}
          placeholder="Например: интеграция с Telegram-ботом, мультиязычность, тёмная тема по умолчанию."
          value={answers.extras}
          onChange={(event) => onChange({ extras: event.target.value })}
        />
      </div>
    </Card>
  );
}
