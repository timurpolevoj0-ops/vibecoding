import { useEffect } from 'react';
import { ArrowLeft, Check, Copy, Heart, Sparkles } from 'lucide-react';
import { findPrompt, promptTypeLabel } from '../../data/prompts';
import { modelName } from '../../data/models';
import { useFavorites, useRecent } from '../../lib/storage';
import { useCopy } from '../../lib/useCopy';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Toast } from '../../components/ui/Toast';
import styles from './PromptPage.module.css';

interface PromptPageProps {
  id?: string;
  onNavigate: (href: string) => void;
}

/** Single prompt page: full technical spec with copy and favourites. */
export function PromptPage({ id, onNavigate }: PromptPageProps) {
  const prompt = findPrompt(id);
  const { has, toggle } = useFavorites();
  const { push } = useRecent();
  const { copy, copiedId } = useCopy();

  useEffect(() => {
    if (prompt) push(prompt.id);
  }, [prompt, push]);

  if (!prompt) {
    return (
      <Card>
        <p className={styles.summary}>Промпт не найден.</p>
        <Button variant="secondary" icon={<ArrowLeft size={16} />} onClick={() => onNavigate('#/prompts')}>
          Вернуться в библиотеку
        </Button>
      </Card>
    );
  }

  const copyId = `prompt:${prompt.id}`;
  const favorite = has(prompt.id);

  return (
    <>
      <a
        className={styles.back}
        href="#/prompts"
        onClick={(event) => {
          event.preventDefault();
          onNavigate('#/prompts');
        }}
      >
        <ArrowLeft size={15} /> Библиотека промптов
      </a>

      <div className={styles.top}>
        <Badge tone="accent">{promptTypeLabel(prompt.projectType)}</Badge>
        {prompt.models.map((model) => (
          <Badge key={model}>{modelName(model)}</Badge>
        ))}
      </div>

      <h1 className={styles.title}>{prompt.title}</h1>
      <p className={styles.summary}>{prompt.summary}</p>

      <div className={styles.actions}>
        <Button
          icon={copiedId === copyId ? <Check size={16} /> : <Copy size={16} />}
          variant={copiedId === copyId ? 'secondary' : 'primary'}
          onClick={() => copy(prompt.body, copyId)}
        >
          {copiedId === copyId ? 'Промпт скопирован' : 'Скопировать промпт'}
        </Button>
        <Button
          variant={favorite ? 'secondary' : 'ghost'}
          icon={<Heart size={16} fill={favorite ? 'currentColor' : 'none'} />}
          onClick={() => toggle(prompt.id)}
        >
          {favorite ? 'В избранном' : 'В избранное'}
        </Button>
        <Button variant="ghost" icon={<Sparkles size={16} />} onClick={() => onNavigate('#/builder')}>
          Открыть конструктор
        </Button>
      </div>

      <div className={styles.metaRow}>
        <span>Обновлено: {prompt.updated}</span>
        <span>Символов: {prompt.body.length}</span>
        <span>Тип: {promptTypeLabel(prompt.projectType)}</span>
      </div>

      <Card padding="none">
        <pre className={styles.body}>{prompt.body}</pre>
      </Card>

      <div className={styles.tags}>
        {prompt.tags.map((tag) => (
          <span key={tag} className={styles.back} style={{ marginBottom: 0 }}>
            #{tag}
          </span>
        ))}
      </div>

      <Toast message={copiedId === copyId ? 'Промпт скопирован в буфер обмена' : null} />
    </>
  );
}
