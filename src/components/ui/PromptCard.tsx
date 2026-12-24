import { ArrowUpRight, Heart } from 'lucide-react';
import type { Prompt } from '../../types';
import { promptTypeLabel } from '../../data/prompts';
import { Badge } from './Badge';
import styles from './PromptCard.module.css';

interface PromptCardProps {
  prompt: Prompt;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function PromptCard({ prompt, favorite, onToggleFavorite }: PromptCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <Badge tone="accent">{promptTypeLabel(prompt.projectType)}</Badge>
        <button
          type="button"
          className={[styles.fav, favorite && styles.favOn].filter(Boolean).join(' ')}
          aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          aria-pressed={favorite}
          onClick={() => onToggleFavorite(prompt.id)}
        >
          <Heart size={16} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <h3 className={styles.title}>
        <a href={`#/prompt/${prompt.id}`}>{prompt.title}</a>
      </h3>
      <p className={styles.summary}>{prompt.summary}</p>

      <div className={styles.tags}>
        {prompt.tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>

      <a className={styles.more} href={`#/prompt/${prompt.id}`}>
        Открыть промпт <ArrowUpRight size={14} />
      </a>
    </article>
  );
}
