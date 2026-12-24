import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GUIDES } from '../../data/guides';
import { findModel } from '../../data/models';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import styles from './LearnPages.module.css';

interface GuidePageProps {
  id?: string;
  onNavigate: (href: string) => void;
}

/** Single guide page with structured sections and a next-guide link. */
export function GuidePage({ id, onNavigate }: GuidePageProps) {
  const index = GUIDES.findIndex((guide) => guide.id === id);
  const guide = GUIDES[index];

  if (!guide) {
    return (
      <Card>
        <p className={styles.paragraph}>Руководство не найдено.</p>
        <Button variant="secondary" icon={<ArrowLeft size={16} />} onClick={() => onNavigate('#/learn')}>
          Все руководства
        </Button>
      </Card>
    );
  }

  const model = guide.model === 'general' ? undefined : findModel(guide.model);
  const next = GUIDES[(index + 1) % GUIDES.length];

  return (
    <article className={styles.article}>
      <a
        className={styles.back}
        href="#/learn"
        onClick={(event) => {
          event.preventDefault();
          onNavigate('#/learn');
        }}
      >
        <ArrowLeft size={15} /> Все руководства
      </a>

      <div className={styles.cardTop} style={{ justifyContent: 'flex-start', gap: 'var(--sp-2)' }}>
        <Badge tone="accent">{model ? model.name : 'Универсальное'}</Badge>
        <Badge>{guide.minutes} мин чтения</Badge>
      </div>

      <h1 className={styles.articleTitle}>{guide.title}</h1>
      <p className={styles.articleSummary}>{guide.summary}</p>

      {guide.sections.map((section) => (
        <section key={section.heading} className={styles.section}>
          <h2 className={styles.sectionHeading}>{section.heading}</h2>

          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}

          {section.bullets ? (
            <ul className={styles.bullets}>
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : null}

          {section.example ? <pre className={styles.example}>{section.example}</pre> : null}
        </section>
      ))}

      <div className={styles.section} style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-2)' }}>
        <Button
          variant="secondary"
          icon={<ArrowRight size={16} />}
          onClick={() => onNavigate(`#/guide/${next.id}`)}
        >
          Далее: {next.title}
        </Button>
        <Button variant="ghost" icon={<ArrowLeft size={16} />} onClick={() => onNavigate('#/learn')}>
          К списку руководств
        </Button>
      </div>
    </article>
  );
}
