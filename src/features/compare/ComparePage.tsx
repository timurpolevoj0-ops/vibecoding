import { useState } from 'react';
import { GitCompareArrows } from 'lucide-react';
import { MODELS } from '../../data/models';
import type { ModelId } from '../../types';
import { PageHeader } from '../../components/ui/PageHeader';
import { Select } from '../../components/ui/Select';
import { CompareTable } from './CompareTable';
import styles from './ComparePage.module.css';

interface ComparePageProps {
  onNavigate: (href: string) => void;
}

const MODEL_OPTIONS = MODELS.map((model) => ({ value: model.id, label: `${model.name} (${model.vendor})` }));

/** Side-by-side comparison of two models using only verifiable catalog facts. */
export function ComparePage({ onNavigate }: ComparePageProps) {
  const [leftId, setLeftId] = useState<ModelId>(MODELS[0].id);
  const [rightId, setRightId] = useState<ModelId>(MODELS[1].id);
  const left = MODELS.find((model) => model.id === leftId) ?? MODELS[0];
  const right = MODELS.find((model) => model.id === rightId) ?? MODELS[1];

  return (
    <>
      <PageHeader
        eyebrow="Сравнение"
        title="Модели рядом"
        lead="Сравните две нейросети по ключевым параметрам каталога. Здесь только проверяемые характеристики — без выдуманных оценок и рейтингов."
        actions={<GitCompareArrows size={18} />}
      />

      <div className={styles.picker}>
        <div className={styles.pickerField}>
          <Select
            label="Модель A"
            value={leftId}
            options={MODEL_OPTIONS}
            onChange={(value) => setLeftId(value as ModelId)}
          />
        </div>
        <div className={styles.pickerField}>
          <Select
            label="Модель B"
            value={rightId}
            options={MODEL_OPTIONS}
            onChange={(value) => setRightId(value as ModelId)}
          />
        </div>
      </div>

      <CompareTable left={left} right={right} onNavigate={onNavigate} />

      <p className={styles.note}>
        Характеристики приведены по официальным страницам разработчиков и могут меняться. Тарифы и лимиты
        уточняйте на сайте вендора перед покупкой подписки.
      </p>
    </>
  );
}
