import type { InputHTMLAttributes, ReactNode } from 'react';
import { X } from 'lucide-react';
import styles from './Input.module.css';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string;
  onValueChange: (value: string) => void;
  icon?: ReactNode;
  clearable?: boolean;
  onClear?: () => void;
}

/** Search/input field with optional leading icon and clear button. */
export function Input({ value, onValueChange, icon, clearable = false, onClear, className, ...rest }: InputProps) {
  return (
    <div className={styles.wrap}>
      {icon ? <span className={styles.icon}>{icon}</span> : null}
      <input
        className={[styles.input, !icon && styles.noIcon, className].filter(Boolean).join(' ')}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        {...rest}
      />
      {clearable && value ? (
        <button
          type="button"
          className={styles.clear}
          aria-label="Очистить"
          onClick={() => {
            onValueChange('');
            onClear?.();
          }}
        >
          <X size={15} />
        </button>
      ) : null}
    </div>
  );
}
