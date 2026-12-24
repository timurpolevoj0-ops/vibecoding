import { ArrowLeft, Check, Copy, Layers } from 'lucide-react';
import { findExample, NICHE_LABELS } from '../../data/examples';
import { modelName } from '../../data/models';
import { promptTypeLabel } from '../../data/prompts';
import { PageHeader } from '../../components/ui/PageHeader';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Toast } from '../../components/ui/Toast';
import { useCopy } from '../../lib/useCopy';
import styles from './ExamplesPage.module.css';

interface ExamplePageProps {
  id?: string;
  onNavigate: (href: string) => void;
}

/** Single site brief with copy-to-clipboard. */
export function ExamplePage({ id, onNavigate }: ExamplePageProps) {
  const example = findExample(id);
  const { copy, copiedId } = useCopy();
  const copyId = `example:${id}`;

  if (!example) {
    return (
      <div className={styles.brief}>
        <h1 className={styles.briefTitle}>Пример не найден</h1>
        <p className={styles.briefText}>Такого примера нет. Вернитесь к списку готовых брифов.</p>
        <div className={styles.briefActions}>
          <Button icon={<ArrowLeft size={16} />} onClick={() => onNavigate('#/examples')}>
            К примерам
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        className={styles.stackItem}
        onClick={() => onNavigate('#/examples')}
        style={{ marginBottom: 'var(--sp-4)' }}
      >
        <ArrowLeft size={12} /> Все примеры
      </button>

      <PageHeader
        eyebrow={NICHE_LABELS[example.niche]}
        title={example.title}
        lead={example.summary}
        actions={<Badge tone="accent">{promptTypeLabel(example.projectType)}</Badge>}
      />

      <ul className={styles.highlights}>
        {example.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className={styles.stack} style={{ marginTop: 'var(--sp-4)' }}>
        {example.stack.map((tech) => (
          <span key={tech} className={styles.stackItem}>
            {tech}
          </span>
        ))}
      </div>

      <div className={styles.brief}>
        <h2 className={styles.briefTitle}>
          <Layers size={16} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          Бриф для нейросети
        </h2>
        <p className={styles.briefText}>{example.brief}</p>
        <div className={styles.briefActions}>
          <Button
            icon={copiedId === copyId ? <Check size={16} /> : <Copy size={16} />}
            variant={copiedId === copyId ? 'secondary' : 'primary'}
            onClick={() => copy(example.brief, copyId)}
          >
            {copiedId === copyId ? 'Бриф скопирован' : 'Скопировать бриф'}
          </Button>
          <span className={styles.summary}>Подойдёт для: {example.models.map(modelName).join(', ')}</span>
        </div>
      </div>

      <Toast message={copiedId === copyId ? 'Бриф скопирован в буфер обмена' : null} />

      <div className={styles.briefActions} style={{ marginTop: 'var(--sp-6)' }}>
        <Button variant="secondary" onClick={() => onNavigate('#/prompts')}>
          Открыть библиотеку промптов
        </Button>
        <Button variant="ghost" onClick={() => onNavigate('#/builder')}>
          Собрать промпт в конструкторе
        </Button>
      </div>
    </>
  );
}
