import { ArrowUpRight, Heart } from 'lucide-react';
import type { Model } from '../../types';
import { CATEGORY_LABELS } from '../../data/models';
import { Badge } from './Badge';
import { LogoMark } from './LogoMark';
import styles from './ModelCard.module.css';

interface ModelCardProps {
  model: Model;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
}

/** Catalog / home card for a single AI model. */
export function ModelCard({ model, favorite, onToggleFavorite }: ModelCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <LogoMark mark={model.mark} color={model.brandColor} />
        <div className={styles.headings}>
          <h3 className={styles.name}>
            <a href={`#/model/${model.id}`}>{model.name}</a>
          </h3>
          <p className={styles.vendor}>{model.vendor}</p>
        </div>
        <button
          type="button"
          className={[styles.fav, favorite && styles.favOn].filter(Boolean).join(' ')}
          aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          aria-pressed={favorite}
          onClick={() => onToggleFavorite(model.id)}
        >
          <Heart size={16} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <p className={styles.tagline}>{model.tagline}</p>

      <div className={styles.badges}>
        {model.badge ? <Badge tone="accent">{model.badge}</Badge> : null}
        {model.categories.slice(0, 2).map((category) => (
          <Badge key={category}>{CATEGORY_LABELS[category]}</Badge>
        ))}
      </div>

      <ul className={styles.strengths}>
        {model.strengths.slice(0, 3).map((strength) => (
          <li key={strength}>{strength}</li>
        ))}
      </ul>

      <div className={styles.footer}>
        <span className={styles.context}>{model.contextWindow}</span>
        <a className={styles.more} href={`#/model/${model.id}`}>
          Подробнее <ArrowUpRight size={14} />
        </a>
      </div>
    </article>
  );
}
