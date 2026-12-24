import { useMemo, useState } from 'react';
import { Search, Library, Heart } from 'lucide-react';
import { PROMPTS, PROMPT_TYPE_LABELS, promptTypeLabel } from '../../data/prompts';
import { useFavorites } from '../../lib/storage';
import { PageHeader } from '../../components/ui/PageHeader';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { PromptCard } from '../../components/ui/PromptCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import styles from './PromptsPage.module.css';

interface PromptsPageProps {
  onNavigate: (href: string) => void;
}

const TYPE_VALUES = Object.keys(PROMPT_TYPE_LABELS);
const TYPE_OPTIONS = [
  { value: 'all', label: 'Все типы проектов' },
  ...TYPE_VALUES.map((value) => ({ value, label: PROMPT_TYPE_LABELS[value] })),
];

const MODEL_OPTIONS = [
  { value: 'all', label: 'Любая нейросеть' },
  { value: 'claude', label: 'Claude' },
  { value: 'chatgpt', label: 'ChatGPT' },
  { value: 'gemini', label: 'Gemini' },
  { value: 'deepseek', label: 'DeepSeek' },
  { value: 'grok', label: 'Grok' },
  { value: 'mistral', label: 'Mistral' },
  { value: 'perplexity', label: 'Perplexity' },
];

/** Prompt library: full technical specs filterable by type, model and free text. */
export function PromptsPage({ onNavigate }: PromptsPageProps) {
  const { has, toggle, ids } = useFavorites();
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const [model, setModel] = useState('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROMPTS.filter((prompt) => {
      if (type !== 'all' && prompt.projectType !== type) return false;
      if (model !== 'all' && !prompt.models.some((item) => item === model)) return false;
      if (onlyFavorites && !ids.includes(prompt.id)) return false;
      if (!q) return true;
      const haystack = [prompt.title, prompt.summary, promptTypeLabel(prompt.projectType), ...prompt.tags]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, type, model, onlyFavorites, ids]);

  const reset = () => {
    setQuery('');
    setType('all');
    setModel('all');
    setOnlyFavorites(false);
  };

  return (
    <>
      <PageHeader
        eyebrow="Библиотека промптов"
        title="Технические ТЗ для проектов с ИИ"
        lead="Готовые промпты под конкретные проекты: роль ИИ, функции, дизайн, архитектура, безопасность и критерии готовности. Скопируйте и подставьте свои данные."
        actions={
          <>
            <Button variant="secondary" icon={<Library size={16} />} onClick={() => onNavigate('#/builder')}>
              Собрать свой промпт
            </Button>
          </>
        }
      />

      <div className={styles.controls}>
        <div className={styles.searchField}>
          <Input
            value={query}
            onValueChange={setQuery}
            placeholder="Поиск по названию, задаче или технологии"
            icon={<Search size={16} />}
            clearable
            aria-label="Поиск промптов"
          />
        </div>
        <div className={styles.selectField}>
          <Select label="Тип проекта" value={type} options={TYPE_OPTIONS} onChange={setType} />
        </div>
        <div className={styles.selectField}>
          <Select label="Нейросеть" value={model} options={MODEL_OPTIONS} onChange={setModel} />
        </div>
      </div>

      <div className={styles.chips}>
        <button
          type="button"
          className={[styles.chip, onlyFavorites && styles.chipActive].filter(Boolean).join(' ')}
          onClick={() => setOnlyFavorites((prev) => !prev)}
        >
          <Heart size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
          Только избранные
        </button>
      </div>

      <div className={styles.meta}>
        <span>Найдено промптов: {results.length}</span>
        <span>В избранном: {PROMPTS.filter((prompt) => has(prompt.id)).length}</span>
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon={<Library size={22} />}
          title="Под эти фильтры промптов нет"
          text="Измените тип проекта или нейросеть — либо сбросьте фильтры."
          action={
            <Button variant="secondary" onClick={reset}>
              Сбросить фильтры
            </Button>
          }
        />
      ) : (
        <div className={styles.grid}>
          {results.map((prompt) => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              favorite={has(prompt.id)}
              onToggleFavorite={toggle}
            />
          ))}
        </div>
      )}
    </>
  );
}
