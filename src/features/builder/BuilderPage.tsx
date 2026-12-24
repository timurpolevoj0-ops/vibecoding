import { useMemo, useState } from 'react';
import { Check, Copy, RefreshCw, Wand2, Pencil, Eye } from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Toast } from '../../components/ui/Toast';
import { useCopy } from '../../lib/useCopy';
import { buildPrompt, type BuilderAnswers } from './buildPrompt';
import { BuilderForm } from './BuilderForm';
import styles from './BuilderPage.module.css';

const EMPTY_ANSWERS: BuilderAnswers = {
  model: 'claude',
  projectType: 'website',
  goal: '',
  features: [],
  design: 'dark',
  stack: 'react',
  extras: '',
};

/** Prompt builder: answers become a structured, copyable technical spec. */
export function BuilderPage() {
  const [answers, setAnswers] = useState<BuilderAnswers>(EMPTY_ANSWERS);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const { copy, copiedId } = useCopy();

  const generated = useMemo(() => buildPrompt(answers), [answers]);
  const text = editing ? draft : generated;
  const patch = (partial: Partial<BuilderAnswers>) => setAnswers((prev) => ({ ...prev, ...partial }));

  return (
    <>
      <PageHeader
        eyebrow="Конструктор"
        title="Соберите промпт под свою задачу"
        lead="Выберите нейросеть, тип проекта, функции, дизайн и стек — конструктор соберёт структурированное ТЗ. Результат можно отредактировать и скопировать."
      />

      <div className={styles.layout}>
        <BuilderForm answers={answers} onChange={patch} />

        <div className={[styles.preview, editing && styles.editing].filter(Boolean).join(' ')}>
          <Card>
            <div className={styles.previewHead}>
              <span className={styles.previewTitle}>
                <Wand2 size={16} style={{ verticalAlign: '-3px', marginRight: 6 }} />
                Предпросмотр промпта
              </span>
              <Button
                variant="ghost"
                size="sm"
                icon={editing ? <Eye size={14} /> : <Pencil size={14} />}
                onClick={() => {
                  if (editing) {
                    setEditing(false);
                  } else {
                    setDraft(generated);
                    setEditing(true);
                  }
                }}
              >
                {editing ? 'Предпросмотр' : 'Редактировать'}
              </Button>
            </div>
          </Card>

          {editing ? (
            <textarea
              className={styles.output}
              style={{ minHeight: 320, maxHeight: '62vh' }}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              aria-label="Текст промпта"
            />
          ) : (
            <pre className={styles.output}>{generated}</pre>
          )}

          <div className={styles.actions}>
            <Button
              icon={copiedId === 'builder' ? <Check size={16} /> : <Copy size={16} />}
              variant={copiedId === 'builder' ? 'secondary' : 'primary'}
              onClick={() => copy(text, 'builder')}
            >
              {copiedId === 'builder' ? 'Скопировано' : 'Скопировать промпт'}
            </Button>
            <Button
              variant="secondary"
              icon={<RefreshCw size={16} />}
              onClick={() => {
                setAnswers(EMPTY_ANSWERS);
                setEditing(false);
              }}
            >
              Сбросить
            </Button>
          </div>
        </div>
      </div>

      <Toast message={copiedId === 'builder' ? 'Промпт скопирован в буфер обмена' : null} />
    </>
  );
}
