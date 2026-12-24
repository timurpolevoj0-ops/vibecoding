import styles from './LogoMark.module.css';

interface LogoMarkProps {
  mark: string;
  color: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/** Brand tile used for model logos — colored tile with the vendor mark. */
export function LogoMark({ mark, color, size = 'md', className }: LogoMarkProps) {
  return (
    <span
      className={[styles.mark, size === 'lg' && styles.lg, size === 'sm' && styles.sm, className]
        .filter(Boolean)
        .join(' ')}
      style={{ background: `linear-gradient(160deg, ${color}, ${color}cc)` }}
      aria-hidden="true"
    >
      {mark}
    </span>
  );
}
