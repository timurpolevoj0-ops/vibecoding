import type { Model } from '../../types';
import { CATEGORY_LABELS } from '../../data/models';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import styles from './ModelPage.module.css';

/** Main (left) column of the model page: description, capabilities, instructions, prompt tips. */
export function ModelBody({ model }: { model: Model }) {
  return (
    <div className={styles.stack}>
      <Card>
        <h2 className={styles.stackTitle}>Что это за модель</h2>
        <p className={styles.paragraph}>{model.description}</p>
        <div className={styles.tagList} style={{ marginTop: 'var(--sp-4)' }}>
          {model.categories.map((category) => (
            <Badge key={category}>{CATEGORY_LABELS[category]}</Badge>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className={styles.stackTitle}>Ключевые возможности</h2>
        <div className={styles.featureList}>
          {model.features.map((feature) => (
            <div key={feature.title} className={styles.featureItem}>
              <p className={styles.featureTitle}>{feature.title}</p>
              <p className={styles.featureText}>{feature.description}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className={styles.stackTitle}>Как работать эффективно</h2>
        <ol className={styles.ordered}>
          {model.howTo.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Card>

      <Card>
        <h2 className={styles.stackTitle}>Советы по промптам</h2>
        <ul className={styles.bullets}>
          {model.promptTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
