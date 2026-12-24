import { GraduationCap, Clock } from 'lucide-react';
import { GUIDES } from '../../data/guides';
import { findModel } from '../../data/models';
import { PageHeader } from '../../components/ui/PageHeader';
import { Badge } from '../../components/ui/Badge';
import styles from './LearnPages.module.css';

interface LearnPageProps {
  onNavigate: (href: string) => void;
}

/** Learning hub: list of practical prompting guides per model and general topics. */
export function LearnPage({ onNavigate }: LearnPageProps) {
  return (
    <>
      <PageHeader
        eyebrow="Обучение"
        title="Практика промптинга"
        lead="Руководства по работе с Claude, ChatGPT, Gemini и другими моделями: как формулировать задачи, задавать контекст, составлять ТЗ, разбивать разработку на этапы и экономить токены."
        actions={<Badge tone="accent">{GUIDES.length} руководств</Badge>}
      />

      <div className={styles.grid}>
        {GUIDES.map((guide) => {
          const model = guide.model === 'general' ? undefined : findModel(guide.model);
          return (
            <a
              key={guide.id}
              className={styles.card}
              href={`#/guide/${guide.id}`}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(`#/guide/${guide.id}`);
              }}
            >
              <div className={styles.cardTop}>
                <Badge tone={model ? 'accent' : 'outline'}>{model ? model.name : 'Универсальное'}</Badge>
                <span className={styles.cardSummary}>
                  <Clock size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                  {guide.minutes} мин
                </span>
              </div>
              <h2 className={styles.cardTitle}>{guide.title}</h2>
              <p className={styles.cardSummary}>{guide.summary}</p>
              <span className={styles.cardMore}>Читать руководство →</span>
            </a>
          );
        })}
      </div>

      <p className={styles.paragraph} style={{ marginTop: 'var(--sp-6)' }}>
        <GraduationCap size={15} style={{ verticalAlign: '-2px', marginRight: 6 }} />
        Нужен готовый промпт вместо теории? Откройте{' '}
        <a href="#/prompts" onClick={(event) => { event.preventDefault(); onNavigate('#/prompts'); }}>
          библиотеку промптов
        </a>{' '}
        или соберите свой в{' '}
        <a href="#/builder" onClick={(event) => { event.preventDefault(); onNavigate('#/builder'); }}>
          конструкторе
        </a>
        .
      </p>
    </>
  );
}
