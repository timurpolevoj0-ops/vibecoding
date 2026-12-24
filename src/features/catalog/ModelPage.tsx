import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { findModel } from '../../data/models';
import { PROMPTS } from '../../data/prompts';
import { useFavorites, useRecent } from '../../lib/storage';
import { useCopy } from '../../lib/useCopy';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { PromptCard } from '../../components/ui/PromptCard';
import { Toast } from '../../components/ui/Toast';
import { ModelHero } from './ModelHero';
import { ModelBody } from './ModelBody';
import { ModelSide } from './ModelSide';
import styles from './ModelPage.module.css';

interface ModelPageProps {
  id?: string;
  onNavigate: (href: string) => void;
}

/** Full model profile: hero, description, features, limitations, instructions and related prompts. */
export function ModelPage({ id, onNavigate }: ModelPageProps) {
  const model = findModel(id);
  const { has, toggle } = useFavorites();
  const { push } = useRecent();
  const { copy, copiedId } = useCopy();

  useEffect(() => {
    if (model) push(model.id);
    // Record a view once per opened model page.
  }, [model, push]);

  if (!model) {
    return (
      <Card>
        <p className={styles.paragraph}>Модель не найдена.</p>
        <Button variant="secondary" icon={<ArrowLeft size={16} />} onClick={() => onNavigate('#/catalog')}>
          Вернуться в каталог
        </Button>
      </Card>
    );
  }

  const copyId = `model:${model.id}`;
  const related = PROMPTS.filter((prompt) => prompt.models.includes(model.id)).slice(0, 3);
  const howToText = [
    `Как эффективно работать с ${model.name}:`,
    '',
    ...model.howTo.map((step, index) => `${index + 1}. ${step}`),
    '',
    'Советы по промптам:',
    ...model.promptTips.map((tip) => `- ${tip}`),
  ].join('\n');

  return (
    <>
      <a
        className={styles.back}
        href="#/catalog"
        onClick={(event) => {
          event.preventDefault();
          onNavigate('#/catalog');
        }}
      >
        <ArrowLeft size={15} /> Все нейросети
      </a>

      <ModelHero
        model={model}
        favorite={has(model.id)}
        copied={copiedId === copyId}
        onToggleFavorite={() => toggle(model.id)}
        onCopy={() => copy(howToText, copyId)}
        onCompare={() => onNavigate('#/compare')}
      />

      <div className={styles.columns}>
        <div className={styles.stack}>
          <ModelBody model={model} />

          {related.length > 0 ? (
            <section className={styles.stack}>
              <h2 className={styles.stackTitle}>Промпты для этой модели</h2>
              {related.map((prompt) => (
                <PromptCard
                  key={prompt.id}
                  prompt={prompt}
                  favorite={has(prompt.id)}
                  onToggleFavorite={toggle}
                />
              ))}
            </section>
          ) : null}
        </div>

        <ModelSide model={model} />
      </div>

      <Toast message={copiedId === copyId ? 'Инструкция скопирована' : null} />
    </>
  );
}
