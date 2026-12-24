import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORY_LABELS, MODELS } from '../../data/models';
import type { Category } from '../../types';
import { useFavorites } from '../../lib/storage';
import { PageHeader } from '../../components/ui/PageHeader';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { ModelCard } from '../../components/ui/ModelCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import styles from './CatalogPage.module.css';

interface CatalogPageProps {
  initialCategory?: string;
  onNavigate: (href: string) => void;
}

const CATEGORY_VALUES: Category[] = ['coding', 'sites', 'learning', 'chat', 'images'];

const SORTS = [
  { value: 'default', label: 'По умолчанию' },
  { value: 'name', label: 'По названию' },
  { value: 'vendor', label: 'По разработчику' },
  { value: 'context', label: 'По размеру контекста' },
];

function isCategory(value: string | undefined): value is Category {
  return !!value && (CATEGORY_VALUES as string[]).includes(value);
}

/** Catalog with text search, category chips, sorting and favourites. */
export function CatalogPage({ initialCategory, onNavigate }: CatalogPageProps) {
  const { has, toggle } = useFavorites();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'all'>(isCategory(initialCategory) ? initialCategory : 'all');
  const [sort, setSort] = useState('default');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = MODELS.filter((model) => {
      const matchesCategory = category === 'all' || model.categories.includes(category);
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [model.name, model.vendor, model.tagline, model.description, ...model.strengths, ...model.bestFor]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...filtered];
    if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    if (sort === 'vendor') sorted.sort((a, b) => a.vendor.localeCompare(b.vendor, 'ru'));
    if (sort === 'context') sorted.sort((a, b) => b.contextWindow.length - a.contextWindow.length);
    return sorted;
  }, [query, category, sort]);

  return (
    <>
      <PageHeader
        eyebrow="Каталог"
        title="Нейросети для работы и творчества"
        lead="Актуальные модели с описанием возможностей, ограничений и ссылками на официальные сайты. Отфильтруйте по задаче и добавьте нужные в избранное."
      />

      <div className={styles.controls}>
        <div className={styles.searchField}>
          <Input
            value={query}
            onValueChange={setQuery}
            placeholder="Поиск по названию, разработчику или возможностям"
            icon={<Search size={16} />}
            clearable
            aria-label="Поиск нейросетей"
          />
        </div>
        <div className={styles.selectField}>
          <Select label="Сортировка" value={sort} options={SORTS} onChange={setSort} />
        </div>
      </div>

      <div className={styles.chips}>
        <button
          type="button"
          className={[styles.chip, category === 'all' && styles.chipActive].filter(Boolean).join(' ')}
          onClick={() => setCategory('all')}
        >
          Все модели
        </button>
        {CATEGORY_VALUES.map((value) => (
          <button
            key={value}
            type="button"
            className={[styles.chip, category === value && styles.chipActive].filter(Boolean).join(' ')}
            onClick={() => setCategory(value)}
          >
            {CATEGORY_LABELS[value]}
          </button>
        ))}
      </div>

      <div className={styles.meta}>
        <span>Найдено моделей: {results.length}</span>
        <span>Избранных: {MODELS.filter((model) => has(model.id)).length}</span>
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon={<SlidersHorizontal size={22} />}
          title="Ничего не найдено"
          text="Попробуйте изменить запрос или сбросить фильтр категории."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
            >
              Сбросить фильтры
            </Button>
          }
        />
      ) : (
        <div className={styles.grid}>
          {results.map((model) => (
            <ModelCard key={model.id} model={model} favorite={has(model.id)} onToggleFavorite={toggle} />
          ))}
        </div>
      )}

      <p className={styles.meta} style={{ marginTop: 'var(--sp-6)' }}>
        Нужен готовый промпт под конкретный проект? Перейдите в{' '}
        <a href="#/prompts" onClick={(event) => { event.preventDefault(); onNavigate('#/prompts'); }}>
          библиотеку промптов
        </a>
        .
      </p>
    </>
  );
}
