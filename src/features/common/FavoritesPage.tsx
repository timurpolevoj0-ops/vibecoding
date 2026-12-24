import { Heart, Sparkles, Library } from 'lucide-react';
import { MODELS } from '../../data/models';
import { PROMPTS } from '../../data/prompts';
import { GUIDES } from '../../data/guides';
import { findModel } from '../../data/models';
import { useFavorites } from '../../lib/storage';
import { PageHeader } from '../../components/ui/PageHeader';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { ModelCard } from '../../components/ui/ModelCard';
import { PromptCard } from '../../components/ui/PromptCard';
import { Badge } from '../../components/ui/Badge';
import styles from './ListPage.module.css';

interface FavoritesPageProps {
  onNavigate: (href: string) => void;
}

/** Saved models and prompts, persisted in localStorage. */
export function FavoritesPage({ onNavigate }: FavoritesPageProps) {
  const { ids, toggle, clear } = useFavorites();
  const favoriteModels = MODELS.filter((model) => ids.includes(model.id));
  const favoritePrompts = PROMPTS.filter((prompt) => ids.includes(prompt.id));
  const favoriteGuides = GUIDES.filter((guide) => ids.includes(guide.id));
  const total = favoriteModels.length + favoritePrompts.length + favoriteGuides.length;

  return (
    <>
      <PageHeader
        eyebrow="Избранное"
        title="Сохранённые материалы"
        lead="Модели, промпты и руководства, которые вы отметили. Список хранится в этом браузере."
        actions={
          total > 0 ? (
            <Button variant="ghost" onClick={clear}>
              Очистить избранное
            </Button>
          ) : null
        }
      />

      {total === 0 ? (
        <EmptyState
          icon={<Heart size={22} />}
          title="Пока ничего не сохранено"
          text="Нажмите на сердечко в карточке модели или промпта — и материал появится здесь."
          action={
            <Button
              variant="secondary"
              icon={<Sparkles size={16} />}
              onClick={() => onNavigate('#/catalog')}
            >
              Открыть каталог
            </Button>
          }
        />
      ) : (
        <>
          {favoriteModels.length > 0 ? (
            <section>
              <div className={styles.toolbar}>
                <span>Модели: {favoriteModels.length}</span>
              </div>
              <div className={styles.grid}>
                {favoriteModels.map((model) => (
                  <ModelCard key={model.id} model={model} favorite onToggleFavorite={toggle} />
                ))}
              </div>
            </section>
          ) : null}

          {favoritePrompts.length > 0 ? (
            <section className={styles.badSection}>
              <div className={styles.toolbar}>
                <span>Промпты: {favoritePrompts.length}</span>
              </div>
              <div className={styles.grid}>
                {favoritePrompts.map((prompt) => (
                  <PromptCard key={prompt.id} prompt={prompt} favorite onToggleFavorite={toggle} />
                ))}
              </div>
            </section>
          ) : null}

          {favoriteGuides.length > 0 ? (
            <section className={styles.badSection}>
              <div className={styles.toolbar}>
                <span>Руководства: {favoriteGuides.length}</span>
              </div>
              <div className={styles.grid}>
                {favoriteGuides.map((guide) => {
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

          <p className={styles.toolbar} style={{ marginTop: 'var(--sp-6)' }}>
            <span>
              <Library size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              Избранное хранится только на этом устройстве. Сохранено: {total}.
            </span>
          </p>
        </>
      )}
    </>
  );
}
