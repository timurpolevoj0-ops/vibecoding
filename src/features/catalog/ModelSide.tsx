import { ArrowUpRight, AlertTriangle, Clock, Database, Wallet, MonitorSmartphone } from 'lucide-react';
import type { Model } from '../../types';
import { Card } from '../../components/ui/Card';
import styles from './ModelPage.module.css';

/** Right-hand column of the model page: limitations, best-for list, facts, official link. */
export function ModelSide({ model }: { model: Model }) {
  return (
    <div className={styles.stack}>
      <Card className={styles.sideCard}>
        <h2 className={styles.stackTitle}>Ограничения</h2>
        <div className={styles.featureList}>
          {model.limitations.map((limit) => (
            <div key={limit.title} className={styles.limitItem}>
              <AlertTriangle size={15} />
              <span>
                <strong>{limit.title}.</strong> {limit.description}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className={styles.stackTitle}>Лучше всего подходит</h2>
        <ul className={styles.bullets}>
          {model.bestFor.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className={styles.featureList} style={{ marginTop: 'var(--sp-4)' }}>
          <p className={styles.limitItem}>
            <Database size={15} /> {model.contextWindow}
          </p>
          <p className={styles.limitItem}>
            <Wallet size={15} /> {model.pricing}
          </p>
          <p className={styles.limitItem}>
            <MonitorSmartphone size={15} /> {model.availability}
          </p>
          <p className={styles.limitItem}>
            <Clock size={15} /> Проверено: {model.updated}
          </p>
        </div>
        <a
          className={styles.back}
          style={{ marginTop: 'var(--sp-4)', marginBottom: 0 }}
          href={model.website}
          target="_blank"
          rel="noopener noreferrer"
        >
          Официальный сайт <ArrowUpRight size={14} />
        </a>
      </Card>
    </div>
  );
}
