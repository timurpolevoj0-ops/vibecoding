import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers, Search } from 'lucide-react';
import { NICHE_LABELS, SITE_EXAMPLES, type SiteExample } from '../../data/examples';
import { modelName } from '../../data/models';
import { promptTypeLabel } from '../../data/prompts';
import { PageHeader } from '../../components/ui/PageHeader';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import styles from './ExamplesPage.module.css';

interface ExamplesPageProps {
  onNavigate: (href: string) => void;
}

type Niche = SiteExample['niche'];

const NICHE_VALUES = Object.keys(NICHE_LABELS) as Niche[];

const NICHE_OPTIONS = [
  { value: 'all', label: 'Все сценарии' },
  ...NICHE_VALUES.map((value) => ({ value, label: NICHE_LABELS[value] })),
];

/** Ready-made site briefs: what to show the model to get a working product. */
export function ExamplesPage({ onNavigate }: ExamplesPageProps) {
  const [query, setQuery] = useState('');
  const [niche, setNiche] = useState('all');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SITE_EXAMPLES.filter((example) => {
      if (niche !== 'all' && example.niche !== niche) return false;
      if (!q) return true;
      const haystack = [
        example.title,
        example.summary,
        example.brief,
        promptTypeLabel(example.projectType),
        ...example.stack,
        ...example.highlights,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, niche]);

  return (
    <>
      <PageHeader
        eyebrow="Примеры сайтов"
        title="Что можно собрать с ИИ"
        lead="Готовые брифы реальных типов проектов: функции, стек и подсказка, что именно показать модели. Откройте пример, скопируйте бриф и начните с ним в любимой нейросети."
        actions={<Badge tone="accent">{SITE_EXAMPLES.length} примеров</Badge>}
      />

      <div className={styles.controls}>
        <div className={styles.searchField}>
          <Input
            value={query}
            onValueChange={setQuery}
            icon={<Search size={16} />}
            placeholder="Поиск по примерам, стеку и функциям"
            clearable
            aria-label="Поиск по примерам"
          />
        </div>
        <div className={styles.selectField}>
          <Select
            options={NICHE_OPTIONS}
            value={niche}
            onChange={setNiche}
            aria-label="Сценарий использования"
          />
        </div>
      </div>

      <div className={styles.meta}>
        <span>Найдено: {results.length}</span>
        <span>Брифы можно копировать и вставлять в Claude, ChatGPT или Gemini</span>
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon={<Layers size={22} />}
          title="Ничего не найдено"
          text="Измените запрос или выберите другой сценарий."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setQuery('');
                setNiche('all');
              }}
            >
              Сбросить фильтры
            </Button>
          }
        />
      ) : (
        <div className={styles.grid}>
          {results.map((example) => {
            const href = `#/example/${example.id}`;
            return (
              <a
                key={example.id}
                className={styles.card}
                href={href}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(href);
                }}
              >
                <div className={styles.cardTop}>
                  <Badge tone="accent">{promptTypeLabel(example.projectType)}</Badge>
                  <Badge tone="outline">{NICHE_LABELS[example.niche]}</Badge>
                </div>
                <h2 className={styles.title}>{example.title}</h2>
                <p className={styles.summary}>{example.summary}</p>
                <ul className={styles.highlights}>
                  {example.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className={styles.stack}>
                  {example.stack.map((tech) => (
                    <span key={tech} className={styles.stackItem}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className={styles.footer}>
                  <span className={styles.summary}>{example.models.map(modelName).join(' · ')}</span>
                  <span className={styles.openLink}>
                    Открыть бриф <ArrowUpRight size={13} />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </>
  );
}
