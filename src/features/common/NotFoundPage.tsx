import { Home, Sparkles, Library } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import styles from './ListPage.module.css';

interface NotFoundPageProps {
  onNavigate: (href: string) => void;
}

/** 404 page with links back to the main sections. */
export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className={styles.notFound}>
      <p className={styles.code}>404</p>
      <h1 className={styles.notFoundTitle}>Страница не найдена</h1>
      <p className={styles.notFoundText}>
        Такой страницы нет или она была перемещена. Вернитесь на главную или начните с каталога нейросетей.
      </p>
      <div className={styles.notFoundActions}>
        <Button icon={<Home size={16} />} onClick={() => onNavigate('#/')}>
          На главную
        </Button>
        <Button variant="secondary" icon={<Sparkles size={16} />} onClick={() => onNavigate('#/catalog')}>
          Каталог нейросетей
        </Button>
        <Button variant="ghost" icon={<Library size={16} />} onClick={() => onNavigate('#/prompts')}>
          Библиотека промптов
        </Button>
      </div>
    </div>
  );
}
