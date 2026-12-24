import type { ReactNode } from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  children: ReactNode;
  tone?: 'default' | 'accent' | 'solid' | 'outline';
  className?: string;
}

export function Badge({ children, tone = 'default', className }: BadgeProps) {
  return (
    <span className={[styles.badge, tone !== 'default' ? styles[tone] : '', className].filter(Boolean).join(' ')}>
      {children}
    </span>
  );
}
