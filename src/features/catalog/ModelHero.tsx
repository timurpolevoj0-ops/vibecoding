import { ArrowUpRight, Check, Copy, Heart } from 'lucide-react';
import type { Model } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { LogoMark } from '../../components/ui/LogoMark';
import styles from './ModelPage.module.css';

interface ModelHeroProps {
  model: Model;
  favorite: boolean;
  copied: boolean;
  onToggleFavorite: () => void;
  onCopy: () => void;
  onCompare: () => void;
}

/** Top block of the model page: logo, title, tagline, actions and quick facts. */
export function ModelHero({ model, favorite, copied, onToggleFavorite, onCopy, onCompare }: ModelHeroProps) {
  return (
    <section className={styles.hero}>
      <LogoMark mark={model.mark} color={model.brandColor} size="lg" />
      <div className={styles.headings}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{model.name}</h1>
          {model.badge ? <Badge tone="accent">{model.badge}</Badge> : null}
        </div>
        <p className={styles.vendor}>
          {model.vendor} · обновлено {model.updated}
        </p>
        <p className={styles.tagline}>{model.tagline}</p>

        <div className={styles.heroActions}>
          <Button
            icon={favorite ? <Check size={16} /> : <Heart size={16} />}
            variant={favorite ? 'secondary' : 'primary'}
            onClick={onToggleFavorite}
          >
            {favorite ? 'В избранном' : 'В избранное'}
          </Button>
          <Button variant="secondary" icon={<Copy size={16} />} onClick={onCopy}>
            {copied ? 'Скопировано' : 'Скопировать инструкцию'}
          </Button>
          <Button variant="ghost" icon={<ArrowUpRight size={16} />} onClick={onCompare}>
            Сравнить
          </Button>
        </div>

        <div className={styles.facts}>
          <span className={styles.fact}>
            <strong>Контекст:</strong> {model.contextWindow}
          </span>
          <span className={styles.fact}>
            <strong>Цена:</strong> {model.pricing}
          </span>
          <span className={styles.fact}>
            <strong>Доступ:</strong> {model.availability}
          </span>
        </div>
      </div>
    </section>
  );
}
