import type { Model } from '../../types';
import { LogoMark } from '../../components/ui/LogoMark';
import styles from './ComparePage.module.css';

const ROWS = [
  { key: 'vendor', label: 'Разработчик' },
  { key: 'categories', label: 'Категории' },
  { key: 'contextWindow', label: 'Контекст' },
  { key: 'strengths', label: 'Сильные стороны' },
  { key: 'features', label: 'Возможности' },
  { key: 'limitations', label: 'Ограничения' },
  { key: 'bestFor', label: 'Лучше всего для' },
  { key: 'pricing', label: 'Стоимость' },
  { key: 'availability', label: 'Доступность' },
  { key: 'website', label: 'Официальный сайт' },
];

const CATEGORY_NAMES: Record<string, string> = {
  coding: 'Программирование',
  sites: 'Создание сайтов',
  learning: 'Обучение',
  chat: 'Общение',
  images: 'Изображения',
};

function cellValue(model: Model, key: string): string {
  if (key === 'categories') return model.categories.map((c) => CATEGORY_NAMES[c]).join(', ');
  if (key === 'strengths') return model.strengths.join('; ');
  if (key === 'features') return model.features.map((f) => f.title).join('; ');
  if (key === 'limitations') return model.limitations.map((l) => l.title).join('; ');
  if (key === 'bestFor') return model.bestFor.join('; ');
  const value = model[key as keyof Model];
  return typeof value === 'string' ? value : '';
}

interface CompareTableProps {
  left: Model;
  right: Model;
  onNavigate: (href: string) => void;
}

/** Side-by-side fact table for two models. */
export function CompareTable({ left, right, onNavigate }: CompareTableProps) {
  const head = (model: Model) => (
    <div className={styles.modelHead}>
      <LogoMark mark={model.mark} color={model.brandColor} size="sm" />
      <span>
        <span className={styles.modelName}>
          <a
            href={`#/model/${model.id}`}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(`#/model/${model.id}`);
            }}
          >
            {model.name}
          </a>
        </span>
        <span className={styles.vendor}> · {model.vendor}</span>
      </span>
    </div>
  );

  const cell = (model: Model, key: string) =>
    key === 'website' ? (
      <a className={styles.cellLink} href={model.website} target="_blank" rel="noopener noreferrer">
        {model.website.replace(/^https?:\/\//, '')}
      </a>
    ) : (
      cellValue(model, key)
    );

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.rowLabel}>Параметр</th>
            <th>{head(left)}</th>
            <th>{head(right)}</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.key}>
              <th className={styles.rowLabel} scope="row">
                {row.label}
              </th>
              <td>{cell(left, row.key)}</td>
              <td>{cell(right, row.key)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
