import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Sparkles, Library, GraduationCap, CornerDownLeft } from 'lucide-react';
import { searchAll } from '../../lib/search';
import styles from './SearchDialog.module.css';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

const GROUP_ICON = {
  Нейросети: Sparkles,
  Промпты: Library,
  Обучение: GraduationCap,
} as const;

/** Command palette style global search over models, prompts and guides. */
export function SearchDialog({ open, onClose, onNavigate }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchAll(query), [query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActive((prev) => (results.length ? (prev + 1) % results.length : 0));
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActive((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
      }
      if (event.key === 'Enter' && results[active]) {
        onNavigate(results[active].href);
        onClose();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, results, active, onNavigate, onClose]);

  if (!open) return null;

  let lastGroup = '';

  return (
    <div className={styles.overlay} onClick={onClose} role="presentation">
      <div className={styles.dialog} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
        <div className={styles.searchRow}>
          <Search size={18} className="text-muted" />
          <input
            ref={inputRef}
            className={styles.input}
            placeholder="Поиск моделей, промптов и руководств…"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
          />
          <span className={styles.kbd}>Esc</span>
        </div>

        <div className={styles.results}>
          {query.trim().length < 2 ? (
            <p className={styles.empty}>Введите минимум 2 символа — например «Claude» или «кешбэк».</p>
          ) : results.length === 0 ? (
            <p className={styles.empty}>Ничего не найдено. Попробуйте другой запрос.</p>
          ) : (
            results.map((result, index) => {
              const Icon = GROUP_ICON[result.group];
              const showLabel = result.group !== lastGroup;
              lastGroup = result.group;
              return (
                <div key={result.id}>
                  {showLabel ? <p className={styles.groupLabel}>{result.group}</p> : null}
                  <button
                    type="button"
                    className={[styles.result, index === active && styles.resultActive].filter(Boolean).join(' ')}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => {
                      onNavigate(result.href);
                      onClose();
                    }}
                  >
                    <span className={styles.resultMark}>
                      <Icon size={15} />
                    </span>
                    <span className={styles.resultBody}>
                      <span className={styles.resultTitle}>{result.title}</span>
                      <span className={styles.resultMeta}>{result.meta}</span>
                    </span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className={styles.footerHint}>
          <span>
            <CornerDownLeft size={12} /> открыть
          </span>
          <span>↑ ↓ навигация</span>
          <span>Esc закрыть</span>
        </div>
      </div>
    </div>
  );
}
