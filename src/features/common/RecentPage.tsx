import { History, Sparkles } from 'lucide-react';
import { MODELS, findModel } from '../../data/models';
import { PROMPTS } from '../../data/prompts';
import { GUIDES } from '../../data/guides';
import { useRecent } from '../../lib/storage';
import { PageHeader } from '../../components/ui/PageHeader';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { ModelCard } from '../../components/ui/ModelCard';
import { PromptCard } from '../../components/ui/PromptCard';
import { Badge } from '../../components/ui/Badge';
import { useFavorites } from '../../lib/storage';
import styles from './ListPage.module.css';

interface RecentPageProps {
  onNavigate: (href: string) => void;
}

/** Recently viewed models, prompts and guides (newest first). */
export function RecentPage({ onNavigate }: RecentPageProps) {
  const { ids, clear } = useRecent();
  const { has, toggle } = useFavorites();

  const recentModels = ids.map((id) => MODELS.find((model) => model.id === id)).filter(Boolean) as typeof MODELS;
  const recentPrompts = ids
    .map((id) => PROMPTS.find((prompt) => prompt.id === id))
    .filter(Boolean) as typeof PROMPTS;
  const recentGuides = ids.map((id) => GUIDES.find((guide) => guide.id === id)).filter(Boolean) as typeof GUIDES;
  const total = recentModels.length + recentPrompts.length + recentGuides.length;

  return (
    <>
      <PageHeader
        eyebrow="История"
        title="Недавно просмотренные"
        lead="Последние открытые модели, промпты и руководства. Подборка обновляется автоматически."
        actions={
          total > 0 ? (
            <Button variant="ghost" onClick={clear}>
              Очистить историю
            </Button>
          ) : null
        }
      />

      {total === 0 ? (
        <EmptyState
          icon={<History size={22} />}
          title="История пуста"
          text="Откройте любую модель, промпт или руководство — оно появится здесь."
          action={
            <Button variant="secondary" icon={<Sparkles size={16} />} onClick={() => onNavigate('#/catalog')}>
              Открыть каталог
            </Button>
          }
        />
      ) : (
        <>
          {recentModels.length > 0 ? (
            <section>
              <div className={styles.toolbar}>
                <span>Модели: {recentModels.length}</span>
              </div>
              <div className={styles.grid}>
                {recentModels.map((model) => (
                  <ModelCard key={model.id} model={model} favorite={has(model.id)} onToggleFavorite={toggle} />
                ))}
              </div>
            </section>
          ) : null}

          {recentPrompts.length > 0 ? (
            <section className={styles.badSection}>
              <div className={styles.toolbar}>
                <span>Промпты: {recentPrompts.length}</span>
              </div>
              <div className={styles.grid}>
                {recentPrompts.map((prompt) => (
                  <PromptCard key={prompt.id} prompt={prompt} favorite={has(prompt.id)} onToggleFavorite={toggle} />
                ))}
              </div>
            </section>
          ) : null}

          {recentGuides.length > 0 ? (
            <section className={styles.badSection}>
              <div className={styles.toolbar}>
                <span>Руководства: {recentGuides.length}</span>
              </div>
              <div className={styles.grid}>
                {recentGuides.map((guide) => {
                  const model = guide.model === 'general' ? undefined : findModel(guide.model);
                  return (
                    <a
                      key={guide.id}
                      className={styles.badTitle}
                      href={`#/guide/${guide.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(`#/guide/${guide.id}`);
                      }}
                    >
                      <Badge tone="accent">{model ? model.name : 'Универсальное'}</Badge>
                      <span style={{ display: 'block', marginTop: 8 }}>
                        {guide.title} · {guide.minutes} мин
                      </span>
                    </a>
                  );
                })}
              </div>
            </section>
          ) : null}
        </>
      )}
    </>
  );
}
