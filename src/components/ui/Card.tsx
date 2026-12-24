import type { ReactNode } from 'react';
import styles from './Card.module.css';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'default' | 'compact' | 'none';
  hover?: boolean;
  as?: 'section' | 'article' | 'div' | 'li';
}

/** Base surface used on every page: consistent border, radius and shadow. */
export function Card({ children, className, padding = 'default', hover = false, as = 'div' }: CardProps) {
  const Tag = as;
  return (
    <Tag
      className={[
        styles.card,
        padding === 'compact' && styles.compact,
        padding === 'none' && styles.none,
        hover && styles.hover,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </Tag>
  );
}

interface CardHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  icon?: ReactNode;
}

export function CardHeader({ title, subtitle, action, icon }: CardHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.headingWrap}>
        {icon ? <span className={styles.icon}>{icon}</span> : null}
        <div>
          <h2 className={styles.title}>{title}</h2>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </div>
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
